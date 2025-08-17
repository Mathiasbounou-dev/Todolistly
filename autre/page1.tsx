"use client";

import { useSession } from "next-auth/react";
import { signOut } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";

const page = () => {
    const { data: session } = useSession();
    return (
        <>
            <h1>Dashboard</h1>
            {session?.user ? (
                <>
                    {session?.user?.image && <Image src={session.user.image} alt={"user avatar"} className="rounded-full" width={100} height={100} />}
                    {session.user.name && <span>Welcome, {session.user.name}!</span>}

                    <button onClick={() => signOut()}>se deconnecter</button>
                </>
            ) : (
                <Link href="/app">
                    <button>se connecter</button>
                </Link>
            )}
        </>
    );
};

export default page;
