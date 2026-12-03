# Laravel for Rust Application

This is a full-stack Laravel for Rust application with an Inertia + Vue + TypeScript + Tailwind frontend.

## Project Layout

- `src/app.rs` — Application configuration (`Application::configure()`), migrations, auth, routing, and middleware.
- `src/routes/` — Route definitions (`web.rs`, `api.rs`, `channels.rs`).
- `src/http/handlers/` — Request handlers organized by resource.
- `src/http/middleware/` — Application middleware (including `HandleInertiaRequests`).
- `src/models/` — Database models and factories.
- `src/config/` — Application configuration structs.
- `src/console/` — Console commands.
- `src/events/` & `src/listeners/` — Application events and listeners.
- `database/migrations/` — SQL migrations.
- `resources/js/pages/` — Inertia Vue single-file page components (`Home`, `auth/Login`, `Admin/Dashboard`).
- `resources/js/components/ui/` — Vendored shadcn-vue primitives.
- `resources/js/layouts/` — Shared layouts (`AppLayout`, `AdminLayout`).
- `resources/js/types/` — Shared TS types (`User`, `SharedProps`).
- `resources/css/app.css` — Tailwind v4 + shadcn theme tokens (system light/dark).
- `resources/views/app.html` — Inertia root view.
- `components.json` — shadcn config.
- `tests/` — Feature and direct component tests (`#[laravel::test]`).

## Commands

- Run tests: `cargo test` (filter by name). Needs `CREATE DATABASE`; not enabled locally, so verify against the seeded DB.
- Run app commands: `laravel <command>` (e.g. `laravel route:list`, `laravel list`, `laravel migrate`), or `cargo run -- <command>` if the `laravel` CLI is not installed
- Lint Rust: `cargo clippy --all-targets`
- Format Rust: `cargo fmt`
- Typecheck frontend: `npm run types:check` (`vue-tsc`)
- Lint/format frontend: `npm run check` / `npm run check:fix`
- Build frontend assets: `npm run build` (or `npm run build:ssr` for SSR)
- Add UI components: `npx shadcn-vue add <component>` (or `./node_modules/.bin/shadcn-vue add`)

## Conventions

- Check the installed framework docs first. Never guess Laravel for Rust APIs from Laravel PHP or other Rust frameworks—use the `writing-laravel-rust-apps` skill to locate and read the exact Markdown docs for the installed `laravel-rust` version.
- Check sibling files before adding new code and match the application's existing patterns. Be disciplined about creating new folders—organize cleanly by domain, keep a model's factory and policy in the same file as the model, and group small sets of events or listeners together rather than splitting every type into its own file.
- Keep handlers lean and resource-oriented, using standard CRUD actions (`index`, `show`, `create`, `store`, `edit`, `update`, `destroy`). When an operation doesn't fit those verbs, create a focused sub-resource handler module rather than adding custom verb functions to an existing resource.
- Write expressive, direct, idiomatic Rust. Favor clear domain names, short cohesive functions, and shallow structure over layers of indirection (no speculative repositories or abstract wrappers). Use comments sparingly—only for a non-obvious *why*, never to narrate what the code does.
- Keep tests straightforward and focused on app behavior. Write HTTP feature tests (`app.get`, `app.post`, etc.) with subsystem fakes (`queue::fake`, `mail::fake`, etc.), and test jobs, listeners, and scheduled logic directly in their own test files. Do not test framework behavior itself. Until the test DB is provisioned, verify changes against the seeded active DB instead of running `cargo test`.

## Frontend

- shadcn-vue primitives (built on Reka UI) live in `resources/js/components/ui/`; add with `npx shadcn-vue add <name>`. Icons come from `@lucide/vue`. Don't add another UI kit.
- Use semantic tokens (`bg-background`, `text-foreground`, `bg-card`, `text-muted-foreground`, `border-border`), not hardcoded colors.
- Dark mode is OS-driven (`prefers-color-scheme`) via the media `dark` variant in `resources/css/app.css`; no toggle/`.dark`.
- Internal links use Inertia `<Link>`; compose with shadcn-vue via `as-child`.
- Shared layout: `resources/js/layouts/AppLayout.vue` (admin pages use `AdminLayout.vue`).

## Local dev

- `npm run dev` (Rust server + queue + Reverb + Vite) or `laravel serve` (server only). Broadcasting uses Reverb (`BROADCAST_CONNECTION=reverb`, `laravel reverb:start`); broadcasts go through the queue, so the worker must run.
- DB is MariaDB in Docker (`local-mariadb`); config in `.env`. Run `laravel migrate`, then `laravel db:seed`.
- Seeded logins: `test@example.com` (admin, owns the sample posts) and `voter1`…`voter5@example.com` for voting; all use `password`.
- Routes: `/` home, `/login` guest-only, `/play` auth-only (auth "home"), `/admin/*` requires the `admin` role (`ensure_role(Role::ADMIN)` middleware), `POST /logout` auth-only. Login sends admins to `/admin` and everyone else to `/play`.
- Roles: spatie-style `roles` + `role_user` tables; use `user.has_role(..)`, `user.assign_role(..)`, `User::factory().admin()`. Shared prop `roles` lists the current user's role names. Admins manage users and their roles at `/admin/users`.
- Live votes: admins build votes and their yes/no chapters at `/admin/votes` and run them from `/admin/votes/{vote}/presentation`; logged-in users join at `/play` with the vote's code (one ballot per user per chapter). Screens stay in sync via Inertia live props on the `VoteAdvanced` (public `votes.{id}`) and `BallotCast` (private `votes.{id}.ballots`, owner only) events.
- Shared Inertia props: `name`, `status`, `user`, `roles` (from `HandleInertiaRequests`).
- Don't `cargo test` against the shared DB (tests need `CREATE DATABASE`); verify via HTTP on the seeded DB.

## Skills

Load the relevant skill under `.agents/skills/` when working on these areas:

- `writing-laravel-rust-apps` — Locating version-matched framework docs, application structure, resource handlers, action functions, and Rust style.
- `database-and-models` — Models, typed queries, relationships, forward-only migrations, schema builder, and factories.
- `validation-and-input` — Typed request bodies (`Valid<T>`), query structs (`Query<T>`), authorization hooks, and custom rules.
- `auth-and-authorization` — Session/request authentication, auth pages, `#[policy]` structs, and permission checks.
- `queues-and-workflows` — Queued jobs, durable workflows, events, listeners, and scheduled tasks.
- `testing-laravel-rust-apps` — Writing feature tests, database/factory/seeder setup, faking subsystems, and testing jobs and scheduled code directly.
- `inertia-frontend` — Building Inertia v3 + Vue + TypeScript pages, forms, shared props, and Vite Plus assets.
