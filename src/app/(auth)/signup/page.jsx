"use client";

import Link from "next/link";
import { Check } from "@gravity-ui/icons";
import { Button, Description, FieldError, Form, Input, Label, TextField } from "@heroui/react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { authClient } from "@/app/lib/auth-client";

const SignUpPage = () => {
    const router = useRouter();

    const onSubmit = async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const formData = new FormData(form);
        const userData = Object.fromEntries(formData.entries());

        try {
            const { data, error } = await authClient.signUp.email({
                name: userData.name,
                email: userData.email,
                password: userData.password,
                image: userData.image
            });

            if (error) {
                toast.error(error.message);
                return;
            }

            if (data) {
                await authClient.signOut();

                toast.success("Registration successful! Please login.");
                form.reset();
                router.push("/signin");
            }
        } catch (error) {
            toast.error("Something went wrong!");
            console.error(error);
        }
    };

    const handleGoogleRegister = async () => {
        try {
            const { error } = await authClient.signIn.social({
                provider: "google",
                callbackURL: "/"
            });

            if (error) {
                toast.error(error.message);
            }
        } catch (error) {
            toast.error("Google registration failed!");
            console.error(error);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-8">
            <div className="w-full max-w-md rounded-xl border bg-white p-6 shadow-md">
                <h1 className="mb-6 text-center text-2xl font-bold">Register</h1>

                <Form className="flex flex-col gap-4" onSubmit={onSubmit}>
                    <TextField aria-label="Name" isRequired name="name">
                        <Label>Name</Label>
                        <Input placeholder="Enter your name" />
                        <FieldError />
                    </TextField>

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
                        aria-label="Photo URL"
                        isRequired
                        name="image"
                        type="url"
                    >
                        <Label>Photo URL</Label>
                        <Input placeholder="Enter your photo URL" />
                        <FieldError />
                    </TextField>

                    <TextField
                        aria-label="Password"
                        isRequired
                        name="password"
                        type="password"
                        validate={(value) => {
                            if (value.length < 6) {
                                return "Password must be at least 6 characters";
                            }
                            if (!/[A-Z]/.test(value)) {
                                return "Password must contain at least one uppercase letter";
                            }
                            if (!/[a-z]/.test(value)) {
                                return "Password must contain at least one lowercase letter";
                            }
                            return null;
                        }}
                    >
                        <Label>Password</Label>
                        <Input placeholder="Enter your password" />
                        <Description>
                            Minimum 6 characters with at least one uppercase and one lowercase letter.
                        </Description>
                        <FieldError />
                    </TextField>

                    <Button className="w-full bg-green-800 text-white" type="submit">
                        <Check /> Register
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
                        onPress={handleGoogleRegister}
                    >
                        Continue with Google
                    </Button>

                    <p className="text-center text-sm">
                        Already have an account?{" "}
                        <Link
                            href="/signin"
                            className="font-medium text-green-800 hover:underline"
                        >
                            Login
                        </Link>
                    </p>
                </Form>
            </div>
        </div>
    );
};

export default SignUpPage;