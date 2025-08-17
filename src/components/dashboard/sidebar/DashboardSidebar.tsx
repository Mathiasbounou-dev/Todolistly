import { useState } from "react";
import { ChevronDown, ChevronRight } from "@untitledui/icons";
import { BadgeWithDot } from "@/components/base/badges/badges";
import { Button } from "@/components/base/buttons/button";
import { cx } from "@/utils/cx";

export interface SidebarItem {
    id: string;
    label: string;
    href: string;
    icon?: React.ComponentType<{ className?: string }>;
    badge?: number | React.ReactNode;
    items?: SidebarSubItem[];
    isActive?: boolean;
}

export interface SidebarSubItem {
    id: string;
    label: string;
    href: string;
    badge?: number | React.ReactNode;
    isActive?: boolean;
}

export interface SidebarFooterItem {
    id: string;
    label: string;
    href: string;
    icon?: React.ComponentType<{ className?: string }>;
    badge?: React.ReactNode;
}

export interface DashboardSidebarProps {
    items: SidebarItem[];
    footerItems?: SidebarFooterItem[];
    featureCard?: React.ReactNode;
    className?: string;
    onItemClick?: (item: SidebarItem | SidebarSubItem) => void;
}

export const DashboardSidebar: React.FC<DashboardSidebarProps> = ({
    items,
    footerItems = [],
    featureCard,
    className,
    onItemClick,
}) => {
    const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

    const toggleExpanded = (itemId: string) => {
        const newExpanded = new Set(expandedItems);
        if (newExpanded.has(itemId)) {
            newExpanded.delete(itemId);
        } else {
            newExpanded.add(itemId);
        }
        setExpandedItems(newExpanded);
    };

    const handleItemClick = (item: SidebarItem | SidebarSubItem) => {
        onItemClick?.(item);
    };

    const renderBadge = (badge: number | React.ReactNode) => {
        if (typeof badge === 'number') {
            return (
                <span className="inline-flex items-center justify-center px-2 py-1 text-xs font-medium bg-gray-100 text-gray-900 rounded-full">
                    {badge}
                </span>
            );
        }
        return badge;
    };

    return (
        <div className={cx(
            "flex h-screen w-72 flex-col bg-white border-r border-gray-200",
            className
        )}>
            {/* Navigation Items */}
            <nav className="flex-1 overflow-y-auto px-4 py-6">
                <ul className="space-y-1">
                    {items.map((item) => {
                        const isExpanded = expandedItems.has(item.id);
                        const hasSubItems = item.items && item.items.length > 0;
                        const Icon = item.icon;

                        return (
                            <li key={item.id}>
                                <div
                                    className={cx(
                                        "flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-gray-50 cursor-pointer",
                                        item.isActive 
                                            ? "bg-gray-100 text-gray-900" 
                                            : "text-gray-700 hover:text-gray-900"
                                    )}
                                    onClick={() => {
                                        if (hasSubItems) {
                                            toggleExpanded(item.id);
                                        } else {
                                            handleItemClick(item);
                                        }
                                    }}
                                >
                                    <div className="flex items-center gap-3">
                                        {Icon && <Icon className="h-5 w-5" />}
                                        <span>{item.label}</span>
                                        {item.badge && renderBadge(item.badge)}
                                    </div>
                                    {hasSubItems && (
                                        <div className="flex-shrink-0">
                                            {isExpanded ? (
                                                <ChevronDown className="h-4 w-4" />
                                            ) : (
                                                <ChevronRight className="h-4 w-4" />
                                            )}
                                        </div>
                                    )}
                                </div>

                                {/* Sub Items */}
                                {hasSubItems && isExpanded && (
                                    <ul className="mt-1 ml-8 space-y-1">
                                        {item.items?.map((subItem) => (
                                            <li key={subItem.id}>
                                                <div
                                                    className={cx(
                                                        "flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-gray-50 cursor-pointer",
                                                        subItem.isActive
                                                            ? "bg-gray-100 text-gray-900"
                                                            : "text-gray-600 hover:text-gray-900"
                                                    )}
                                                    onClick={() => handleItemClick(subItem)}
                                                >
                                                    <span>{subItem.label}</span>
                                                    {subItem.badge && renderBadge(subItem.badge)}
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </nav>

            {/* Feature Card */}
            {featureCard && (
                <div className="px-4 pb-4">
                    {featureCard}
                </div>
            )}

            {/* Footer Items */}
            {footerItems.length > 0 && (
                <div className="border-t border-gray-200 px-4 py-4">
                    <ul className="space-y-1">
                        {footerItems.map((item) => {
                            const Icon = item.icon;
                            return (
                                <li key={item.id}>
                                    <div
                                        className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900 cursor-pointer"
                                        onClick={() => handleItemClick(item)}
                                    >
                                        <div className="flex items-center gap-3">
                                            {Icon && <Icon className="h-5 w-5" />}
                                            <span>{item.label}</span>
                                        </div>
                                        {item.badge && renderBadge(item.badge)}
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            )}
        </div>
    );
};