<script setup lang="ts">
import { Head, Link } from '@inertiajs/vue3';
import { ArrowLeft } from '@lucide/vue';

import PostForm from '@/components/posts/PostForm.vue';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import AdminLayout from '@/layouts/AdminLayout.vue';
import type { Post } from '@/types';

defineProps<{ post: Post }>();
</script>

<template>
    <AdminLayout>
        <Head :title="`Edit ${post.name}`" />

        <div class="mx-auto max-w-2xl">
            <Button as-child variant="ghost" size="sm" class="-ml-3">
                <Link href="/admin/posts">
                    <ArrowLeft />
                    Back to posts
                </Link>
            </Button>

            <div class="mt-4">
                <h1 class="text-3xl font-medium tracking-tight">Edit post</h1>
                <p class="mt-1 text-sm text-muted-foreground">Update the post details or change its visibility.</p>
            </div>

            <Card class="mt-6">
                <CardContent>
                    <PostForm
                        :action="`/admin/posts/${post.id}`"
                        method="put"
                        :post="post"
                        submit-label="Save changes"
                    />
                </CardContent>
            </Card>
        </div>
    </AdminLayout>
</template>
