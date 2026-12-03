<script setup lang="ts">
import { Form, Head } from '@inertiajs/vue3';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/AppLayout.vue';
</script>

<template>
    <AppLayout>
        <Head title="Join a vote" />

        <Card class="mx-auto w-full max-w-sm">
            <CardHeader>
                <CardTitle class="text-xl">Join a vote</CardTitle>
                <CardDescription>Enter the code shown on the presenter's screen.</CardDescription>
            </CardHeader>
            <CardContent>
                <Form v-slot="{ errors, processing }" action="/play" method="post">
                    <FieldGroup>
                        <Field :data-invalid="!!errors.code">
                            <FieldLabel for="code">Code</FieldLabel>
                            <Input
                                id="code"
                                name="code"
                                autocomplete="off"
                                autocapitalize="characters"
                                maxlength="8"
                                required
                                autofocus
                                class="h-12 text-center font-mono text-2xl tracking-[0.3em] uppercase"
                                :aria-invalid="!!errors.code"
                            />
                            <FieldError v-if="errors.code">{{ errors.code }}</FieldError>
                        </Field>
                        <Button type="submit" class="w-full" :disabled="processing">Join</Button>
                    </FieldGroup>
                </Form>
            </CardContent>
        </Card>
    </AppLayout>
</template>
