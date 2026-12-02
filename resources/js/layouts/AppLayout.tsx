import { Form, Link, usePage } from '@inertiajs/react';
import { cn } from 'cn';
import { ReactNode } from 'react';

import { Button } from '../components/ui/button';
import {
    NavigationMenu,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    navigationMenuTriggerStyle,
} from '../components/ui/navigation-menu';
import type { SharedProps } from '../types';

export default function AppLayout({ children }: { children: ReactNode }) {
    const page = usePage<SharedProps>();

    const { name, user } = page.props;
    const current = page.url;

    const isActive = (href: string) => (href === '/' ? current === '/' : current.startsWith(href));

    return (
        <div className="min-h-screen bg-background text-foreground">
            <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-6 px-6">
                    <div className="flex items-center gap-8">
                        <Link href="/" className="text-sm font-semibold tracking-tight">
                            {name}
                        </Link>

                        <NavigationMenu viewport={false} className="flex-none">
                            <NavigationMenuList className="justify-start">
                                <NavigationMenuItem>
                                    <NavigationMenuLink
                                        asChild
                                        className={cn(
                                            navigationMenuTriggerStyle(),
                                            isActive('/') && 'bg-accent text-accent-foreground',
                                        )}
                                    >
                                        <Link href="/">Home</Link>
                                    </NavigationMenuLink>
                                </NavigationMenuItem>
                                <NavigationMenuItem>
                                    <NavigationMenuLink
                                        asChild
                                        className={cn(
                                            navigationMenuTriggerStyle(),
                                            isActive('/posts') && 'bg-accent text-accent-foreground',
                                        )}
                                    >
                                        <Link href="/posts">Posts</Link>
                                    </NavigationMenuLink>
                                </NavigationMenuItem>
                                {user && (
                                    <NavigationMenuItem>
                                        <NavigationMenuLink
                                            asChild
                                            className={cn(
                                                navigationMenuTriggerStyle(),
                                                isActive('/admin') && 'bg-accent text-accent-foreground',
                                            )}
                                        >
                                            <Link href="/admin">Dashboard</Link>
                                        </NavigationMenuLink>
                                    </NavigationMenuItem>
                                )}
                            </NavigationMenuList>
                        </NavigationMenu>
                    </div>

                    <div className="flex items-center gap-3">
                        {user ? (
                            <>
                                <span className="hidden text-sm text-muted-foreground sm:inline">{user.name}</span>
                                <Form action="/logout" method="post">
                                    {({ processing }) => (
                                        <Button type="submit" variant="outline" size="sm" disabled={processing}>
                                            Log out
                                        </Button>
                                    )}
                                </Form>
                            </>
                        ) : (
                            <Button asChild size="sm">
                                <Link href="/login">Log in</Link>
                            </Button>
                        )}
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-5xl px-6 py-12">{children}</main>
        </div>
    );
}
