// Simulates a room full of voters listening on a vote's channel, then lets the presenter
// advance the vote and measures how long each broadcast takes to reach every client.
//
//   node --env-file=.env scripts/load-test.mjs --vote=1 --clients=1200 --steps=3
//
// It talks to whatever Pusher-compatible server REVERB_HOST/REVERB_PORT point at
// (`laravel reverb:start`, Soketi, ...), so the same run compares servers fairly.
import Pusher from 'pusher-js';
import { parseArgs } from 'node:util';

const { values: options } = parseArgs({
    options: {
        vote: { type: 'string', default: '1' },
        clients: { type: 'string', default: '1200' },
        steps: { type: 'string', default: '3' },
        batch: { type: 'string', default: '100' },
        app: { type: 'string', default: process.env.APP_URL ?? 'http://localhost:8000' },
        email: { type: 'string', default: 'test@example.com' },
        password: { type: 'string', default: 'password' },
    },
});

const voteId = Number(options.vote);
const total = Number(options.clients);
const steps = Number(options.steps);
const batch = Number(options.batch);
const channel = `votes.${voteId}`;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const percentile = (sorted, p) => sorted[Math.min(sorted.length - 1, Math.floor((p / 100) * sorted.length))];

/** A tiny cookie-aware HTTP client that logs in as the presenter, like a browser would. */
class Presenter {
    cookies = new Map();

    async request(method, path, body) {
        const xsrf = this.cookies.get('XSRF-TOKEN');
        const response = await fetch(options.app + path, {
            method,
            redirect: 'manual',
            headers: {
                Accept: 'text/html',
                Origin: options.app,
                Referer: `${options.app}/admin/votes/${voteId}/presentation`,
                Cookie: [...this.cookies].map(([name, value]) => `${name}=${value}`).join('; '),
                ...(xsrf ? { 'X-XSRF-TOKEN': decodeURIComponent(xsrf) } : {}),
                ...(body ? { 'Content-Type': 'application/x-www-form-urlencoded' } : {}),
            },
            body: body ? new URLSearchParams(body) : undefined,
        });

        for (const cookie of response.headers.getSetCookie()) {
            const [pair] = cookie.split(';');
            const index = pair.indexOf('=');
            this.cookies.set(pair.slice(0, index), pair.slice(index + 1));
        }

        return response;
    }

    async login() {
        await this.request('GET', '/login');
        const response = await this.request('POST', '/login', { email: options.email, password: options.password });
        const location = response.headers.get('location') ?? '';

        if (!location.endsWith('/admin')) {
            throw new Error(`Presenter login failed (status ${response.status}, redirected to "${location}").`);
        }
    }

    async advance() {
        await this.request('PUT', `/admin/votes/${voteId}/presentation`);
    }

    async restart() {
        await this.request('DELETE', `/admin/votes/${voteId}/presentation`);
    }
}

function connect(index, onEvent) {
    return new Promise((resolve) => {
        const client = new Pusher(process.env.REVERB_APP_KEY, {
            wsHost: process.env.REVERB_HOST,
            wsPort: Number(process.env.REVERB_PORT),
            wssPort: Number(process.env.REVERB_PORT),
            forceTLS: process.env.REVERB_SCHEME === 'https',
            enabledTransports: ['ws', 'wss'],
            cluster: 'mt1',
            activityTimeout: 120_000,
        });

        const fail = () => resolve({ client, ok: false });
        client.connection.bind('failed', fail);
        client.connection.bind('unavailable', fail);

        const subscription = client.subscribe(channel);
        subscription.bind('pusher:subscription_succeeded', () => resolve({ client, ok: true }));
        subscription.bind('pusher:subscription_error', fail);
        subscription.bind('VoteAdvanced', () => onEvent(index));
    });
}

if (!process.env.REVERB_APP_KEY) {
    console.error('REVERB_APP_KEY is missing. Run with: node --env-file=.env scripts/load-test.mjs');
    process.exit(1);
}

const presenter = new Presenter();
await presenter.login();
await presenter.restart();

console.log(`Connecting ${total} clients to ${process.env.REVERB_HOST}:${process.env.REVERB_PORT} on "${channel}"...`);

let stepStartedAt = 0;
let received = [];
const onEvent = () => {
    if (stepStartedAt) received.push(performance.now() - stepStartedAt);
};

const connectStartedAt = performance.now();
const clients = [];
for (let start = 0; start < total; start += batch) {
    const size = Math.min(batch, total - start);
    clients.push(...(await Promise.all(Array.from({ length: size }, (_, i) => connect(start + i, onEvent)))));
}
const connected = clients.filter((client) => client.ok).length;
console.log(
    `Connected and subscribed: ${connected}/${total} in ${((performance.now() - connectStartedAt) / 1000).toFixed(1)}s`,
);

// Let the restart broadcast from above drain before measuring.
await sleep(3000);

const results = [];
for (let step = 1; step <= steps; step++) {
    received = [];
    stepStartedAt = performance.now();
    await presenter.advance();

    const deadline = stepStartedAt + 15_000;
    while (received.length < connected && performance.now() < deadline) await sleep(25);

    const sorted = [...received].sort((a, b) => a - b);
    const result = {
        step,
        received: `${sorted.length}/${connected}`,
        firstMs: Math.round(sorted[0] ?? NaN),
        p50Ms: Math.round(percentile(sorted, 50) ?? NaN),
        p95Ms: Math.round(percentile(sorted, 95) ?? NaN),
        lastMs: Math.round(sorted.at(-1) ?? NaN),
    };
    results.push(result);
    stepStartedAt = 0;
    await sleep(1500);
}

console.table(results);
console.log('Times run from the presenter clicking "next" until each client got the broadcast,');
console.log('so they include the queue worker picking up the broadcast job.');

await presenter.restart();
for (const { client } of clients) client.disconnect();
process.exit(0);
