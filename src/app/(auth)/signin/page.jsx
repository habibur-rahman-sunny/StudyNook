"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Check } from "@gravity-ui/icons";
import {
    Button,
    Description,
    FieldError,
    Form,
    Input,
    Label,
    TextField
} from "@heroui/react";
import { toast } from "react-toastify";
import { authClient } from "@/app/lib/auth-client";

const SignInForm = () => {
    const searchParams = useSearchParams();
    const callbackURL = searchParams.get("callbackUrl") || "/";

    const onSubmit = async (e) => {
        e.preventDefault();

        const form = e.currentTarget;
        const formData = new FormData(form);
        const userData = Object.fromEntries(formData.entries());

        try {
            const { data, error } = await authClient.signIn.email({
                email: userData.email,
                password: userData.password,
                rememberMe: true,
                callbackURL
            });

            if (error) {
                toast.error(error.message || "Invalid email or password");
                return;
            }

            if (data) {
                toast.success("Login successful!");
                form.reset();
            }
        } catch (error) {
            toast.error("Something went wrong!");
            console.error(error);
        }
    };

    const handleGoogleLogin = async () => {
        try {
            const { error } = await authClient.signIn.social({
                provider: "google",
                callbackURL
            });

            if (error) {
                toast.error(error.message);
            }
        } catch (error) {
            toast.error("Google login failed!");
            console.error(error);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
            <div className="w-full max-w-md rounded-xl border bg-white p-6 shadow-md">
                <h1 className="mb-6 text-center text-2xl font-bold">
                    Login
                </h1>

                <Form className="flex flex-col gap-4" onSubmit={onSubmit}>
                    <TextField
                        aria-label="Email"
                        isRequired
                        name="email"
                        type="email"
                    >
                        <Label>Email</Label>
                        <Input placeholder="Enter your email" />
                        <FieldError />
                    </TextField>

                    <TextField
                        aria-label="Password"
                        isRequired
                        name="password"
                        type="password"
                    >
                        <Label>Password</Label>
                        <Input placeholder="Enter your password" />
                        <Description>
                            Enter your account password
                        </Description>
                        <FieldError />
                    </TextField>

                    <Button
                        className="w-full bg-green-800 text-white"
                        type="submit"
                    >
                        <Check /> Login
                    </Button>

                    <div className="flex items-center gap-3">
                        <div className="h-px flex-1 bg-gray-200"></div>
                        <span className="text-sm text-gray-500">OR</span>
                        <div className="h-px flex-1 bg-gray-200"></div>
                    </div>

                    <Button
                        className="w-full"
                        variant="secondary"
                        type="button"
                        onPress={handleGoogleLogin}
                    >
                        Continue with Google
                    </Button>

                    <p className="text-center text-sm">
                        Do not have an account?{" "}
                        <Link
                            href="/register"
                            className="font-medium text-green-800 hover:underline"
                        >
                            Register
                        </Link>
                    </p>
                </Form>
            </div>
        </div>
    );
};

const SignInPage = () => {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <SignInForm />
        </Suspense>
    );
};

export default SignInPage;