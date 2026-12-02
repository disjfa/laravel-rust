import { Form, Link } from '@inertiajs/react';

import { Button } from '../ui/button';
import { Checkbox } from '../ui/checkbox';
import { Field, FieldError, FieldGroup, FieldLabel } from '../ui/field';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import type { Post } from '../../types';

interface Props {
    action: string;
    method: 'post' | 'put';
    post?: Post;
    submitLabel: string;
}

export default function PostForm({ action, method, post, submitLabel }: Props) {
    return (
        <Form action={action} method={method}>
            {({ errors, processing }) => (
                <FieldGroup>
                    <Field data-invalid={!!errors.name}>
                        <FieldLabel htmlFor="name">Title</FieldLabel>
                        <Input
                            id="name"
                            name="name"
                            defaultValue={post?.name}
                            placeholder="A clear post title"
                            maxLength={255}
                            required
                            autoFocus
                            aria-invalid={!!errors.name}
                        />
                        {errors.name && <FieldError>{errors.name}</FieldError>}
                    </Field>

                    <Field data-invalid={!!errors.description}>
                        <FieldLabel htmlFor="description">Description</FieldLabel>
                        <Textarea
                            id="description"
                            name="description"
                            defaultValue={post?.description}
                            placeholder="Write a short description for the post card."
                            maxLength={255}
                            rows={5}
                            required
                            aria-invalid={!!errors.description}
                        />
                        {errors.description && <FieldError>{errors.description}</FieldError>}
                    </Field>

                    <Field orientation="horizontal">
                        <Checkbox id="published" name="published" value="1" defaultChecked={post?.published ?? false} />
                        <div className="space-y-1">
                            <FieldLabel htmlFor="published" className="font-normal">
                                Published
                            </FieldLabel>
                            <p className="text-sm text-muted-foreground">Published posts appear on the public pages.</p>
                        </div>
                    </Field>

                    <div className="flex flex-wrap items-center gap-3">
                        <Button type="submit" disabled={processing}>
                            {processing ? 'Saving…' : submitLabel}
                        </Button>
                        <Button asChild variant="outline">
                            <Link href="/admin/posts">Cancel</Link>
                        </Button>
                    </div>
                </FieldGroup>
            )}
        </Form>
    );
}
