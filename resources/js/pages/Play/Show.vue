<script setup lang="ts">
import { Form, Head } from '@inertiajs/vue3';
import { Check, Hourglass, ThumbsDown, ThumbsUp, Trophy } from '@lucide/vue';

import VoteResults from '@/components/votes/VoteResults.vue';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import AppLayout from '@/layouts/AppLayout.vue';
import type { Answer, Stage } from '@/types';

defineProps<{ vote: string; code: string; stage: Stage; answer: Answer | null }>();
</script>

<template>
    <AppLayout>
        <Head :title="vote" />

        <div class="mx-auto flex max-w-xl flex-col gap-6">
            <div class="flex flex-wrap items-center justify-between gap-3">
                <h1 class="text-2xl font-medium tracking-tight">{{ vote }}</h1>
                <Badge v-if="stage.position > 0" variant="secondary">
                    Chapter {{ stage.position }} of {{ stage.total }}
                </Badge>
            </div>

            <Card v-if="stage.phase === 'lobby'">
                <CardContent class="flex flex-col items-center gap-3 py-12 text-center">
                    <Hourglass class="size-8 animate-pulse text-muted-foreground" />
                    <p class="text-lg font-medium">You're in!</p>
                    <p class="text-sm text-muted-foreground">Waiting for the presenter to start the vote.</p>
                </CardContent>
            </Card>

            <Card v-else-if="stage.phase === 'voting' && stage.chapter">
                <CardContent class="flex flex-col gap-6 py-8">
                    <h2 class="text-center text-2xl font-medium">{{ stage.chapter.title }}</h2>

                    <div v-if="answer" class="flex flex-col items-center gap-2 text-center">
                        <span
                            class="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground"
                        >
                            <Check class="size-6" />
                        </span>
                        <p class="font-medium">You voted {{ answer === 'yes' ? 'Yes' : 'No' }}</p>
                        <p class="text-sm text-muted-foreground">Waiting for the results…</p>
                    </div>

                    <Form
                        v-else
                        v-slot="{ processing }"
                        :action="`/play/${code}/ballots`"
                        method="post"
                        class="grid grid-cols-2 gap-4"
                    >
                        <Button
                            type="submit"
                            name="answer"
                            value="yes"
                            class="h-28 flex-col text-xl"
                            :disabled="processing"
                        >
                            <ThumbsUp class="size-8" />
                            Yes
                        </Button>
                        <Button
                            type="submit"
                            name="answer"
                            value="no"
                            variant="outline"
                            class="h-28 flex-col text-xl"
                            :disabled="processing"
                        >
                            <ThumbsDown class="size-8" />
                            No
                        </Button>
                    </Form>
                </CardContent>
            </Card>

            <Card v-else-if="stage.phase === 'results'">
                <CardContent class="flex flex-col gap-4 py-8">
                    <p class="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Results</p>
                    <VoteResults :results="stage.results" />
                    <p class="text-sm text-muted-foreground">Waiting for the next chapter…</p>
                </CardContent>
            </Card>

            <Card v-else-if="stage.phase === 'finished'">
                <CardContent class="flex flex-col gap-6 py-8">
                    <div class="flex flex-col items-center gap-2 text-center">
                        <Trophy class="size-8 text-primary" />
                        <h2 class="text-2xl font-medium">Final results</h2>
                    </div>
                    <VoteResults :results="stage.results" />
                </CardContent>
            </Card>
        </div>
    </AppLayout>
</template>
