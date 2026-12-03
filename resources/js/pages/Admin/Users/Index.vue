<script setup lang="ts">
import { Form, Head, Link, usePage } from '@inertiajs/vue3';
import { CircleCheck, Pencil, Plus, Trash2 } from '@lucide/vue';

import Pagination from '@/components/Pagination.vue';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import AdminLayout from '@/layouts/AdminLayout.vue';
import type { Paginator, SharedProps, User } from '@/types';

defineProps<{ users: Paginator<User> }>();

const page = usePage<SharedProps>();
</script>

<template>
    <AdminLayout>
        <Head title="Users" />

        <div class="flex flex-wrap items-end justify-between gap-4">
            <div>
                <p class="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Access</p>
                <h1 class="mt-2 text-3xl font-medium tracking-tight">Users</h1>
                <p class="mt-1 text-sm text-muted-foreground">Manage accounts and who can use the admin area.</p>
            </div>

            <Button as-child>
                <Link href="/admin/users/create">
                    <Plus />
                    New user
                </Link>
            </Button>
        </div>

        <Alert v-if="typeof page.props.status === 'string'" class="mt-6">
            <CircleCheck />
            <AlertDescription>{{ page.props.status }}</AlertDescription>
        </Alert>

        <Card class="mt-8 gap-0 py-0">
            <ul class="divide-y">
                <li v-for="user in users.data" :key="user.id" class="flex flex-wrap items-center gap-4 px-6 py-4">
                    <div class="min-w-0 flex-1">
                        <div class="flex flex-wrap items-center gap-2">
                            <p class="truncate text-sm font-medium">{{ user.name }}</p>
                            <Badge
                                v-for="role in user.roles ?? []"
                                :key="role.id"
                                variant="secondary"
                                class="capitalize"
                            >
                                {{ role.name }}
                            </Badge>
                            <Badge v-if="user.id === page.props.user?.id" variant="outline">You</Badge>
                        </div>
                        <p class="truncate text-sm text-muted-foreground">{{ user.email }}</p>
                    </div>

                    <div class="flex items-center gap-2">
                        <Button as-child variant="outline" size="sm">
                            <Link :href="`/admin/users/${user.id}/edit`">
                                <Pencil />
                                Edit
                            </Link>
                        </Button>
                        <Form
                            v-if="user.id !== page.props.user?.id"
                            v-slot="{ processing }"
                            :action="`/admin/users/${user.id}`"
                            method="delete"
                            :options="{ preserveScroll: true }"
                        >
                            <Button
                                type="submit"
                                variant="ghost"
                                size="sm"
                                class="text-destructive hover:text-destructive"
                                :disabled="processing"
                            >
                                <Trash2 />
                                Delete
                            </Button>
                        </Form>
                    </div>
                </li>
            </ul>
        </Card>

        <div class="mt-8">
            <Pagination :links="users.links" />
        </div>
    </AdminLayout>
</template>
