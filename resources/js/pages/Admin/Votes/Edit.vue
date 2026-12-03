<script setup lang="ts">
import { Form, Head, Link, usePage } from '@inertiajs/vue3';
import { ArrowLeft, CircleCheck, Lock, Plus, Presentation, Trash2 } from '@lucide/vue';
import { computed } from 'vue';

import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import AdminLayout from '@/layouts/AdminLayout.vue';
import type { Chapter, SharedProps, Vote } from '@/types';

const props = defineProps<{ vote: Vote; chapters: Chapter[] }>();

const page = usePage<SharedProps>();
const editable = computed(() => props.vote.phase === 'lobby');
</script>

<template>
    <AdminLayout>
        <Head :title="`Edit ${vote.title}`" />

        <div class="mx-auto flex max-w-2xl flex-col gap-6">
            <div class="flex flex-wrap items-center justify-between gap-3">
                <Button as-child variant="ghost" size="sm" class="-ml-3">
                    <Link href="/admin/votes">
                        <ArrowLeft />
                        Back to votes
                    </Link>
                </Button>
                <Button as-child size="sm">
                    <Link :href="`/admin/votes/${vote.id}/presentation`">
                        <Presentation />
                        Present
                    </Link>
                </Button>
            </div>

            <div>
                <h1 class="text-3xl font-medium tracking-tight">{{ vote.title }}</h1>
                <p class="mt-1 text-sm text-muted-foreground">
                    Voters join with code <span class="font-mono font-medium text-foreground">{{ vote.code }}</span>.
                </p>
            </div>

            <Alert v-if="typeof page.props.status === 'string'">
                <CircleCheck />
                <AlertDescription>{{ page.props.status }}</AlertDescription>
            </Alert>

            <Card>
                <CardHeader>
                    <CardTitle>Details</CardTitle>
                </CardHeader>
                <CardContent>
                    <Form v-slot="{ errors, processing }" :action="`/admin/votes/${vote.id}`" method="put">
                        <FieldGroup>
                            <Field :data-invalid="!!errors.title">
                                <FieldLabel for="title">Title</FieldLabel>
                                <Input
                                    id="title"
                                    name="title"
                                    :default-value="vote.title"
                                    maxlength="255"
                                    required
                                    :aria-invalid="!!errors.title"
                                />
                                <FieldError v-if="errors.title">{{ errors.title }}</FieldError>
                            </Field>
                            <div>
                                <Button type="submit" variant="outline" :disabled="processing">Save title</Button>
                            </div>
                        </FieldGroup>
                    </Form>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Chapters</CardTitle>
                    <CardDescription>Each chapter is a yes/no question, shown in this order.</CardDescription>
                </CardHeader>
                <CardContent class="flex flex-col gap-4">
                    <Alert v-if="!editable">
                        <Lock />
                        <AlertDescription>
                            Chapters are locked while the vote is running. Restart it from the presenter screen to make
                            changes.
                        </AlertDescription>
                    </Alert>

                    <p v-if="chapters.length === 0" class="text-sm text-muted-foreground">No chapters yet.</p>

                    <ol v-else class="flex flex-col divide-y rounded-md border">
                        <li v-for="(chapter, index) in chapters" :key="chapter.id" class="flex items-center gap-3 p-3">
                            <span
                                class="flex size-7 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium"
                            >
                                {{ index + 1 }}
                            </span>
                            <span class="min-w-0 flex-1 text-sm">{{ chapter.title }}</span>
                            <Form
                                v-if="editable"
                                v-slot="{ processing }"
                                :action="`/admin/votes/${vote.id}/chapters/${chapter.id}`"
                                method="delete"
                                :options="{ preserveScroll: true }"
                            >
                                <Button
                                    type="submit"
                                    variant="ghost"
                                    size="icon-sm"
                                    class="text-destructive hover:text-destructive"
                                    :aria-label="`Remove ${chapter.title}`"
                                    :disabled="processing"
                                >
                                    <Trash2 />
                                </Button>
                            </Form>
                        </li>
                    </ol>

                    <Form
                        v-if="editable"
                        v-slot="{ errors, processing }"
                        :action="`/admin/votes/${vote.id}/chapters`"
                        method="post"
                        reset-on-success
                        :options="{ preserveScroll: true }"
                    >
                        <Field :data-invalid="!!errors.title">
                            <FieldLabel for="chapter-title" class="sr-only">New chapter</FieldLabel>
                            <div class="flex gap-2">
                                <Input
                                    id="chapter-title"
                                    name="title"
                                    placeholder="Should we move the meeting to Fridays?"
                                    maxlength="255"
                                    required
                                    :aria-invalid="!!errors.title"
                                />
                                <Button type="submit" :disabled="processing">
                                    <Plus />
                                    Add
                                </Button>
                            </div>
                            <FieldError v-if="errors.title">{{ errors.title }}</FieldError>
                        </Field>
                    </Form>
                </CardContent>
            </Card>
        </div>
    </AdminLayout>
</template>
