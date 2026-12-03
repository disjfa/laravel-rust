<script setup lang="ts">
import { Head, Link } from '@inertiajs/vue3';
import { ArrowLeft } from '@lucide/vue';

import PostForm from '@/components/posts/PostForm.vue';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import AdminLayout from '@/layouts/AdminLayout.vue';
</script>

<template>
    <AdminLayout>
        <Head title="New post" />

        <div class="mx-auto max-w-2xl">
            <Button as-child variant="ghost" size="sm" class="-ml-3">
                <Link href="/admin/posts">
                    <ArrowLeft />
                    Back to posts
                </Link>
            </Button>

            <div class="mt-4">
                <h1 class="text-3xl font-medium tracking-tight">New post</h1>
                <p class="mt-1 text-sm text-muted-foreground">Draft a post now, then publish it when it is ready.</p>
            </div>

            <Card class="mt-6">
                <CardContent>
                    <PostForm action="/admin/posts" method="post" submit-label="Create post" />
                </CardContent>
            </Card>
        </div>
    </AdminLayout>
</template>
