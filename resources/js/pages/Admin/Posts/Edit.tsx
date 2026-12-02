import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

import PostForm from '../../../components/posts/PostForm';
import { Button } from '../../../components/ui/button';
import { Card, CardContent } from '../../../components/ui/card';
import AdminLayout from '../../../layouts/AdminLayout';
import type { Post } from '../../../types';

interface Props {
    post: Post;
}

export default function Edit({ post }: Props) {
    return (
        <AdminLayout>
            <Head title={`Edit ${post.name}`} />

            <div className="mx-auto max-w-2xl">
                <Button asChild variant="ghost" size="sm" className="-ml-3">
                    <Link href="/admin/posts">
                        <ArrowLeft />
                        Back to posts
                    </Link>
                </Button>

                <div className="mt-4">
                    <h1 className="text-3xl font-medium tracking-tight">Edit post</h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Update the post details or change its visibility.
                    </p>
                </div>

                <Card className="mt-6">
                    <CardContent>
                        <PostForm
                            action={`/admin/posts/${post.id}`}
                            method="put"
                            post={post}
                            submitLabel="Save changes"
                        />
                    </CardContent>
                </Card>
            </div>
        </AdminLayout>
    );
}
