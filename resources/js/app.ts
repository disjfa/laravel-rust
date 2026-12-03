import '../css/app.css';
import { configureEcho } from '@laravel/echo-vue';
import { createInertiaApp, router } from '@inertiajs/vue3';
import { echo } from '@inertiajs/vue3/echo';

configureEcho({
    broadcaster: 'reverb',
    namespace: false,
});

void createInertiaApp({
    serverHead: true,
    live: echo(),
    progress: {
        color: '#F53003',
    },
});

if (import.meta.env.DEV && typeof document !== 'undefined') {
    document.addEventListener('laravel:restarted', (event) => {
        event.preventDefault();
        router.reload();
    });
}
