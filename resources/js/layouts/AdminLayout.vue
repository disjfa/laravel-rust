<script setup lang="ts">
import { Form, Link, usePage } from '@inertiajs/vue3';
import { ExternalLink, FileText, LayoutDashboard, LogOut, Users, Vote } from '@lucide/vue';
import { cn } from 'cn';
import { computed } from 'vue';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { SharedProps } from '@/types';

const navigation = [
    { label: 'Dashboard', href: '/admin', icon: LayoutDashboard, exact: true },
    { label: 'Posts', href: '/admin/posts', icon: FileText, exact: false },
    { label: 'Votes', href: '/admin/votes', icon: Vote, exact: false },
    { label: 'Users', href: '/admin/users', icon: Users, exact: false },
];

const page = usePage<SharedProps>();
const user = computed(() => page.props.user);

const initials = computed(() =>
    (user.value?.name ?? 'Account')
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase())
        .join(''),
);

const isActive = (href: string, exact: boolean) => (exact ? page.url === href : page.url.startsWith(href));
</script>

<template>
    <div class="min-h-screen bg-muted/30 text-foreground">
        <aside class="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r bg-background lg:flex">
            <div class="flex h-16 items-center border-b px-6">
                <Link href="/admin" class="flex min-w-0 items-center gap-3 text-sm font-semibold">
                    <span
                        class="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground"
                    >
                        <FileText class="size-4" />
                    </span>
                    <span class="truncate">{{ page.props.name }}</span>
                    <Badge variant="secondary">Admin</Badge>
                </Link>
            </div>

            <nav class="flex-1 space-y-1 p-3">
                <Link
                    v-for="item in navigation"
                    :key="item.href"
                    :href="item.href"
                    :class="
                        cn(
                            'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-accent hover:text-accent-foreground',
                            isActive(item.href, item.exact) && 'bg-accent text-accent-foreground',
                        )
                    "
                >
                    <component :is="item.icon" class="size-4" />
                    {{ item.label }}
                </Link>

                <Link
                    href="/"
                    class="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-accent hover:text-accent-foreground"
                >
                    <ExternalLink class="size-4" />
                    View site
                </Link>
            </nav>

            <div class="border-t p-3">
                <div class="flex items-center gap-3 px-2 py-2">
                    <Avatar>
                        <AvatarFallback>{{ initials }}</AvatarFallback>
                    </Avatar>
                    <div class="min-w-0 flex-1">
                        <p class="truncate text-sm font-medium">{{ user?.name }}</p>
                        <p class="truncate text-xs text-muted-foreground">{{ user?.email }}</p>
                    </div>
                </div>

                <Form v-slot="{ processing }" action="/logout" method="post">
                    <Button
                        type="submit"
                        variant="ghost"
                        size="sm"
                        class="mt-1 w-full justify-start text-muted-foreground"
                        :disabled="processing"
                    >
                        <LogOut />
                        {{ processing ? 'Logging out…' : 'Log out' }}
                    </Button>
                </Form>
            </div>
        </aside>

        <div class="lg:pl-64">
            <header class="sticky top-0 z-30 border-b bg-background/95 backdrop-blur lg:hidden">
                <div class="flex h-16 items-center justify-between gap-4 px-4">
                    <Link href="/admin" class="flex min-w-0 items-center gap-2 text-sm font-semibold">
                        <span
                            class="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground"
                        >
                            <FileText class="size-4" />
                        </span>
                        <span class="truncate">{{ page.props.name }}</span>
                    </Link>

                    <div class="flex items-center gap-1">
                        <Avatar class="size-6 text-xs">
                            <AvatarFallback>{{ initials }}</AvatarFallback>
                        </Avatar>
                        <Form v-slot="{ processing }" action="/logout" method="post">
                            <Button
                                type="submit"
                                variant="ghost"
                                size="icon-sm"
                                aria-label="Log out"
                                :disabled="processing"
                            >
                                <LogOut />
                            </Button>
                        </Form>
                    </div>
                </div>

                <nav class="flex gap-1 overflow-x-auto border-t px-3 py-2">
                    <Button
                        v-for="item in navigation"
                        :key="item.href"
                        as-child
                        :variant="isActive(item.href, item.exact) ? 'secondary' : 'ghost'"
                        size="sm"
                    >
                        <Link :href="item.href">
                            <component :is="item.icon" />
                            {{ item.label }}
                        </Link>
                    </Button>
                    <Button as-child variant="ghost" size="sm">
                        <Link href="/">
                            <ExternalLink />
                            View site
                        </Link>
                    </Button>
                </nav>
            </header>

            <main class="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
                <slot />
            </main>
        </div>
    </div>
</template>
