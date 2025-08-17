import React, { useState } from "react";
import { ArrowLeft, ShieldTick, CheckCircle } from "@untitledui/icons";
import { Button } from "@/components/base/buttons/button";
import { OTPInput, SlotProps } from "input-otp";
import { FeaturedIcon } from "@/components/foundations/featured-icon/featured-icons";
import { BackgroundPattern } from "@/components/shared-assets/background-patterns";
import { useAuth } from "@/providers/auth-provider";
import { useNavigate, useLocation } from "react-router";
import { cx } from "@/utils/cx";

// Custom OTP Slot component
function Slot(props: SlotProps & { size?: 'sm' | 'md' }) {
    const size = props.size || 'md';
    const sizeClasses = {
        sm: "w-16 h-16 text-display-md",
        md: "w-20 h-20 text-display-lg"
    };
    
    return (
        <div
            className={cx(
                "relative flex items-center justify-center rounded-xl bg-primary text-center font-medium text-placeholder_subtle shadow-xs ring-1 ring-primary transition-[box-shadow,background-color] duration-100 ease-linear ring-inset",
                sizeClasses[size],
                props.isActive && "ring-2 ring-brand outline-2 outline-offset-2 outline-brand",
                props.char && "text-brand-tertiary_alt ring-2 ring-brand",
            )}
        >
            {props.char !== null && <div>{props.char}</div>}
            {props.hasFakeCaret && <FakeCaret />}
        </div>
    );
}

// Fake caret component
function FakeCaret() {
    return (
        <div className="pointer-events-none h-[1em] w-0.5 animate-caret-blink bg-fg-brand-primary text-display-lg font-medium" />
    );
}

export const TwoFactorVerification = () => {
    const [code, setCode] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    
    const { verifyTwoFactorToken, completeAuthentication, isAuthenticated, user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    
    // Get user data from navigation state
    const pendingAuthData = (location.state as any)?.pendingAuthData;
    
    React.useEffect(() => {
        if (!pendingAuthData) {
            console.warn('No pending auth data found, redirecting to login');
            navigate('/login');
        }
    }, [pendingAuthData, navigate]);

    // Debug effect to track code state
    React.useEffect(() => {
        console.log('Current code state:', code, 'Length:', code.length, 'Button disabled:', isLoading || code.length !== 6);
    }, [code, isLoading]);

    // Debug effect to track authentication state
    React.useEffect(() => {
        console.log('Auth state changed:', { isAuthenticated, user: user?.email, showSuccess });
    }, [isAuthenticated, user, showSuccess]);

    const handleCodeChange = (value: string) => {
        console.log('Code changed:', value, 'Length:', value.length);
        setCode(value);
        setError("");
        
        // Auto-submit when code is complete
        if (value.length === 6 && !isLoading) {
            setTimeout(() => {
                handleSubmitWithCode(value);
            }, 100);
        }
    };

    const handleSubmitWithCode = async (codeValue?: string) => {
        const currentCode = codeValue || code;
        if (currentCode.length !== 6) {
            setError("Please enter a complete 6-digit code");
            return;
        }
        
        setIsLoading(true);
        setError("");
        
        try {
            console.log('Verifying 2FA code:', currentCode.substring(0, 2) + '****');
            const response = await verifyTwoFactorToken(currentCode);
            
            // The response structure from the logs shows:
            // response = { success: true, data: { accessToken, refreshToken, user } }
            if (response && response.success && response.data) {
                console.log('2FA verification successful, response:', response);
                
                // Extract tokens and user from the 2FA response
                // Structure: response.data contains { accessToken, refreshToken, user }
                const { accessToken, refreshToken, user } = response.data;
                
                console.log('✅ 2FA response contains:');
                console.log('- accessToken:', accessToken ? 'EXISTS' : 'MISSING');
                console.log('- refreshToken:', refreshToken ? 'EXISTS' : 'MISSING');
                console.log('- user:', user ? user.email : 'MISSING');
                
                // Complete authentication using the tokens from 2FA response
                if (accessToken && user) {
                    console.log('✅ Calling completeAuthentication with 2FA tokens...');
                    
                    // Complete authentication using the provider function
                    // Pass both tokens to completeAuthentication
                    completeAuthentication(user, accessToken, refreshToken);
                    
                    // Add small delay to ensure auth state is updated before showing success
                    setTimeout(() => {
                        setShowSuccess(true);
                    }, 100);
                    return;
                } else {
                    console.log('❌ Missing tokens or user in 2FA response');
                    throw new Error('Invalid 2FA response - missing tokens or user');
                }
            } else {
                console.log('❌ Invalid 2FA response structure:');
                console.log('- response exists:', !!response);
                console.log('- response.success:', response?.success);
                console.log('- response.data exists:', !!response?.data);
                throw new Error('Invalid 2FA response structure');
            }
        } catch (err: any) {
            console.error("2FA verification error:", err);
            if (err.response?.status === 401) {
                setError("Invalid or expired code. Please try again.");
            } else if (err.response?.status === 429) {
                setError("Too many attempts. Please wait before trying again.");
            } else {
                setError(err.response?.data?.message || err.message || "Invalid code. Please try again.");
            }
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmit = () => {
        handleSubmitWithCode();
    };

    const handleBackToLogin = () => {
        navigate('/login');
    };

    if (!pendingAuthData) {
        return (
            <section className="min-h-screen overflow-hidden bg-primary px-4 py-12 md:px-8 md:pt-24">
                <div className="mx-auto flex w-full max-w-90 flex-col gap-8">
                    <div className="flex flex-col items-center gap-6 text-center">
                        <div className="text-center">
                            <p className="text-md text-tertiary">Redirecting to login...</p>
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    // Show success page after successful verification
    if (showSuccess) {
        return <TwoFactorSuccess pendingAuthData={pendingAuthData} />;
    }

    return (
        <section className="min-h-screen overflow-hidden bg-primary px-4 py-12 md:px-8 md:pt-24">
            <div className="mx-auto flex w-full max-w-90 flex-col gap-8">
                <div className="flex flex-col items-center gap-6 text-center">
                    <div className="relative">
                        <FeaturedIcon color="gray" theme="modern" size="xl" className="relative z-10">
                            <ShieldTick className="size-7" />
                        </FeaturedIcon>
                        <BackgroundPattern pattern="grid" size="lg" className="absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block" />
                        <BackgroundPattern pattern="grid" size="md" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 md:hidden" />
                    </div>

                    <div className="z-10 flex flex-col gap-2 md:gap-3">
                        <h1 className="text-display-xs font-semibold text-primary md:text-display-sm">Two-factor authentication</h1>
                        <p className="text-md text-tertiary">
                            Please enter the 6-digit code from your authenticator app to complete login.
                        </p>
                        {pendingAuthData?.user && (
                            <p className="text-sm text-tertiary">
                                Logging in as: <span className="font-medium">{pendingAuthData.user.email}</span>
                            </p>
                        )}
                    </div>
                </div>

                {error && (
                    <div className="rounded-md bg-red-50 p-4 text-sm text-red-700">
                        {error}
                    </div>
                )}

                {isLoading && (
                    <div className="rounded-md bg-blue-50 p-3 text-sm text-blue-700">
                        <p>Verifying your code...</p>
                    </div>
                )}

                <div className="flex flex-col items-center gap-6 md:gap-8">
                    {/* Mobile OTP Input (smaller) */}
                    <div className="w-full max-w-md md:hidden">
                        <OTPInput
                            value={code}
                            onChange={handleCodeChange}
                            maxLength={6}
                            disabled={isLoading}
                            containerClassName="flex flex-row gap-2 justify-center"
                            render={({ slots }) => (
                                <>
                                    {slots.map((slot, idx) => (
                                        <Slot key={idx} {...slot} size="sm" />
                                    ))}
                                </>
                            )}
                        />
                    </div>
                    
                    {/* Desktop OTP Input (larger) */}
                    <div className="w-full max-w-md max-md:hidden">
                        <OTPInput
                            value={code}
                            onChange={handleCodeChange}
                            maxLength={6}
                            disabled={isLoading}
                            containerClassName="flex flex-row gap-3 justify-center"
                            render={({ slots }) => (
                                <>
                                    {slots.map((slot, idx) => (
                                        <Slot key={idx} {...slot} size="md" />
                                    ))}
                                </>
                            )}
                        />
                    </div>

                    <div className="w-full">
                        <Button 
                            onClick={handleSubmit} 
                            size="lg" 
                            className="w-full"
                            disabled={isLoading || code.length !== 6}
                        >
                            {isLoading ? "Verifying..." : "Verify code"}
                        </Button>
                    </div>
                </div>

                <div className="flex flex-col items-center gap-8 text-center">
                    <p className="text-sm text-tertiary">
                        Can't access your authenticator app?
                    </p>
                    <Button 
                        color="link-gray" 
                        size="md" 
                        onClick={handleBackToLogin} 
                        className="mx-auto" 
                        iconLeading={ArrowLeft}
                    >
                        Back to log in
                    </Button>
                </div>
            </div>
        </section>
    );
};

interface TwoFactorSuccessProps {
    pendingAuthData?: any;
}

export const TwoFactorSuccess = ({ pendingAuthData }: TwoFactorSuccessProps) => {
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();
    
    const handleContinue = () => {
        // Get the original destination from the pending auth data or default to dashboard
        const destination = pendingAuthData?.from || '/dashboard';
        
        console.log('TwoFactorSuccess: Navigating to', destination);
        console.log('TwoFactorSuccess: isAuthenticated', isAuthenticated);
        
        // Add small delay to ensure auth state is updated
        setTimeout(() => {
            navigate(destination, { replace: true });
        }, 100);
    };

    const handleBackToLogin = () => {
        navigate('/login');
    };

    return (
        <section className="min-h-screen overflow-hidden bg-primary px-4 py-12 md:px-8 md:pt-24">
            <div className="mx-auto flex w-full max-w-90 flex-col gap-8">
                <div className="flex flex-col items-center gap-6 text-center">
                    <div className="relative">
                        <FeaturedIcon color="gray" theme="modern" size="xl" className="relative z-10">
                            <CheckCircle className="size-7" />
                        </FeaturedIcon>
                        <BackgroundPattern pattern="grid" size="lg" className="absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 md:block" />
                        <BackgroundPattern pattern="grid" size="md" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 md:hidden" />
                    </div>

                    <div className="z-10 flex flex-col gap-2 md:gap-3">
                        <h1 className="text-display-xs font-semibold text-primary md:text-display-sm">Email verified</h1>
                        <p className="text-md text-tertiary">Your password has been successfully reset. Click below to log in magically.</p>
                    </div>
                </div>

                <Button onClick={handleContinue} size="lg" className="w-full">
                    Continue
                </Button>

                <div className="flex flex-col items-center gap-8 text-center">
                    <p className="flex gap-1">
                        <span className="text-sm text-tertiary">Didn't receive the email?</span>
                        <Button color="link-color" size="md" onClick={() => console.log('Resend email')}>
                            Click to resend
                        </Button>
                    </p>
                    <Button 
                        color="link-gray" 
                        size="md" 
                        onClick={handleBackToLogin}
                        className="mx-auto" 
                        iconLeading={ArrowLeft}
                    >
                        Back to log in
                    </Button>
                </div>
            </div>
        </section>
    );
};