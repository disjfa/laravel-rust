<script setup lang="ts">
import { Form, Link } from '@inertiajs/vue3';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import type { Role, User } from '@/types';

const props = defineProps<{
    action: string;
    method: 'post' | 'put';
    roles: Role[];
    user?: User;
    submitLabel: string;
}>();

const hasRole = (role: Role) => props.user?.roles?.some((assigned) => assigned.id === role.id) ?? false;
</script>

<template>
    <Form
        v-slot="{ errors, processing }"
        :action="action"
        :method="method"
        :reset-on-success="['password', 'password_confirmation']"
    >
        <FieldGroup>
            <Field :data-invalid="!!errors.name">
                <FieldLabel for="name">Name</FieldLabel>
                <Input
                    id="name"
                    name="name"
                    :default-value="user?.name"
                    maxlength="255"
                    required
                    autofocus
                    :aria-invalid="!!errors.name"
                />
                <FieldError v-if="errors.name">{{ errors.name }}</FieldError>
            </Field>

            <Field :data-invalid="!!errors.email">
                <FieldLabel for="email">Email</FieldLabel>
                <Input
                    id="email"
                    name="email"
                    type="email"
                    autocomplete="off"
                    :default-value="user?.email"
                    maxlength="255"
                    required
                    :aria-invalid="!!errors.email"
                />
                <FieldError v-if="errors.email">{{ errors.email }}</FieldError>
            </Field>

            <Field :data-invalid="!!errors.password">
                <FieldLabel for="password">Password</FieldLabel>
                <Input
                    id="password"
                    name="password"
                    type="password"
                    autocomplete="new-password"
                    :required="!user"
                    :aria-invalid="!!errors.password"
                />
                <FieldDescription v-if="user">Leave empty to keep the current password.</FieldDescription>
                <FieldError v-if="errors.password">{{ errors.password }}</FieldError>
            </Field>

            <Field>
                <FieldLabel for="password_confirmation">Confirm password</FieldLabel>
                <Input
                    id="password_confirmation"
                    name="password_confirmation"
                    type="password"
                    autocomplete="new-password"
                    :required="!user"
                />
            </Field>

            <Field :data-invalid="!!errors.role_ids">
                <FieldLabel>Roles</FieldLabel>
                <div class="flex flex-col gap-3">
                    <div v-for="role in roles" :key="role.id" class="flex items-center gap-2">
                        <Checkbox
                            :id="`role-${role.id}`"
                            name="role_ids[]"
                            :value="String(role.id)"
                            :default-value="hasRole(role)"
                        />
                        <FieldLabel :for="`role-${role.id}`" class="font-normal capitalize">{{ role.name }}</FieldLabel>
                    </div>
                </div>
                <FieldDescription>Admins can open the admin area and manage users, posts and votes.</FieldDescription>
                <FieldError v-if="errors.role_ids">{{ errors.role_ids }}</FieldError>
            </Field>

            <div class="flex flex-wrap items-center gap-3">
                <Button type="submit" :disabled="processing">{{ processing ? 'Saving…' : submitLabel }}</Button>
                <Button as-child variant="outline">
                    <Link href="/admin/users">Cancel</Link>
                </Button>
            </div>
        </FieldGroup>
    </Form>
</template>
