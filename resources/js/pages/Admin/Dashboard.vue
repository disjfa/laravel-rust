<script setup lang="ts">
import { Head, Link, usePage } from '@inertiajs/vue3';
import { FileText, Plus } from '@lucide/vue';
import { computed } from 'vue';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AdminLayout from '@/layouts/AdminLayout.vue';
import type { SharedProps } from '@/types';

const props = defineProps<{
    post_count: number;
    published_count: number;
}>();

const page = usePage<SharedProps>();
const user = computed(() => page.props.user);

const stats = computed(() => [
    { label: 'Posts', value: props.post_count },
    { label: 'Published', value: props.published_count },
    { label: 'Drafts', value: props.post_count - props.published_count },
]);
</script>

<template>
    <AdminLayout>
        <Head title="Dashboard" />

        <div class="flex flex-wrap items-end justify-between gap-4">
            <div>
                <p class="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Admin</p>
                <h1 class="mt-2 text-3xl font-medium tracking-tight">Dashboard</h1>
                <p class="mt-1 text-sm text-muted-foreground">Welcome back, {{ user?.name }}.</p>
            </div>
            <Button as-child>
                <Link href="/admin/posts/create">
                    <Plus />
                    New post
                </Link>
            </Button>
        </div>

        <div class="mt-8 grid gap-4 sm:grid-cols-3">
            <Card v-for="stat in stats" :key="stat.label">
                <CardHeader>
                    <CardTitle class="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                        {{ stat.label }}
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p class="text-3xl font-medium">{{ stat.value }}</p>
                </CardContent>
            </Card>
        </div>

        <div class="mt-8 grid gap-4 lg:grid-cols-[1fr_18rem]">
            <Card>
                <CardHeader class="flex-row items-center justify-between gap-4">
                    <div>
                        <CardTitle>Your posts</CardTitle>
                        <p class="mt-1 text-sm text-muted-foreground">
                            Manage drafts and published posts from one place.
                        </p>
                    </div>
                    <span
                        class="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground"
                    >
                        <FileText class="size-5" />
                    </span>
                </CardHeader>
                <CardContent>
                    <Button as-child variant="outline">
                        <Link href="/admin/posts">Manage posts</Link>
                    </Button>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Profile</CardTitle>
                </CardHeader>
                <CardContent class="space-y-4">
                    <div>
                        <p class="text-xs font-medium uppercase tracking-widest text-muted-foreground">Name</p>
                        <p class="mt-1 text-sm">{{ user?.name }}</p>
                    </div>
                    <div>
                        <p class="text-xs font-medium uppercase tracking-widest text-muted-foreground">Email</p>
                        <p class="mt-1 break-all text-sm">{{ user?.email }}</p>
                    </div>
                    <Badge variant="secondary">Authenticated</Badge>
                </CardContent>
            </Card>
        </div>
    </AdminLayout>
</template>
