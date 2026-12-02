import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Calendar, UserRound } from 'lucide-react';

import { Button } from '../../components/ui/button';
import { Separator } from '../../components/ui/separator';
import AppLayout from '../../layouts/AppLayout';
import type { Post } from '../../types';

interface Props {
    post: Post;
}

function formatDate(value: string) {
    return new Intl.DateTimeFormat('en', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
    }).format(new Date(value));
}

export default function Show({ post }: Props) {
    return (
        <AppLayout>
            <Head title={post.name} />

            <article className="mx-auto max-w-2xl">
                <Button asChild variant="ghost" size="sm" className="-ml-3">
                    <Link href="/posts">
                        <ArrowLeft />
                        All posts
                    </Link>
                </Button>

                <h1 className="mt-6 text-4xl font-medium tracking-tight">{post.name}</h1>

                <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                        <UserRound className="size-4" />
                        {post.user?.name ?? 'Author'}
                    </span>
                    <span className="flex items-center gap-1.5">
                        <Calendar className="size-4" />
                        <time dateTime={post.created_at}>{formatDate(post.created_at)}</time>
                    </span>
                </div>

                <Separator className="my-8" />

                <p className="text-lg leading-relaxed whitespace-pre-line">{post.description}</p>
            </article>
        </AppLayout>
    );
}
