import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

import PostForm from '../../../components/posts/PostForm';
import { Button } from '../../../components/ui/button';
import { Card, CardContent } from '../../../components/ui/card';
import AdminLayout from '../../../layouts/AdminLayout';

export default function Create() {
    return (
        <AdminLayout>
            <Head title="New post" />

            <div className="mx-auto max-w-2xl">
                <Button asChild variant="ghost" size="sm" className="-ml-3">
                    <Link href="/admin/posts">
                        <ArrowLeft />
                        Back to posts
                    </Link>
                </Button>

                <div className="mt-4">
                    <h1 className="text-3xl font-medium tracking-tight">New post</h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Draft a post now, then publish it when it is ready.
                    </p>
                </div>

                <Card className="mt-6">
                    <CardContent>
                        <PostForm action="/admin/posts" method="post" submitLabel="Create post" />
                    </CardContent>
                </Card>
            </div>
        </AdminLayout>
    );
}
