import { Head, Link, usePage } from '@inertiajs/react';

import PostCard from '../components/posts/PostCard';
import { Button } from '../components/ui/button';
import AppLayout from '../layouts/AppLayout';
import type { Post, SharedProps } from '../types';

const features = [
    {
        title: 'Rust backend',
        description: 'Handlers, models, and validation compiled into a single fast binary.',
    },
    {
        title: 'Inertia frontend',
        description: 'React and TypeScript pages with no API layer to maintain.',
    },
    {
        title: 'Batteries included',
        description: 'Sessions, authentication, and a protected dashboard out of the box.',
    },
];

interface Props {
    posts: Post[];
}

export default function Home({ posts }: Props) {
    const { user } = usePage<SharedProps>().props;

    return (
        <AppLayout>
            <Head title="Home" />

            <section className="max-w-2xl">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Laravel for Rust</p>
                <h1 className="mt-4 text-4xl font-medium tracking-tight sm:text-5xl">
                    A fast, type-safe starting point.
                </h1>
                <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                    Inertia, React, and TypeScript on top of a Rust backend. Sign in to reach the dashboard.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                    <Button asChild>
                        <Link href={user ? '/admin' : '/login'}>{user ? 'Go to dashboard' : 'Sign in'}</Link>
                    </Button>
                    <Button asChild variant="outline">
                        <a href="https://laravel.com/rust/docs" target="_blank" rel="noreferrer">
                            Read the docs
                        </a>
                    </Button>
                </div>
            </section>

            <section className="mt-16 grid gap-4 sm:grid-cols-3">
                {features.map((feature) => (
                    <div key={feature.title} className="rounded-lg border bg-card p-6 text-card-foreground">
                        <h2 className="text-sm font-semibold">{feature.title}</h2>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
                    </div>
                ))}
            </section>

            {posts.length > 0 && (
                <section className="mt-16">
                    <div className="flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                                Posts
                            </p>
                            <h2 className="mt-2 text-2xl font-medium tracking-tight">Latest from the team</h2>
                        </div>
                        <Button asChild variant="outline" size="sm">
                            <Link href="/posts">View all posts</Link>
                        </Button>
                    </div>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {posts.map((post) => (
                            <PostCard key={post.id} post={post} />
                        ))}
                    </div>
                </section>
            )}
        </AppLayout>
    );
}
