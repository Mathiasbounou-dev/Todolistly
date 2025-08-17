"use client";

import { BarChartSquare02, Folder, HomeLine, LayoutAlt01, MessageChatCircle, PieChart03, Rows01, Settings01 } from "@untitledui/icons";
import { usePathname } from "next/navigation";
import type { NavItemDividerType, NavItemType } from "@/components/application/app-navigation/config";
import { SidebarNavigationSectionDividers } from "@/components/application/app-navigation/sidebar-navigation/sidebar-section-dividers";
import { BadgeWithDot } from "@/components/base/badges/badges";

const navItemsWithDividers: (NavItemType | NavItemDividerType)[] = [
    {
        label: "Accueil",
        href: "/",
        icon: HomeLine,
    },
    {
        label: "Tableau de bord",
        href: "/dashboarduser",
        icon: BarChartSquare02,
    },
    { divider: true },
    {
        label: "Tâches",
        href: "/dashboarduser/taches",
        icon: Rows01,
        items: [
            { label: "Toutes les tâches", href: "/dashboarduser/taches" },
            { label: "Terminées", href: "/taches/my" },
            { label: "Non Terminées", href: "/taches/completed" },
        ],
    },
    {
        label: "Projets",
        href: "/projects",
        icon: Folder,
        items: [
            { label: "Projets actifs", href: "/projects/active" },
            { label: "Projets archivés", href: "/projects/archived" },
        ],
    },
    { divider: true },
    {
        label: "Équipes",
        href: "/teams",
        icon: MessageChatCircle,
    },
    {
        label: "Rapports",
        href: "/reports",
        icon: PieChart03,
    },
    {
        label: "Paramètres",
        href: "/settings",
        icon: Settings01,
    },
    {
        label: "Support",
        href: "/support",
        icon: MessageChatCircle,
        badge: (
            <BadgeWithDot color="success" type="modern" size="sm">
                En ligne
            </BadgeWithDot>
        ),
    },
];

export const Sidebar = () => {
    const pathname = usePathname();

    return <SidebarNavigationSectionDividers activeUrl={pathname} items={navItemsWithDividers} />;
};
