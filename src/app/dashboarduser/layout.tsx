"use client";

import { ReactNode } from "react";
import { useState } from "react";
import { Bell } from "lucide-react";
import { Sidebar } from "./components/Sidebar";

interface DashboarduserLayoutProps {
    children: ReactNode;
}

const DashboarduserLayout = ({ children }: DashboarduserLayoutProps) => {
    const [notification, setNotification] = useState(3);
    return (
        <div className="flex h-screen">
            {/* Barre latérale */}
            <aside className="z-10 w-40 shadow-md">
                <Sidebar />
            </aside>

            {/* Contenu principal */}
            <main className="z-0 flex w-35 flex-1 flex-col">
                {/* Barre du haut avec notifications */}
                <header className="mt-1 flex items-center justify-end rounded-2xl border-b border-gray-800 bg-black/80 p-3 opacity-80 shadow-sm backdrop-blur-md">
                    <button className="relative rounded-lg p-2 transition hover:bg-gray-800">
                        <Bell size={30} />
                        {notification > 0 && (
                            <span className="absolute -top-0 -right-0 rounded-full bg-red-500 px-1.5 py-0.5 text-xs text-white">
                                {notification > 2 ? "2+" : notification}
                            </span>
                        )}
                    </button>
                </header>

                {/* Contenu dynamique */}
                <section className="flex-1 overflow-y-auto p-2">{children}</section>
            </main>
        </div>
    );
};

export default DashboarduserLayout;
