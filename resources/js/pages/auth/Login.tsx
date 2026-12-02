import { Form, Head, Link, usePage } from '@inertiajs/react';
import { CircleCheck, Eye, EyeOff, LogIn } from 'lucide-react';
import { useState } from 'react';

import { Alert, AlertDescription } from '../../components/ui/alert';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../components/ui/card';
import { Checkbox } from '../../components/ui/checkbox';
import { Field, FieldError, FieldGroup, FieldLabel } from '../../components/ui/field';
import { Input } from '../../components/ui/input';
import type { SharedProps } from '../../types';

interface Props {
    status?: string | null;
}

export default function Login({ status }: Props) {
    const { name } = usePage<SharedProps>().props;
    const [showPassword, setShowPassword] = useState(false);

    return (
        <>
            <Head title="Log in" />

            <div className="min-h-screen bg-background px-6 py-12 text-foreground">
                <div className="mx-auto flex w-full max-w-sm flex-col items-center justify-center">
                    <div className="w-full max-w-sm">
                        <div className="mb-8 flex flex-col items-center text-center">
                            <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                                <LogIn className="size-5" />
                            </div>
                            <p className="text-sm font-medium text-muted-foreground">{name}</p>
                        </div>

                        <Card className="shadow-lg">
                            <CardHeader>
                                <CardTitle className="text-xl">Welcome back</CardTitle>
                                <CardDescription>Sign in to your account to continue.</CardDescription>
                            </CardHeader>

                            <CardContent>
                                {status && (
                                    <Alert className="mb-6">
                                        <CircleCheck />
                                        <AlertDescription>{status}</AlertDescription>
                                    </Alert>
                                )}

                                <Form action="/login" method="post" resetOnSuccess={['password']}>
                                    {({ errors, processing }) => (
                                        <FieldGroup>
                                            <Field data-invalid={!!errors.email}>
                                                <FieldLabel htmlFor="email">Email</FieldLabel>
                                                <Input
                                                    id="email"
                                                    name="email"
                                                    type="email"
                                                    autoComplete="username"
                                                    autoFocus
                                                    required
                                                    placeholder="you@example.com"
                                                    aria-invalid={!!errors.email}
                                                />
                                                {errors.email && <FieldError>{errors.email}</FieldError>}
                                            </Field>

                                            <Field data-invalid={!!errors.password}>
                                                <FieldLabel htmlFor="password">Password</FieldLabel>
                                                <div className="relative">
                                                    <Input
                                                        id="password"
                                                        name="password"
                                                        type={showPassword ? 'text' : 'password'}
                                                        autoComplete="current-password"
                                                        required
                                                        className="pr-10"
                                                        aria-invalid={!!errors.password}
                                                    />
                                                    <Button
                                                        type="button"
                                                        variant="ghost"
                                                        size="icon"
                                                        className="absolute top-0 right-0 text-muted-foreground hover:text-foreground"
                                                        onClick={() => setShowPassword((value) => !value)}
                                                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                                                    >
                                                        {showPassword ? <EyeOff /> : <Eye />}
                                                    </Button>
                                                </div>
                                                {errors.password && <FieldError>{errors.password}</FieldError>}
                                            </Field>

                                            <Field orientation="horizontal">
                                                <Checkbox id="remember" name="remember" value="1" />
                                                <FieldLabel htmlFor="remember" className="font-normal">
                                                    Remember me
                                                </FieldLabel>
                                            </Field>

                                            <Button type="submit" disabled={processing} className="w-full">
                                                {processing ? 'Signing in…' : 'Sign in'}
                                            </Button>
                                        </FieldGroup>
                                    )}
                                </Form>
                            </CardContent>

                            <CardFooter className="justify-center text-sm text-muted-foreground">
                                <Link
                                    href="/"
                                    className="underline decoration-muted-foreground/30 underline-offset-4 transition hover:text-foreground"
                                >
                                    Back to home
                                </Link>
                            </CardFooter>
                        </Card>
                    </div>
                </div>
            </div>
        </>
    );
}
