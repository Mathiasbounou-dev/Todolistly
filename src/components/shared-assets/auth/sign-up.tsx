import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router";
import { Button } from "@/components/base/buttons/button";
import { SocialButton } from "@/components/base/buttons/social-button";
import { Form } from "@/components/base/form/form";
import { Input } from "@/components/base/input/input";
import { cx } from "@/utils/cx";
import { LogoMark } from "./logomark";
import { AuthSplitImageLayout } from "./auth-split-image-layout";
import { AuthSplitQuoteLayout } from "./auth-split-quote-layout";
import { useAuth } from "@/providers/auth-provider";


export const SignupSimple = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    
    const { register } = useAuth();
    const navigate = useNavigate();
    
    
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        
        // Validate password requirements
        if (password.length < 8) {
            setError("Password must be at least 8 characters long");
            return;
        }
        
        if (!password.match(/[!@#$%^&*(),.?":{}|<>]/)) {
            setError("Password must contain at least one special character");
            return;
        }
        
        setIsLoading(true);
        
        try {
            await register({
                firstName: name.split(' ')[0],
                lastName: name.split(' ').slice(1).join(' '),
                email,
                password,
            });
            
            // Redirect to email verification or dashboard
            navigate("/email-verification");
        } catch (err: any) {
            console.error("Registration error:", err);
            setError(err.message || "Failed to create account. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AuthSplitQuoteLayout>
            <div className="flex w-full flex-col gap-8">
                <div className="flex flex-col items-center gap-6 text-center">
                    <div className="z-10 flex flex-col gap-2 md:gap-3">
                        <h1 className="text-display-xs font-semibold text-primary md:text-display-sm">Create an account</h1>
                        <p className="text-md text-tertiary">Start your 30-day free trial.</p>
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
                    <div className="flex flex-col gap-5">
                        <Input 
                            isRequired 
                            hideRequiredIndicator 
                            label="Name" 
                            type="text" 
                            name="name" 
                            placeholder="Enter your name" 
                            size="md"
                            value={name}
                            onChange={(value) => setName(value)}
                            disabled={isLoading}
                        />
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
                        <Input
                            isRequired
                            hideRequiredIndicator
                            label="Password"
                            type="password"
                            name="password"
                            size="md"
                            placeholder="Create a password"
                            value={password}
                            onChange={(value) => setPassword(value)}
                            minLength={8}
                            pattern='.*[!@#$%^&*(),.?\":{}|<>].*'
                            disabled={isLoading}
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

                    <div className="z-10 flex flex-col gap-4">
                        <Button type="submit" size="lg" disabled={isLoading}>
                            {isLoading ? "Creating account..." : "Get started"}
                        </Button>
                        <SocialButton social="google" theme="color" disabled={isLoading}>
                            Sign up with Google
                        </SocialButton>
                    </div>
                </Form>

                <div className="flex justify-center gap-1 text-center">
                    <span className="text-sm text-tertiary">Already have an account?</span>
                    <Link to="/login" className="text-sm font-medium text-primary hover:text-primary/80">
                        Log in
                    </Link>
                </div>
            </div>
        </AuthSplitQuoteLayout>
    );
};

export const SignupSimpleSocialLogins = () => {
    return (
        <AuthSplitImageLayout imageUrl="https://images.unsplash.com/photo-1579547945413-497e1b99dac0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1632&h=2000&q=80">
            <div className="flex w-full flex-col gap-8">
                <div className="flex flex-col items-center gap-6 text-center">
                    <div className="relative">
                        <LogoMark size="lg" className="relative z-10 max-md:hidden" />
                        <LogoMark size="md" className="relative z-10 md:hidden" />
                    </div>
                    <div className="z-10 flex flex-col gap-2 md:gap-3">
                        <h1 className="text-display-xs font-semibold text-primary md:text-display-sm">Create an account</h1>
                        <p className="text-md text-tertiary">Start your 30-day free trial.</p>
                    </div>
                </div>

                <Form
                    onSubmit={(e) => {
                        e.preventDefault();
                        const data = Object.fromEntries(new FormData(e.currentTarget));
                        console.log("Form data:", data);
                    }}
                    className="flex flex-col gap-6"
                >
                    <div className="flex flex-col gap-4">
                        <Input isRequired type="email" name="email" placeholder="Enter your email" size="md" />

                        <Button type="submit" size="lg">
                            Get started
                        </Button>
                    </div>

                    <div className="flex items-center gap-x-2">
                        <div className="flex-1 border-t border-secondary"></div>
                        <span className="text-sm font-medium text-tertiary">OR</span>
                        <div className="flex-1 border-t border-secondary"></div>
                    </div>

                    <div className="flex flex-col gap-3">
                        <SocialButton social="google" theme="color">
                            Sign up with Google
                        </SocialButton>
                        <SocialButton social="facebook" theme="color">
                            Sign up with Facebook
                        </SocialButton>
                        <SocialButton social="apple" theme="color">
                            Sign up with Apple
                        </SocialButton>
                    </div>
                </Form>

                <div className="flex justify-center gap-1 text-center">
                    <span className="text-sm text-tertiary">Already have an account?</span>
                    <Button href="#" color="link-color" size="md">
                        Log in
                    </Button>
                </div>
            </div>
        </AuthSplitImageLayout>
    );
};