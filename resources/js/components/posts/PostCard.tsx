import { Link } from '@inertiajs/react';
import { Calendar, UserRound } from 'lucide-react';

import { Badge } from '../ui/badge';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../ui/card';
import type { Post } from '../../types';

interface Props {
    post: Post;
}

function formatDate(value: string) {
    return new Intl.DateTimeFormat('en', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    }).format(new Date(value));
}

export default function PostCard({ post }: Props) {
    return (
        <Link
            href={`/posts/${post.slug}`}
            className="block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
            <Card className="h-full gap-4 transition hover:border-primary/40 hover:shadow-md">
                <CardHeader>
                    <div className="flex items-center justify-between gap-3">
                        <Badge variant="outline">Published</Badge>
                        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Calendar className="size-3.5" />
                            {formatDate(post.created_at)}
                        </span>
                    </div>
                    <CardTitle className="line-clamp-2 text-lg leading-snug">{post.name}</CardTitle>
                </CardHeader>

                <CardContent className="flex-1">
                    <p className="line-clamp-4 text-sm leading-relaxed text-muted-foreground">{post.description}</p>
                </CardContent>

                <CardFooter className="gap-2 border-t pt-4 text-xs text-muted-foreground">
                    <UserRound className="size-3.5" />
                    <span className="truncate">{post.user?.name ?? 'Author'}</span>
                </CardFooter>
            </Card>
        </Link>
    );
}
