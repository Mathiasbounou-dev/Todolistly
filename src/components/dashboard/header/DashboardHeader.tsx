import React from "react";
import { ArrowLeft, HomeLine } from "@untitledui/icons";
import { Breadcrumbs } from "@/components/application/breadcrumbs/breadcrumbs";
import { Button } from "@/components/base/buttons/button";
import { cx } from "@/utils/cx";

export interface BreadcrumbItem {
    id: string;
    label?: string;
    href?: string;
    icon?: React.ComponentType<{ className?: string }>;
    isActive?: boolean;
}

export interface HeaderAction {
    id: string;
    label: string;
    icon?: React.ComponentType<{ className?: string }>;
    color?: "primary" | "secondary" | "danger" | "link-gray" | "link-color";
    size?: "sm" | "md" | "lg";
    onClick?: () => void;
    href?: string;
}

export interface DashboardHeaderProps {
    title: string;
    subtitle?: string;
    breadcrumbs?: BreadcrumbItem[];
    actions?: HeaderAction[];
    showBackButton?: boolean;
    onBackClick?: () => void;
    className?: string;
    isMobile?: boolean;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
    title,
    subtitle,
    breadcrumbs = [],
    actions = [],
    showBackButton = false,
    onBackClick,
    className,
    isMobile = false,
}) => {
    const renderBreadcrumbs = () => {
        if (breadcrumbs.length === 0) return null;

        return (
            <div className="max-lg:hidden">
                <Breadcrumbs type="button">
                    {breadcrumbs.map((item) => {
                        const Icon = item.icon;
                        return (
                            <Breadcrumbs.Item
                                key={item.id}
                                href={item.href}
                                icon={Icon}
                            >
                                {item.label}
                            </Breadcrumbs.Item>
                        );
                    })}
                </Breadcrumbs>
            </div>
        );
    };

    const renderMobileBackButton = () => {
        if (!showBackButton && !isMobile) return null;

        return (
            <div className="flex lg:hidden">
                <Button
                    href="#"
                    color="link-gray"
                    size="md"
                    iconLeading={ArrowLeft}
                    onClick={onBackClick}
                >
                    Back
                </Button>
            </div>
        );
    };

    const renderActions = () => {
        if (actions.length === 0) return null;

        return (
            <div className="flex flex-col gap-4 lg:flex-row">
                <div className="flex items-start gap-3">
                    {actions.map((action) => {
                        const Icon = action.icon;
                        return (
                            <Button
                                key={action.id}
                                iconLeading={Icon}
                                color={action.color || "secondary"}
                                size={action.size || "md"}
                                onClick={action.onClick}
                                href={action.href}
                            >
                                <span className="hidden lg:inline">
                                    {action.label}
                                </span>
                                <span className="lg:hidden">
                                    {action.label.split(' ').pop()}
                                </span>
                            </Button>
                        );
                    })}
                </div>
            </div>
        );
    };

    return (
        <div className={cx(
            "relative flex flex-col gap-4",
            className
        )}>
            {/* Breadcrumbs */}
            {renderBreadcrumbs()}

            {/* Mobile Back Button */}
            {renderMobileBackButton()}

            {/* Title and Actions */}
            <div className="flex flex-col gap-4 lg:flex-row lg:justify-between">
                <div className="flex flex-col gap-0.5 md:gap-1">
                    <h1 className="text-xl font-semibold text-primary lg:text-display-xs">
                        {title}
                    </h1>
                    {subtitle && (
                        <p className="text-sm text-tertiary lg:text-base">
                            {subtitle}
                        </p>
                    )}
                </div>

                {/* Actions */}
                {renderActions()}
            </div>
        </div>
    );
};

// Hook pour gérer les breadcrumbs de manière réactive
export const useBreadcrumbs = () => {
    const [breadcrumbs, setBreadcrumbs] = React.useState<BreadcrumbItem[]>([]);

    const addBreadcrumb = (item: BreadcrumbItem) => {
        setBreadcrumbs(prev => [...prev, item]);
    };

    const setBreadcrumbList = (items: BreadcrumbItem[]) => {
        setBreadcrumbs(items);
    };

    const clearBreadcrumbs = () => {
        setBreadcrumbs([]);
    };

    return {
        breadcrumbs,
        addBreadcrumb,
        setBreadcrumbList,
        clearBreadcrumbs,
    };
};