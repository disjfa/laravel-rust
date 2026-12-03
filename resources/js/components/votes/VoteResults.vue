<script setup lang="ts">
import type { Tally } from '@/types';

withDefaults(defineProps<{ results: Tally[]; large?: boolean }>(), { large: false });

const percentage = (count: number, tally: Tally) => {
    const total = tally.yes + tally.no;
    return total === 0 ? 0 : Math.round((count / total) * 100);
};
</script>

<template>
    <ol class="flex flex-col gap-6">
        <li v-for="tally in results" :key="tally.chapter.id" class="flex flex-col gap-3">
            <p :class="large ? 'text-2xl font-medium' : 'text-base font-medium'">{{ tally.chapter.title }}</p>

            <div
                v-for="option in [
                    { label: 'Yes', count: tally.yes, bar: 'bg-primary' },
                    { label: 'No', count: tally.no, bar: 'bg-muted-foreground/40' },
                ]"
                :key="option.label"
                class="flex items-center gap-3"
            >
                <span class="w-10 shrink-0 text-sm font-medium text-muted-foreground">{{ option.label }}</span>
                <div class="relative h-8 flex-1 overflow-hidden rounded-md bg-muted">
                    <div
                        :class="['h-full rounded-md transition-all duration-700', option.bar]"
                        :style="{ width: `${percentage(option.count, tally)}%` }"
                    />
                </div>
                <span class="w-24 shrink-0 text-right text-sm tabular-nums">
                    {{ option.count }} · {{ percentage(option.count, tally) }}%
                </span>
            </div>
        </li>
    </ol>
</template>
