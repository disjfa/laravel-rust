<script setup lang="ts">
import { Form, Head, Link, usePage } from '@inertiajs/vue3';
import { CircleCheck, Eye, EyeOff, LogIn } from '@lucide/vue';
import { ref } from 'vue';

import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import type { SharedProps } from '@/types';

defineProps<{ status?: string | null }>();

const page = usePage<SharedProps>();
const showPassword = ref(false);
</script>

<template>
    <Head title="Log in" />

    <div class="min-h-screen bg-background px-6 py-12 text-foreground">
        <div class="mx-auto flex w-full max-w-sm flex-col items-center justify-center">
            <div class="w-full max-w-sm">
                <div class="mb-8 flex flex-col items-center text-center">
                    <div
                        class="mb-4 flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm"
                    >
                        <LogIn class="size-5" />
                    </div>
                    <p class="text-sm font-medium text-muted-foreground">{{ page.props.name }}</p>
                </div>

                <Card class="shadow-lg">
                    <CardHeader>
                        <CardTitle class="text-xl">Welcome back</CardTitle>
                        <CardDescription>Sign in to your account to continue.</CardDescription>
                    </CardHeader>

                    <CardContent>
                        <Alert v-if="status" class="mb-6">
                            <CircleCheck />
                            <AlertDescription>{{ status }}</AlertDescription>
                        </Alert>

                        <Form
                            v-slot="{ errors, processing }"
                            action="/login"
                            method="post"
                            :reset-on-success="['password']"
                        >
                            <FieldGroup>
                                <Field :data-invalid="!!errors.email">
                                    <FieldLabel for="email">Email</FieldLabel>
                                    <Input
                                        id="email"
                                        name="email"
                                        type="email"
                                        autocomplete="username"
                                        autofocus
                                        required
                                        placeholder="you@example.com"
                                        :aria-invalid="!!errors.email"
                                    />
                                    <FieldError v-if="errors.email">{{ errors.email }}</FieldError>
                                </Field>

                                <Field :data-invalid="!!errors.password">
                                    <FieldLabel for="password">Password</FieldLabel>
                                    <div class="relative">
                                        <Input
                                            id="password"
                                            name="password"
                                            :type="showPassword ? 'text' : 'password'"
                                            autocomplete="current-password"
                                            required
                                            class="pr-10"
                                            :aria-invalid="!!errors.password"
                                        />
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            class="absolute top-0 right-0 text-muted-foreground hover:text-foreground"
                                            :aria-label="showPassword ? 'Hide password' : 'Show password'"
                                            @click="showPassword = !showPassword"
                                        >
                                            <EyeOff v-if="showPassword" />
                                            <Eye v-else />
                                        </Button>
                                    </div>
                                    <FieldError v-if="errors.password">{{ errors.password }}</FieldError>
                                </Field>

                                <Field orientation="horizontal">
                                    <Checkbox id="remember" name="remember" value="1" />
                                    <FieldLabel for="remember" class="font-normal">Remember me</FieldLabel>
                                </Field>

                                <Button type="submit" :disabled="processing" class="w-full">
                                    {{ processing ? 'Signing in…' : 'Sign in' }}
                                </Button>
                            </FieldGroup>
                        </Form>
                    </CardContent>

                    <CardFooter class="justify-center text-sm text-muted-foreground">
                        <Link
                            href="/"
                            class="underline decoration-muted-foreground/30 underline-offset-4 transition hover:text-foreground"
                        >
                            Back to home
                        </Link>
                    </CardFooter>
                </Card>
            </div>
        </div>
    </div>
</template>
