"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Grid } from "@/components/shared-assets/background-patterns/grid";
import { Logo } from "../../public/Logo";
import fond from "../../public/fond.jpg";
import lumier from "../../public/lumier.png";
import { Button } from "./../components/base/buttons/button";

export const HomeScreen = () => {
    const router = useRouter();
    return (
        <>
            <div className="relative z-10">
                <div className="flex min-h-screen flex-col items-center justify-center space-y-4">
                    <div className="flex flex-row items-center space-x-3">
                        <div className="rounded-3xl">
                            <Logo height="56" width="56" className={""} />
                        </div>
                        <h1 className="font-bold md:text-2xl lg:text-6xl">Todolistly</h1>
                    </div>
                    <Button
                        onClick={() => {
                            router.push("/authentier");
                        }}
                        className="animate-gradient-x from-blue hover:from-blue hover:to-blue focus:from-blue focus:to-blue active:from-blue active:to-blue flex items-center space-x-2 rounded-md border-[1px] bg-transparent bg-gradient-to-r via-black to-black bg-[length:200%_200%] font-semibold hover:bg-gradient-to-r hover:via-blue-700"
                    >
                        <div className="flex items-center space-x-2">
                            <span>Commencer</span>
                            <ArrowRight />
                        </div>
                    </Button>
                </div>
            </div>

            <div className="relative z-1 flex flex-col items-center"></div>
            <div className="absolute top-0 right-0 bottom-0 left-0 z-0 flex items-center justify-center">
                <Grid size={"lg"} className="opacity-100" />
                <Image src={fond} alt="Background" className="fixed z-0 h-screen w-full bg-cover object-cover opacity-50 blur-md" />
            </div>
        </>
    );
};
