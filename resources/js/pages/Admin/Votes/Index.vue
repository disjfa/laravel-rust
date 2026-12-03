<script setup lang="ts">
import { Form, Head, Link, usePage } from '@inertiajs/vue3';
import { CircleCheck, Pencil, Plus, Presentation, Trash2, Vote as VoteIcon } from '@lucide/vue';

import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import AdminLayout from '@/layouts/AdminLayout.vue';
import type { SharedProps, Vote } from '@/types';

defineProps<{ votes: Vote[] }>();

const page = usePage<SharedProps>();

const phaseLabels = { lobby: 'Not started', voting: 'Voting', results: 'Showing results', finished: 'Finished' };
</script>

<template>
    <AdminLayout>
        <Head title="Votes" />

        <div class="flex flex-wrap items-end justify-between gap-4">
            <div>
                <p class="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Live</p>
                <h1 class="mt-2 text-3xl font-medium tracking-tight">Votes</h1>
                <p class="mt-1 text-sm text-muted-foreground">
                    Run a live yes/no vote, one chapter at a time, with everyone following along.
                </p>
            </div>

            <Button as-child>
                <Link href="/admin/votes/create">
                    <Plus />
                    New vote
                </Link>
            </Button>
        </div>

        <Alert v-if="typeof page.props.status === 'string'" class="mt-6">
            <CircleCheck />
            <AlertDescription>{{ page.props.status }}</AlertDescription>
        </Alert>

        <Card v-if="votes.length === 0" class="mt-8">
            <CardContent class="flex flex-col items-center justify-center gap-4 py-12 text-center">
                <div class="flex size-12 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                    <VoteIcon class="size-5" />
                </div>
                <div>
                    <h2 class="text-base font-semibold">No votes yet</h2>
                    <p class="mt-1 text-sm text-muted-foreground">Create a vote and add the chapters to decide on.</p>
                </div>
                <Button as-child>
                    <Link href="/admin/votes/create">
                        <Plus />
                        New vote
                    </Link>
                </Button>
            </CardContent>
        </Card>

        <div v-else class="mt-8 grid gap-4 xl:grid-cols-2">
            <Card v-for="vote in votes" :key="vote.id" class="gap-4">
                <CardHeader>
                    <div class="flex flex-wrap items-center gap-2">
                        <CardTitle class="truncate text-base">{{ vote.title }}</CardTitle>
                        <Badge :variant="vote.phase === 'lobby' ? 'secondary' : 'default'">
                            {{ phaseLabels[vote.phase] }}
                        </Badge>
                    </div>
                    <CardDescription>
                        Code <span class="font-mono font-medium text-foreground">{{ vote.code }}</span> ·
                        {{ vote.chapters_count ?? 0 }} chapters
                    </CardDescription>
                </CardHeader>

                <CardFooter class="justify-end gap-2 border-t pt-4">
                    <Button as-child variant="outline" size="sm">
                        <Link :href="`/admin/votes/${vote.id}/edit`">
                            <Pencil />
                            Edit
                        </Link>
                    </Button>
                    <Button as-child size="sm">
                        <Link :href="`/admin/votes/${vote.id}/presentation`">
                            <Presentation />
                            Present
                        </Link>
                    </Button>
                    <Form v-slot="{ processing }" :action="`/admin/votes/${vote.id}`" method="delete">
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
                </CardFooter>
            </Card>
        </div>
    </AdminLayout>
</template>
