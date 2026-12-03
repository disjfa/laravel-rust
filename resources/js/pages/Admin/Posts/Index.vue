<script setup lang="ts">
import { Form, Head, Link, usePage } from '@inertiajs/vue3';
import { CircleCheck, FileText, Pencil, Plus, Trash2 } from '@lucide/vue';

import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import AdminLayout from '@/layouts/AdminLayout.vue';
import { formatDate } from '@/lib/format';
import type { Post, SharedProps } from '@/types';

defineProps<{ posts: Post[] }>();

const page = usePage<SharedProps>();
</script>

<template>
    <AdminLayout>
        <Head title="Posts" />

        <div class="flex flex-wrap items-end justify-between gap-4">
            <div>
                <p class="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Content</p>
                <h1 class="mt-2 text-3xl font-medium tracking-tight">Posts</h1>
                <p class="mt-1 text-sm text-muted-foreground">Create and manage the posts shown on your site.</p>
            </div>

            <Button as-child>
                <Link href="/admin/posts/create">
                    <Plus />
                    New post
                </Link>
            </Button>
        </div>

        <Alert v-if="typeof page.props.status === 'string'" class="mt-6">
            <CircleCheck />
            <AlertDescription>{{ page.props.status }}</AlertDescription>
        </Alert>

        <Card v-if="posts.length === 0" class="mt-8">
            <CardContent class="flex flex-col items-center justify-center gap-4 py-12 text-center">
                <div class="flex size-12 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                    <FileText class="size-5" />
                </div>
                <div>
                    <h2 class="text-base font-semibold">No posts yet</h2>
                    <p class="mt-1 text-sm text-muted-foreground">
                        Create your first post and publish it to the public pages.
                    </p>
                </div>
                <Button as-child>
                    <Link href="/admin/posts/create">
                        <Plus />
                        New post
                    </Link>
                </Button>
            </CardContent>
        </Card>

        <div v-else class="mt-8 grid gap-4 xl:grid-cols-2">
            <Card v-for="post in posts" :key="post.id" class="gap-4">
                <CardHeader class="flex-row items-start justify-between gap-4">
                    <div class="min-w-0">
                        <div class="flex flex-wrap items-center gap-2">
                            <CardTitle class="truncate text-base">{{ post.name }}</CardTitle>
                            <Badge :variant="post.published ? 'default' : 'secondary'">
                                {{ post.published ? 'Published' : 'Draft' }}
                            </Badge>
                        </div>
                        <CardDescription class="mt-1">{{ formatDate(post.created_at) }}</CardDescription>
                    </div>

                    <Button as-child variant="ghost" size="icon-sm">
                        <Link :href="`/admin/posts/${post.id}/edit`" :aria-label="`Edit ${post.name}`">
                            <Pencil />
                        </Link>
                    </Button>
                </CardHeader>

                <CardContent>
                    <p class="line-clamp-3 text-sm leading-relaxed text-muted-foreground">{{ post.description }}</p>
                </CardContent>

                <CardFooter class="justify-end gap-2 border-t pt-4">
                    <Button as-child variant="outline" size="sm">
                        <Link :href="`/admin/posts/${post.id}/edit`">
                            <Pencil />
                            Edit
                        </Link>
                    </Button>

                    <Form v-slot="{ processing }" :action="`/admin/posts/${post.id}`" method="delete">
                        <Button
                            type="submit"
                            variant="ghost"
                            size="sm"
                            class="text-destructive hover:text-destructive"
                            :disabled="processing"
                        >
                            <Trash2 />
                            {{ processing ? 'Deleting…' : 'Delete' }}
                        </Button>
                    </Form>
                </CardFooter>
            </Card>
        </div>
    </AdminLayout>
</template>
