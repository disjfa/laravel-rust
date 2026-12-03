<script setup lang="ts">
import { Head, Link } from '@inertiajs/vue3';
import { ArrowLeft, Calendar, UserRound } from '@lucide/vue';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import AppLayout from '@/layouts/AppLayout.vue';
import { formatDate } from '@/lib/format';
import type { Post } from '@/types';

defineProps<{ post: Post }>();
</script>

<template>
    <AppLayout>
        <Head :title="post.name" />

        <article class="mx-auto max-w-2xl">
            <Button as-child variant="ghost" size="sm" class="-ml-3">
                <Link href="/posts">
                    <ArrowLeft />
                    All posts
                </Link>
            </Button>

            <h1 class="mt-6 text-4xl font-medium tracking-tight">{{ post.name }}</h1>

            <div class="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span class="flex items-center gap-1.5">
                    <UserRound class="size-4" />
                    {{ post.user?.name ?? 'Author' }}
                </span>
                <span class="flex items-center gap-1.5">
                    <Calendar class="size-4" />
                    <time :datetime="post.created_at">{{ formatDate(post.created_at, 'long') }}</time>
                </span>
            </div>

            <Separator class="my-8" />

            <p class="text-lg leading-relaxed whitespace-pre-line">{{ post.description }}</p>
        </article>
    </AppLayout>
</template>
