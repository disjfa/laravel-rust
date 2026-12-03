<script setup lang="ts">
import { Link } from '@inertiajs/vue3';
import { Calendar, UserRound } from '@lucide/vue';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { formatDate } from '@/lib/format';
import type { Post } from '@/types';

defineProps<{ post: Post }>();
</script>

<template>
    <Link
        :href="`/posts/${post.slug}`"
        class="block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
        <Card class="h-full gap-4 transition hover:border-primary/40 hover:shadow-md">
            <CardHeader>
                <div class="flex items-center justify-between gap-3">
                    <Badge variant="outline">Published</Badge>
                    <span class="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Calendar class="size-3.5" />
                        {{ formatDate(post.created_at) }}
                    </span>
                </div>
                <CardTitle class="line-clamp-2 text-lg leading-snug">{{ post.name }}</CardTitle>
            </CardHeader>

            <CardContent class="flex-1">
                <p class="line-clamp-4 text-sm leading-relaxed text-muted-foreground">{{ post.description }}</p>
            </CardContent>

            <CardFooter class="gap-2 border-t pt-4 text-xs text-muted-foreground">
                <UserRound class="size-3.5" />
                <span class="truncate">{{ post.user?.name ?? 'Author' }}</span>
            </CardFooter>
        </Card>
    </Link>
</template>
