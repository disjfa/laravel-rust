<script setup lang="ts">
import { Form, Link } from '@inertiajs/vue3';

import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import type { Post } from '@/types';

defineProps<{
    action: string;
    method: 'post' | 'put';
    post?: Post;
    submitLabel: string;
}>();
</script>

<template>
    <Form v-slot="{ errors, processing }" :action="action" :method="method">
        <FieldGroup>
            <Field :data-invalid="!!errors.name">
                <FieldLabel for="name">Title</FieldLabel>
                <Input
                    id="name"
                    name="name"
                    :default-value="post?.name"
                    placeholder="A clear post title"
                    maxlength="255"
                    required
                    autofocus
                    :aria-invalid="!!errors.name"
                />
                <FieldError v-if="errors.name">{{ errors.name }}</FieldError>
            </Field>

            <Field :data-invalid="!!errors.description">
                <FieldLabel for="description">Description</FieldLabel>
                <Textarea
                    id="description"
                    name="description"
                    :default-value="post?.description"
                    placeholder="Write a short description for the post card."
                    maxlength="255"
                    rows="5"
                    required
                    :aria-invalid="!!errors.description"
                />
                <FieldError v-if="errors.description">{{ errors.description }}</FieldError>
            </Field>

            <Field orientation="horizontal">
                <Checkbox id="published" name="published" value="1" :default-value="post?.published ?? false" />
                <div class="space-y-1">
                    <FieldLabel for="published" class="font-normal">Published</FieldLabel>
                    <p class="text-sm text-muted-foreground">Published posts appear on the public pages.</p>
                </div>
            </Field>

            <div class="flex flex-wrap items-center gap-3">
                <Button type="submit" :disabled="processing">{{ processing ? 'Saving…' : submitLabel }}</Button>
                <Button as-child variant="outline">
                    <Link href="/admin/posts">Cancel</Link>
                </Button>
            </div>
        </FieldGroup>
    </Form>
</template>
