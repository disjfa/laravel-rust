<script setup lang="ts">
import { Head } from '@inertiajs/vue3';

import Pagination from '@/components/Pagination.vue';
import PostCard from '@/components/posts/PostCard.vue';
import AppLayout from '@/layouts/AppLayout.vue';
import type { Paginator, Post } from '@/types';

defineProps<{ posts: Paginator<Post> }>();
</script>

<template>
    <AppLayout>
        <Head title="Posts" />

        <div class="flex flex-wrap items-end justify-between gap-4">
            <div>
                <p class="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Posts</p>
                <h1 class="mt-2 text-3xl font-medium tracking-tight">Latest from the team</h1>
            </div>
            <p v-if="posts.total > 0" class="text-sm text-muted-foreground">
                Showing {{ posts.from }}–{{ posts.to }} of {{ posts.total }}
            </p>
        </div>

        <p v-if="posts.data.length === 0" class="mt-12 text-center text-sm text-muted-foreground">
            No posts published yet.
        </p>
        <div v-else class="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <PostCard v-for="post in posts.data" :key="post.id" :post="post" />
        </div>

        <div class="mt-10">
            <Pagination :links="posts.links" />
        </div>
    </AppLayout>
</template>
