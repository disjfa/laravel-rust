<script setup lang="ts">
import { Head, Link } from '@inertiajs/vue3';
import { ArrowLeft } from '@lucide/vue';

import UserForm from '@/components/users/UserForm.vue';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import AdminLayout from '@/layouts/AdminLayout.vue';
import type { Role, User } from '@/types';

defineProps<{ user: User; roles: Role[] }>();
</script>

<template>
    <AdminLayout>
        <Head :title="`Edit ${user.name}`" />

        <div class="mx-auto max-w-2xl">
            <Button as-child variant="ghost" size="sm" class="-ml-3">
                <Link href="/admin/users">
                    <ArrowLeft />
                    Back to users
                </Link>
            </Button>

            <div class="mt-4">
                <h1 class="text-3xl font-medium tracking-tight">Edit user</h1>
                <p class="mt-1 text-sm text-muted-foreground">Update the account details, password or roles.</p>
            </div>

            <Card class="mt-6">
                <CardContent>
                    <UserForm
                        :action="`/admin/users/${user.id}`"
                        method="put"
                        :user="user"
                        :roles="roles"
                        submit-label="Save changes"
                    />
                </CardContent>
            </Card>
        </div>
    </AdminLayout>
</template>
