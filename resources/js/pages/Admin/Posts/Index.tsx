import { Form, Head, Link, usePage } from '@inertiajs/react';
import { CircleCheck, FileText, Pencil, Plus, Trash2 } from 'lucide-react';

import { Alert, AlertDescription } from '../../../components/ui/alert';
import { Badge } from '../../../components/ui/badge';
import { Button } from '../../../components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../../components/ui/card';
import AdminLayout from '../../../layouts/AdminLayout';
import type { Post, SharedProps } from '../../../types';

interface Props {
    posts: Post[];
}

function formatDate(value: string) {
    return new Intl.DateTimeFormat('en', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    }).format(new Date(value));
}

export default function Index({ posts }: Props) {
    const { status } = usePage<SharedProps>().props;

    return (
        <AdminLayout>
            <Head title="Posts" />

            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Content</p>
                    <h1 className="mt-2 text-3xl font-medium tracking-tight">Posts</h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Create and manage the posts shown on your site.
                    </p>
                </div>

                <Button asChild>
                    <Link href="/admin/posts/create">
                        <Plus />
                        New post
                    </Link>
                </Button>
            </div>

            {typeof status === 'string' && (
                <Alert className="mt-6">
                    <CircleCheck />
                    <AlertDescription>{status}</AlertDescription>
                </Alert>
            )}

            {posts.length === 0 ? (
                <Card className="mt-8">
                    <CardContent className="flex flex-col items-center justify-center gap-4 py-12 text-center">
                        <div className="flex size-12 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                            <FileText className="size-5" />
                        </div>
                        <div>
                            <h2 className="text-base font-semibold">No posts yet</h2>
                            <p className="mt-1 text-sm text-muted-foreground">
                                Create your first post and publish it to the public pages.
                            </p>
                        </div>
                        <Button asChild>
                            <Link href="/admin/posts/create">
                                <Plus />
                                New post
                            </Link>
                        </Button>
                    </CardContent>
                </Card>
            ) : (
                <div className="mt-8 grid gap-4 xl:grid-cols-2">
                    {posts.map((post) => (
                        <Card key={post.id} className="gap-4">
                            <CardHeader className="flex-row items-start justify-between gap-4">
                                <div className="min-w-0">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <CardTitle className="truncate text-base">{post.name}</CardTitle>
                                        <Badge variant={post.published ? 'default' : 'secondary'}>
                                            {post.published ? 'Published' : 'Draft'}
                                        </Badge>
                                    </div>
                                    <CardDescription className="mt-1">{formatDate(post.created_at)}</CardDescription>
                                </div>

                                <Button asChild variant="ghost" size="icon-sm">
                                    <Link href={`/admin/posts/${post.id}/edit`} aria-label={`Edit ${post.name}`}>
                                        <Pencil />
                                    </Link>
                                </Button>
                            </CardHeader>

                            <CardContent>
                                <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                                    {post.description}
                                </p>
                            </CardContent>

                            <CardFooter className="justify-end gap-2 border-t pt-4">
                                <Button asChild variant="outline" size="sm">
                                    <Link href={`/admin/posts/${post.id}/edit`}>
                                        <Pencil />
                                        Edit
                                    </Link>
                                </Button>

                                <Form action={`/admin/posts/${post.id}`} method="delete">
                                    {({ processing }) => (
                                        <Button
                                            type="submit"
                                            variant="ghost"
                                            size="sm"
                                            className="text-destructive hover:text-destructive"
                                            disabled={processing}
                                        >
                                            <Trash2 />
                                            {processing ? 'Deleting…' : 'Delete'}
                                        </Button>
                                    )}
                                </Form>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            )}
        </AdminLayout>
    );
}
