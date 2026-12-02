import { Head } from '@inertiajs/react';

import Pagination from '../../components/Pagination';
import PostCard from '../../components/posts/PostCard';
import AppLayout from '../../layouts/AppLayout';
import type { Paginator, Post } from '../../types';

interface Props {
    posts: Paginator<Post>;
}

export default function Index({ posts }: Props) {
    return (
        <AppLayout>
            <Head title="Posts" />

            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Posts</p>
                    <h1 className="mt-2 text-3xl font-medium tracking-tight">Latest from the team</h1>
                </div>
                {posts.total > 0 && (
                    <p className="text-sm text-muted-foreground">
                        Showing {posts.from}–{posts.to} of {posts.total}
                    </p>
                )}
            </div>

            {posts.data.length === 0 ? (
                <p className="mt-12 text-center text-sm text-muted-foreground">No posts published yet.</p>
            ) : (
                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {posts.data.map((post) => (
                        <PostCard key={post.id} post={post} />
                    ))}
                </div>
            )}

            <div className="mt-10">
                <Pagination links={posts.links} />
            </div>
        </AppLayout>
    );
}
