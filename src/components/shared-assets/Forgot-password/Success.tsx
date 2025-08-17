"use client";

import { ArrowLeft, CheckCircle } from "@untitledui/icons";
import { useRouter } from "next/navigation";
import { Button } from "@/components/base/buttons/button";
import { FeaturedIcon } from "@/components/foundations/featured-icon/featured-icons";
import { BackgroundPattern } from "@/components/shared-assets/background-patterns";

export const Step3Success = () => {
    const router = useRouter();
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
                    <Button type="submit" size="lg" onClick={() => router.push("/auth/log-in")}>
                        Continue
                    </Button>
                </div>

                <div className="flex justify-center gap-1 text-center">
                    <Button size="md" color="link-gray" className="mx-auto" iconLeading={<ArrowLeft />} onClick={() => router.push("/auth/log-in")}>
                        Back to log in
                    </Button>
                </div>
            </div>
        </section>
    );
};
