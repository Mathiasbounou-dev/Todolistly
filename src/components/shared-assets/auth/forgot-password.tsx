import React, { useState } from "react";
import { ArrowLeft, Key01, Mail01, Lock01, CheckCircle } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import { Form } from "@/components/base/form/form";
import { Input } from "@/components/base/input/input";
import { FeaturedIcon } from "@/components/foundations/featured-icon/featured-icons";
import { cx } from "@/utils/cx";
import { AuthSplitImageLayout } from "./auth-split-image-layout";
import { useAuth } from "@/providers/auth-provider";
import { Link, useNavigate, useLocation } from "react-router";
import { BackgroundPattern } from "@/components/shared-assets/background-patterns";

export const Step1ForgotPassword = () => {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    
    const { requestPasswordReset } = useAuth();
    const navigate = useNavigate();
    
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        setIsLoading(true);
        
        try {
            await requestPasswordReset(email);
            // Redirect to check email page with email in state
            navigate("/check-email", { state: { email } });
        } catch (err: any) {
            console.error("Password reset request error:", err);
            // Handle different error types
            if (err.response?.status === 404) {
                setError("No account found with this email address.");
            } else if (err.response?.status === 429) {
                setError("Too many requests. Please wait before trying again.");
            } else {
                setError(err.response?.data?.message || err.message || "Failed to send reset instructions. Please try again.");
            }
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <section className="min-h-screen overflow-hidden bg-primary px-4 py-12 md:px-8 md:pt-24">
            <div className="mx-auto flex w-full max-w-90 flex-col gap-8">
                <div className="flex flex-col items-center gap-6 text-center">
                    <div className="relative">
                        <FeaturedIcon color="gray" theme="modern" size="xl" className="z-10">
                            <Key01 className="size-7" />
                        </FeaturedIcon>
                        <BackgroundPattern size="lg" pattern="grid" className="absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block" />
                        <BackgroundPattern size="md" pattern="grid" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 md:hidden" />
                    </div>

                    <div className="z-10 flex flex-col gap-2 md:gap-3">
                        <h1 className="text-display-xs font-semibold text-primary md:text-display-sm">Forgot password?</h1>
                        <p className="self-stretch text-md text-tertiary">No worries, we'll send you reset instructions.</p>
                    </div>
                </div>

                {error && (
                    <div className="rounded-md bg-red-50 p-4 text-sm text-red-700">
                        {error}
                    </div>
                )}

                <Form
                    onSubmit={handleSubmit}
                    className="z-10 flex flex-col gap-6"
                >
                    <Input 
                        isRequired 
                        hideRequiredIndicator 
                        label="Email" 
                        type="email" 
                        name="email" 
                        placeholder="Enter your email" 
                        size="md"
                        value={email}
                        onChange={(value) => setEmail(value)}
                        disabled={isLoading}
                    />

                    <div className="flex flex-col gap-4">
                        <Button type="submit" size="lg" disabled={isLoading}>
                            {isLoading ? "Sending..." : "Reset password"}
                        </Button>
                    </div>
                </Form>

                <div className="z-10 flex justify-center gap-1 text-center">
                    <Button size="md" color="link-gray" href="/login" className="mx-auto" iconLeading={ArrowLeft}>
                        Back to log in
                    </Button>
                </div>
            </div>
        </section>
    );
};
export const Step2CheckEmail = () => {
    const [isResending, setIsResending] = useState(false);
    const [resendMessage, setResendMessage] = useState("");
    const { requestPasswordReset } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    
    // Get email from navigation state or fallback
    const email = (location.state as any)?.email || "your email";
    
    const handleResend = async () => {
        if (email === "your email") {
            navigate("/forgot-password");
            return;
        }
        
        setIsResending(true);
        setResendMessage("");
        
        try {
            await requestPasswordReset(email);
            setResendMessage("Reset instructions sent again!");
        } catch (err: any) {
            console.error("Resend error:", err);
            setResendMessage("Failed to resend. Please try again.");
        } finally {
            setIsResending(false);
        }
    };
    
    const handleOpenEmailApp = () => {
        // Try to open the default email application
        window.location.href = `mailto:`;
    };

    return (
        <section className="min-h-screen overflow-hidden bg-primary px-4 py-12 md:gap-24 md:px-8 md:pt-24">
            <div className="mx-auto flex w-full max-w-90 flex-col gap-8">
                <div className="flex flex-col items-center gap-6 text-center">
                    <div className="relative">
                        <FeaturedIcon color="gray" className="z-10" theme="modern" size="xl">
                            <Mail01 className="size-7" />
                        </FeaturedIcon>
                        <BackgroundPattern size="lg" pattern="grid" className="absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block" />
                        <BackgroundPattern size="md" pattern="grid" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 md:hidden" />
                    </div>
                    <div className="z-10 flex flex-col gap-2 md:gap-3">
                        <h1 className="text-display-xs font-semibold text-primary md:text-display-sm">Check your email</h1>
                        <p className="text-md text-tertiary">
                            We sent a password reset link to
                            <span className="text-md font-medium"> {email}</span>
                        </p>
                    </div>
                </div>

                <div>
                    <Button onClick={handleOpenEmailApp} size="lg" className="w-full">
                        Open email app
                    </Button>
                </div>

                <div className="flex flex-col items-center gap-8 text-center">
                    {resendMessage && (
                        <div className={`text-sm ${resendMessage.includes("Failed") ? "text-red-600" : "text-green-600"}`}>
                            {resendMessage}
                        </div>
                    )}
                    <p className="flex gap-1">
                        <span className="text-sm text-tertiary">Didn't receive the email?</span>
                        <Button 
                            color="link-color" 
                            size="md" 
                            onClick={handleResend}
                            disabled={isResending}
                        >
                            {isResending ? "Sending..." : "Click to resend"}
                        </Button>
                    </p>
                    <Button size="md" color="link-gray" href="/login" className="mx-auto" iconLeading={ArrowLeft}>
                        Back to log in
                    </Button>
                </div>
            </div>
        </section>
    );
};
export const Step3SetNewPassword = () => {
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    
    const { resetPassword } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    
    // Get reset token from URL params
    const searchParams = new URLSearchParams(location.search);
    const resetToken = searchParams.get('token');
    
    // Debug: Log the current URL and token
    React.useEffect(() => {
        console.log('Current location:', location.pathname + location.search);
        console.log('Reset token from URL:', resetToken);
    }, [location, resetToken]);
    
    // Redirect if no token (but give time for the URL to load)
    React.useEffect(() => {
        const timer = setTimeout(() => {
            if (!resetToken) {
                console.warn('No reset token found in URL, redirecting to forgot-password');
                navigate('/forgot-password');
            }
        }, 500); // Increased timeout to be sure
        
        return () => clearTimeout(timer);
    }, [resetToken, navigate]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        
        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }
        
        if (!resetToken) {
            setError("Invalid or missing reset token. Please request a new password reset.");
            return;
        }
        
        setIsLoading(true);
        
        try {
            console.log('Attempting password reset with token:', resetToken.substring(0, 20) + '...');
            await resetPassword(resetToken, password, confirmPassword);
            console.log('Password reset successful, redirecting to success page');
            navigate('/reset-success');
        } catch (err: any) {
            console.error("Password reset error:", err);
            if (err.response?.status === 400) {
                setError("Invalid or expired reset token. Please request a new password reset.");
            } else if (err.response?.status === 401) {
                setError("Reset token has expired. Please request a new password reset.");
            } else if (err.response?.status === 422) {
                setError("Password does not meet requirements. Please ensure it has at least 8 characters and contains special characters.");
            } else if (err.response?.status === 404) {
                setError("Reset token not found. Please request a new password reset.");
            } else {
                setError(err.response?.data?.message || err.message || "Failed to reset password. Please try again.");
            }
        } finally {
            setIsLoading(false);
        }
    };

    // Show loading state if no token yet (during initial load)
    if (!resetToken && location.search.includes('token=')) {
        return (
            <section className="min-h-screen overflow-hidden bg-primary px-4 py-12 md:gap-24 md:px-8 md:pt-24">
                <div className="mx-auto flex w-full max-w-90 flex-col gap-8">
                    <div className="flex flex-col items-center gap-6 text-center">
                        <div className="text-center">
                            <p className="text-md text-tertiary">Loading password reset form...</p>
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="min-h-screen overflow-hidden bg-primary px-4 py-12 md:gap-24 md:px-8 md:pt-24">
            <div className="mx-auto flex w-full max-w-90 flex-col gap-8">
                <div className="flex flex-col items-center gap-6 text-center">
                    <div className="relative">
                        <FeaturedIcon color="gray" className="z-10" theme="modern" size="xl">
                            <Lock01 className="size-7" />
                        </FeaturedIcon>
                        <BackgroundPattern size="lg" pattern="grid" className="absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block" />
                        <BackgroundPattern size="md" pattern="grid" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 md:hidden" />
                    </div>

                    <div className="z-10 flex flex-col gap-2 md:gap-3">
                        <h1 className="text-display-xs font-semibold text-primary md:text-display-sm">Set new password</h1>
                        <p className="text-md text-tertiary">Your new password must be different to previously used passwords.</p>
                    </div>
                </div>

                {error && (
                    <div className="rounded-md bg-red-50 p-4 text-sm text-red-700">
                        {error}
                    </div>
                )}

                {resetToken && (
                    <div className="rounded-md bg-green-50 p-3 text-sm text-green-700">
                        <p>Reset token received. You can now set your new password.</p>
                    </div>
                )}

                <Form
                    onSubmit={handleSubmit}
                    className="z-10 flex flex-col gap-6"
                >
                    <div className="flex flex-col gap-5">
                        <Input
                            isRequired
                            hideRequiredIndicator
                            label="Password"
                            type="password"
                            name="password"
                            placeholder="••••••••"
                            size="md"
                            value={password}
                            onChange={setPassword}
                            disabled={isLoading}
                            minLength={8}
                            pattern='.*[!@#$%^&*(),.?\":{}|<>].*'
                        />
                        <Input
                            isRequired
                            hideRequiredIndicator
                            label="Confirm password"
                            type="password"
                            name="password_confirm"
                            placeholder="••••••••"
                            size="md"
                            value={confirmPassword}
                            onChange={setConfirmPassword}
                            disabled={isLoading}
                            validate={(value) => value === password || "Passwords do not match"}
                        />
                        <div className="flex flex-col gap-3">
                            <span className="flex gap-2">
                                <div
                                    className={cx(
                                        "flex size-5 items-center justify-center rounded-full bg-fg-disabled_subtle text-fg-white transition duration-150 ease-in-out",
                                        password.length >= 8 ? "bg-fg-success-primary" : "",
                                    )}
                                >
                                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                                        <path
                                            d="M1.25 4L3.75 6.5L8.75 1.5"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                                <p className="text-sm text-tertiary">Must be at least 8 characters</p>
                            </span>
                            <span className="flex gap-2">
                                <div
                                    className={cx(
                                        "flex size-5 items-center justify-center rounded-full bg-fg-disabled_subtle text-fg-white transition duration-150 ease-in-out",
                                        password.match(/[!@#$%^&*(),.?":{}|<>]/) ? "bg-fg-success-primary" : "",
                                    )}
                                >
                                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                                        <path
                                            d="M1.25 4L3.75 6.5L8.75 1.5"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </div>
                                <p className="text-sm text-tertiary">Must contain one special character</p>
                            </span>
                        </div>
                    </div>

                    <div className="flex flex-col gap-4">
                        <Button type="submit" size="lg" disabled={isLoading || !password || !confirmPassword}>
                            {isLoading ? "Resetting..." : "Reset password"}
                        </Button>
                    </div>
                </Form>

                <div className="z-10 flex justify-center gap-1 text-center">
                    <Button size="md" color="link-gray" href="/login" className="mx-auto" iconLeading={ArrowLeft}>
                        Back to log in
                    </Button>
                </div>
            </div>
        </section>
    );
};
export const Step3Success = () => {
    const navigate = useNavigate();
    
    const handleContinue = () => {
        navigate('/login');
    };

    return (
        <section className="min-h-screen overflow-hidden bg-primary px-4 py-12 md:gap-24 md:px-8 md:pt-24">
            <div className="mx-auto flex w-full max-w-90 flex-col gap-8">
                <div className="flex flex-col items-center gap-6 text-center">
                    <div className="relative">
                        <FeaturedIcon color="gray" className="z-10" theme="modern" size="xl">
                            <CheckCircle className="size-7" />
                        </FeaturedIcon>
                        <BackgroundPattern size="lg" pattern="grid" className="absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block" />
                        <BackgroundPattern size="md" pattern="grid" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 md:hidden" />
                    </div>

                    <div className="z-10 flex flex-col gap-2 md:gap-3">
                        <h1 className="text-display-xs font-semibold text-primary md:text-display-sm">Password reset</h1>
                        <p className="text-md text-tertiary">Your password has been successfully reset. Click below to log in magically.</p>
                    </div>
                </div>

                <div className="flex flex-col">
                    <Button onClick={handleContinue} size="lg">
                        Continue
                    </Button>
                </div>

                <div className="flex justify-center gap-1 text-center">
                    <Button size="md" color="link-gray" href="/login" className="mx-auto" iconLeading={ArrowLeft}>
                        Back to log in
                    </Button>
                </div>
            </div>
        </section>
    );
};