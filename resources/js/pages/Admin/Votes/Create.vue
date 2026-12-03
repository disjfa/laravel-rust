<script setup lang="ts">
import { Form, Head, Link } from '@inertiajs/vue3';
import { ArrowLeft } from '@lucide/vue';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import AdminLayout from '@/layouts/AdminLayout.vue';
</script>

<template>
    <AdminLayout>
        <Head title="New vote" />

        <div class="mx-auto max-w-2xl">
            <Button as-child variant="ghost" size="sm" class="-ml-3">
                <Link href="/admin/votes">
                    <ArrowLeft />
                    Back to votes
                </Link>
            </Button>

            <div class="mt-4">
                <h1 class="text-3xl font-medium tracking-tight">New vote</h1>
                <p class="mt-1 text-sm text-muted-foreground">Name the vote, then add its chapters on the next page.</p>
            </div>

            <Card class="mt-6">
                <CardContent>
                    <Form v-slot="{ errors, processing }" action="/admin/votes" method="post">
                        <FieldGroup>
                            <Field :data-invalid="!!errors.title">
                                <FieldLabel for="title">Title</FieldLabel>
                                <Input
                                    id="title"
                                    name="title"
                                    placeholder="Team meeting decisions"
                                    maxlength="255"
                                    required
                                    autofocus
                                    :aria-invalid="!!errors.title"
                                />
                                <FieldError v-if="errors.title">{{ errors.title }}</FieldError>
                            </Field>

                            <div class="flex flex-wrap items-center gap-3">
                                <Button type="submit" :disabled="processing">
                                    {{ processing ? 'Creating…' : 'Create vote' }}
                                </Button>
                                <Button as-child variant="outline">
                                    <Link href="/admin/votes">Cancel</Link>
                                </Button>
                            </div>
                        </FieldGroup>
                    </Form>
                </CardContent>
            </Card>
        </div>
    </AdminLayout>
</template>
