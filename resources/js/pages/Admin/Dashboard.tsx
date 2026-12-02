import { Head, Link, usePage } from '@inertiajs/react';
import { FileText, Plus } from 'lucide-react';

import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import AdminLayout from '../../layouts/AdminLayout';
import type { SharedProps } from '../../types';

interface Props {
    post_count: number;
    published_count: number;
}

export default function Dashboard({ post_count, published_count }: Props) {
    const { user } = usePage<SharedProps>().props;

    const stats = [
        { label: 'Posts', value: post_count },
        { label: 'Published', value: published_count },
        { label: 'Drafts', value: post_count - published_count },
    ];

    return (
        <AdminLayout>
            <Head title="Dashboard" />

            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Admin</p>
                    <h1 className="mt-2 text-3xl font-medium tracking-tight">Dashboard</h1>
                    <p className="mt-1 text-sm text-muted-foreground">Welcome back, {user?.name}.</p>
                </div>
                <Button asChild>
                    <Link href="/admin/posts/create">
                        <Plus />
                        New post
                    </Link>
                </Button>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {stats.map((stat) => (
                    <Card key={stat.label}>
                        <CardHeader>
                            <CardTitle className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                                {stat.label}
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-3xl font-medium">{stat.value}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_18rem]">
                <Card>
                    <CardHeader className="flex-row items-center justify-between gap-4">
                        <div>
                            <CardTitle>Your posts</CardTitle>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Manage drafts and published posts from one place.
                            </p>
                        </div>
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                            <FileText className="size-5" />
                        </span>
                    </CardHeader>
                    <CardContent>
                        <Button asChild variant="outline">
                            <Link href="/admin/posts">Manage posts</Link>
                        </Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Profile</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Name</p>
                            <p className="mt-1 text-sm">{user?.name}</p>
                        </div>
                        <div>
                            <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Email</p>
                            <p className="mt-1 break-all text-sm">{user?.email}</p>
                        </div>
                        <Badge variant="secondary">Authenticated</Badge>
                    </CardContent>
                </Card>
            </div>
        </AdminLayout>
    );
}
