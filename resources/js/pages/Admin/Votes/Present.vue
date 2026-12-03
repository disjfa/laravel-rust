<script setup lang="ts">
import { Form, Head, Link } from '@inertiajs/vue3';
import { ArrowLeft, ArrowRight, Play, RotateCcw, Trophy, Users } from '@lucide/vue';
import { computed } from 'vue';

import VoteResults from '@/components/votes/VoteResults.vue';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { Stage, Vote } from '@/types';

const props = defineProps<{ vote: Vote; stage: Stage; join_url: string }>();

const nextLabel = computed(() => {
    switch (props.stage.phase) {
        case 'lobby':
            return 'Start vote';
        case 'voting':
            return 'Show results';
        case 'results':
            return props.stage.position < props.stage.total ? 'Next chapter' : 'Show final results';
        default:
            return null;
    }
});
</script>

<template>
    <Head :title="`Presenting ${vote.title}`" />

    <div class="flex min-h-screen flex-col bg-background text-foreground">
        <header class="flex flex-wrap items-center justify-between gap-4 border-b px-6 py-4">
            <div class="flex items-center gap-3">
                <Button as-child variant="ghost" size="icon-sm" aria-label="Back to vote">
                    <Link :href="`/admin/votes/${vote.id}/edit`"><ArrowLeft /></Link>
                </Button>
                <h1 class="text-lg font-semibold">{{ vote.title }}</h1>
                <Badge v-if="stage.total > 0 && stage.position > 0" variant="secondary">
                    Chapter {{ stage.position }} of {{ stage.total }}
                </Badge>
            </div>

            <div class="flex items-center gap-2">
                <Form
                    v-if="stage.phase !== 'lobby'"
                    v-slot="{ processing }"
                    :action="`/admin/votes/${vote.id}/presentation`"
                    method="delete"
                >
                    <Button type="submit" variant="ghost" size="sm" :disabled="processing">
                        <RotateCcw />
                        Restart
                    </Button>
                </Form>
                <Form
                    v-if="nextLabel"
                    v-slot="{ processing }"
                    :action="`/admin/votes/${vote.id}/presentation`"
                    method="put"
                >
                    <Button type="submit" :disabled="processing || stage.total === 0">
                        <Play v-if="stage.phase === 'lobby'" />
                        {{ nextLabel }}
                        <ArrowRight v-if="stage.phase !== 'lobby'" />
                    </Button>
                </Form>
            </div>
        </header>

        <main class="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center gap-10 px-6 py-12">
            <section v-if="stage.phase === 'lobby'" class="flex flex-col items-center gap-6 text-center">
                <p class="text-lg text-muted-foreground">Join at</p>
                <p class="text-3xl font-medium break-all">{{ join_url }}</p>
                <p class="text-lg text-muted-foreground">or enter code</p>
                <p class="rounded-xl border bg-card px-8 py-4 font-mono text-6xl font-semibold tracking-[0.3em]">
                    {{ vote.code }}
                </p>
                <p v-if="stage.total === 0" class="text-sm text-muted-foreground">
                    Add chapters to this vote before starting it.
                </p>
            </section>

            <section
                v-else-if="stage.phase === 'voting' && stage.chapter"
                class="flex flex-col items-center gap-10 text-center"
            >
                <h2 class="text-4xl font-medium tracking-tight sm:text-5xl">{{ stage.chapter.title }}</h2>
                <div class="flex items-center gap-3 text-2xl text-muted-foreground">
                    <Users class="size-7" />
                    <span class="tabular-nums">{{ stage.ballots }}</span>
                    {{ stage.ballots === 1 ? 'vote' : 'votes' }} in
                </div>
                <p class="text-sm text-muted-foreground">
                    Join with code <span class="font-mono font-medium text-foreground">{{ vote.code }}</span>
                </p>
            </section>

            <section v-else-if="stage.phase === 'results'" class="flex flex-col gap-8">
                <p class="text-center text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">Results</p>
                <VoteResults :results="stage.results" large />
            </section>

            <section v-else-if="stage.phase === 'finished'" class="flex flex-col gap-8">
                <div class="flex flex-col items-center gap-3 text-center">
                    <Trophy class="size-10 text-primary" />
                    <h2 class="text-4xl font-medium tracking-tight">Final results</h2>
                </div>
                <VoteResults :results="stage.results" large />
            </section>
        </main>
    </div>
</template>
