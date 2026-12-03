<script setup lang="ts">
import { Link } from '@inertiajs/vue3';
import { ChevronLeft, ChevronRight } from '@lucide/vue';
import { computed } from 'vue';

import { Button } from '@/components/ui/button';
import type { PaginationLink } from '@/types';

const props = defineProps<{ links: PaginationLink[] }>();

const previous = computed(() => props.links[0]);
const next = computed(() => props.links[props.links.length - 1]);
const pages = computed(() => props.links.slice(1, -1));
</script>

<template>
    <nav v-if="links.length > 3" aria-label="Pagination" class="flex flex-wrap items-center justify-center gap-1">
        <Button v-if="previous.url === null" variant="ghost" size="sm" disabled aria-label="Previous">
            <ChevronLeft />
            <span class="hidden sm:inline">Previous</span>
        </Button>
        <Button v-else as-child variant="ghost" size="sm">
            <Link :href="previous.url" aria-label="Previous">
                <ChevronLeft />
                <span class="hidden sm:inline">Previous</span>
            </Link>
        </Button>

        <template v-for="(link, index) in pages" :key="link.url ?? `gap-${index}`">
            <span v-if="link.url === null" class="px-2 text-sm text-muted-foreground">…</span>
            <Button v-else as-child :variant="link.active ? 'default' : 'ghost'" size="sm">
                <Link
                    :href="link.url"
                    :aria-label="`Page ${link.label}`"
                    :aria-current="link.active ? 'page' : undefined"
                >
                    {{ link.label }}
                </Link>
            </Button>
        </template>

        <Button v-if="next.url === null" variant="ghost" size="sm" disabled aria-label="Next">
            <span class="hidden sm:inline">Next</span>
            <ChevronRight />
        </Button>
        <Button v-else as-child variant="ghost" size="sm">
            <Link :href="next.url" aria-label="Next">
                <span class="hidden sm:inline">Next</span>
                <ChevronRight />
            </Link>
        </Button>
    </nav>
</template>
