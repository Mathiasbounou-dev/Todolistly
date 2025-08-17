import { signIn } from "next-auth/react";
import { SocialButton } from "@/components/base/buttons/social-button";
import { useClipboard } from "@/hooks/use-clipboard";

export const HomeScreen = () => {
    const clipboard = useClipboard();

    return (
        <>
            <div className="flex h-screen flex-col items-center justify-center space-y-4">
                <div className="flex justify-center space-x-3">
                    <SocialButton onClick={() => signIn("google", { redirectTo: "/dashboard" })} social="google" theme="color" />
                    <SocialButton onClick={() => signIn("github", { redirectTo: "/dashboard" })} social="github" theme="color" />
                    <h1 className="text-6xl font-bold">Welcome to the App</h1>
                </div>
            </div>
        </>
    );
};
