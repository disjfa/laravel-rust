import { Form, Link, usePage } from '@inertiajs/react';
import { cn } from 'cn';
import { ExternalLink, FileText, LayoutDashboard, LogOut } from 'lucide-react';
import { ReactNode } from 'react';

import { Avatar, AvatarFallback } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import type { SharedProps } from '../types';

const navigation = [
    { label: 'Dashboard', href: '/admin', icon: LayoutDashboard, exact: true },
    { label: 'Posts', href: '/admin/posts', icon: FileText, exact: false },
];

function initials(name?: string) {
    return (name ?? 'Account')
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase())
        .join('');
}

export default function AdminLayout({ children }: { children: ReactNode }) {
    const page = usePage<SharedProps>();

    const { name, user } = page.props;
    const current = page.url;

    const isActive = (href: string, exact: boolean) => (exact ? current === href : current.startsWith(href));

    return (
        <div className="min-h-screen bg-muted/30 text-foreground">
            <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r bg-background lg:flex">
                <div className="flex h-16 items-center border-b px-6">
                    <Link href="/admin" className="flex min-w-0 items-center gap-3 text-sm font-semibold">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                            <FileText className="size-4" />
                        </span>
                        <span className="truncate">{name}</span>
                        <Badge variant="secondary">Admin</Badge>
                    </Link>
                </div>

                <nav className="flex-1 space-y-1 p-3">
                    {navigation.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-accent hover:text-accent-foreground',
                                isActive(item.href, item.exact) && 'bg-accent text-accent-foreground',
                            )}
                        >
                            <item.icon className="size-4" />
                            {item.label}
                        </Link>
                    ))}

                    <Link
                        href="/"
                        className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-accent hover:text-accent-foreground"
                    >
                        <ExternalLink className="size-4" />
                        View site
                    </Link>
                </nav>

                <div className="border-t p-3">
                    <div className="flex items-center gap-3 px-2 py-2">
                        <Avatar>
                            <AvatarFallback>{initials(user?.name)}</AvatarFallback>
                        </Avatar>
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium">{user?.name}</p>
                            <p className="truncate text-xs text-muted-foreground">{user?.email}</p>
                        </div>
                    </div>

                    <Form action="/logout" method="post">
                        {({ processing }) => (
                            <Button
                                type="submit"
                                variant="ghost"
                                size="sm"
                                className="mt-1 w-full justify-start text-muted-foreground"
                                disabled={processing}
                            >
                                <LogOut />
                                {processing ? 'Logging out…' : 'Log out'}
                            </Button>
                        )}
                    </Form>
                </div>
            </aside>

            <div className="lg:pl-64">
                <header className="sticky top-0 z-30 border-b bg-background/95 backdrop-blur lg:hidden">
                    <div className="flex h-16 items-center justify-between gap-4 px-4">
                        <Link href="/admin" className="flex min-w-0 items-center gap-2 text-sm font-semibold">
                            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                                <FileText className="size-4" />
                            </span>
                            <span className="truncate">{name}</span>
                        </Link>

                        <div className="flex items-center gap-1">
                            <Avatar size="sm">
                                <AvatarFallback>{initials(user?.name)}</AvatarFallback>
                            </Avatar>
                            <Form action="/logout" method="post">
                                {({ processing }) => (
                                    <Button
                                        type="submit"
                                        variant="ghost"
                                        size="icon-sm"
                                        aria-label="Log out"
                                        disabled={processing}
                                    >
                                        <LogOut />
                                    </Button>
                                )}
                            </Form>
                        </div>
                    </div>

                    <nav className="flex gap-1 overflow-x-auto border-t px-3 py-2">
                        {navigation.map((item) => (
                            <Button
                                key={item.href}
                                asChild
                                variant={isActive(item.href, item.exact) ? 'secondary' : 'ghost'}
                                size="sm"
                            >
                                <Link href={item.href}>
                                    <item.icon />
                                    {item.label}
                                </Link>
                            </Button>
                        ))}
                        <Button asChild variant="ghost" size="sm">
                            <Link href="/">
                                <ExternalLink />
                                View site
                            </Link>
                        </Button>
                    </nav>
                </header>

                <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">{children}</main>
            </div>
        </div>
    );
}
