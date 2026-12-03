<script setup lang="ts">
import { Head, Link, usePage } from '@inertiajs/vue3';

import PostCard from '@/components/posts/PostCard.vue';
import { Button } from '@/components/ui/button';
import AppLayout from '@/layouts/AppLayout.vue';
import type { Post, SharedProps } from '@/types';

defineProps<{ posts: Post[] }>();

const page = usePage<SharedProps>();

const features = [
    {
        title: 'Rust backend',
        description: 'Handlers, models, and validation compiled into a single fast binary.',
    },
    {
        title: 'Inertia frontend',
        description: 'Vue and TypeScript pages with no API layer to maintain.',
    },
    {
        title: 'Batteries included',
        description: 'Sessions, authentication, and a protected dashboard out of the box.',
    },
];
</script>

<template>
    <AppLayout>
        <Head title="Home" />

        <section class="max-w-2xl">
            <p class="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Laravel for Rust</p>
            <h1 class="mt-4 text-4xl font-medium tracking-tight sm:text-5xl">A fast, type-safe starting point.</h1>
            <p class="mt-4 text-lg leading-relaxed text-muted-foreground">
                Inertia, Vue, and TypeScript on top of a Rust backend. Sign in to reach the dashboard.
            </p>

            <div class="mt-8 flex flex-wrap gap-3">
                <Button as-child>
                    <Link v-if="page.props.roles.includes('admin')" href="/admin">Go to dashboard</Link>
                    <Link v-else-if="page.props.user" href="/play">Join a vote</Link>
                    <Link v-else href="/login">Sign in</Link>
                </Button>
                <Button as-child variant="outline">
                    <a href="https://laravel.com/rust/docs" target="_blank" rel="noreferrer">Read the docs</a>
                </Button>
            </div>
        </section>

        <section class="mt-16 grid gap-4 sm:grid-cols-3">
            <div
                v-for="feature in features"
                :key="feature.title"
                class="rounded-lg border bg-card p-6 text-card-foreground"
            >
                <h2 class="text-sm font-semibold">{{ feature.title }}</h2>
                <p class="mt-2 text-sm leading-relaxed text-muted-foreground">{{ feature.description }}</p>
            </div>
        </section>

        <section v-if="posts.length > 0" class="mt-16">
            <div class="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p class="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Posts</p>
                    <h2 class="mt-2 text-2xl font-medium tracking-tight">Latest from the team</h2>
                </div>
                <Button as-child variant="outline" size="sm">
                    <Link href="/posts">View all posts</Link>
                </Button>
            </div>

            <div class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <PostCard v-for="post in posts" :key="post.id" :post="post" />
            </div>
        </section>
    </AppLayout>
</template>
