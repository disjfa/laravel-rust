<script setup lang="ts">
import { Form, Link, usePage } from '@inertiajs/vue3';
import { cn } from 'cn';
import { computed } from 'vue';

import { Button } from '@/components/ui/button';
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import type { SharedProps } from '@/types';

const page = usePage<SharedProps>();
const user = computed(() => page.props.user);
const isAdmin = computed(() => page.props.roles.includes('admin'));

const links = computed(() => [
    { label: 'Home', href: '/' },
    { label: 'Posts', href: '/posts' },
    { label: 'Join a vote', href: '/play' },
    ...(isAdmin.value ? [{ label: 'Dashboard', href: '/admin' }] : []),
]);

const isActive = (href: string) => (href === '/' ? page.url === '/' : page.url.startsWith(href));
</script>

<template>
    <div class="min-h-screen bg-background text-foreground">
        <header
            class="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60"
        >
            <div class="mx-auto flex h-16 max-w-5xl items-center justify-between gap-6 px-6">
                <div class="flex items-center gap-8">
                    <Link href="/" class="text-sm font-semibold tracking-tight">{{ page.props.name }}</Link>

                    <NavigationMenu :viewport="false" class="flex-none">
                        <NavigationMenuList class="justify-start">
                            <NavigationMenuItem v-for="link in links" :key="link.href">
                                <NavigationMenuLink
                                    as-child
                                    :class="
                                        cn(
                                            navigationMenuTriggerStyle(),
                                            isActive(link.href) && 'bg-accent text-accent-foreground',
                                        )
                                    "
                                >
                                    <Link :href="link.href">{{ link.label }}</Link>
                                </NavigationMenuLink>
                            </NavigationMenuItem>
                        </NavigationMenuList>
                    </NavigationMenu>
                </div>

                <div class="flex items-center gap-3">
                    <template v-if="user">
                        <span class="hidden text-sm text-muted-foreground sm:inline">{{ user.name }}</span>
                        <Form v-slot="{ processing }" action="/logout" method="post">
                            <Button type="submit" variant="outline" size="sm" :disabled="processing">Log out</Button>
                        </Form>
                    </template>
                    <Button v-else as-child size="sm">
                        <Link href="/login">Log in</Link>
                    </Button>
                </div>
            </div>
        </header>

        <main class="mx-auto max-w-5xl px-6 py-12">
            <slot />
        </main>
    </div>
</template>
