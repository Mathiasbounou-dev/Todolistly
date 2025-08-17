import React from "react";
import { DashboardSidebar, type SidebarItem, type SidebarFooterItem } from "../sidebar/DashboardSidebar";
import { DashboardHeader, type BreadcrumbItem, type HeaderAction } from "../header/DashboardHeader";
import { cx } from "@/utils/cx";

export interface DashboardLayoutProps {
    // Sidebar configuration
    sidebarItems: SidebarItem[];
    sidebarFooterItems?: SidebarFooterItem[];
    featureCard?: React.ReactNode;
    onSidebarItemClick?: (item: SidebarItem) => void;

    // Header configuration
    title: string;
    subtitle?: string;
    breadcrumbs?: BreadcrumbItem[];
    headerActions?: HeaderAction[];
    showBackButton?: boolean;
    onBackClick?: () => void;

    // Content
    children: React.ReactNode;

    // Layout options
    className?: string;
    contentClassName?: string;
    containerMaxWidth?: 'container' | 'full' | 'none';
    
    // Mobile handling
    isMobile?: boolean;
    sidebarCollapsed?: boolean;
    onToggleSidebar?: () => void;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
    sidebarItems,
    sidebarFooterItems,
    featureCard,
    onSidebarItemClick,
    title,
    subtitle,
    breadcrumbs,
    headerActions,
    showBackButton,
    onBackClick,
    children,
    className,
    contentClassName,
    containerMaxWidth = 'container',
    isMobile = false,
    sidebarCollapsed = false,
    onToggleSidebar,
}) => {
    const getContainerClass = () => {
        switch (containerMaxWidth) {
            case 'container':
                return 'max-w-container';
            case 'full':
                return 'max-w-full';
            case 'none':
                return '';
            default:
                return 'max-w-container';
        }
    };

    return (
        <div className={cx("flex flex-col lg:flex-row min-h-screen", className)}>
            {/* Sidebar */}
            <DashboardSidebar
                items={sidebarItems}
                footerItems={sidebarFooterItems}
                featureCard={featureCard}
                onItemClick={onSidebarItemClick}
                className={cx(
                    "transition-transform duration-300 ease-in-out",
                    isMobile && sidebarCollapsed && "-translate-x-full lg:translate-x-0"
                )}
            />

            {/* Mobile Sidebar Overlay */}
            {isMobile && !sidebarCollapsed && (
                <div 
                    className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
                    onClick={onToggleSidebar}
                />
            )}

            {/* Main Content */}
            <main className="min-w-0 flex-1 bg-secondary_subtle pt-8 pb-12 shadow-none lg:bg-primary">
                {/* Header Section */}
                <div className={cx(
                    "mx-auto mb-8 flex flex-col gap-5 px-4 lg:px-8",
                    getContainerClass()
                )}>
                    <DashboardHeader
                        title={title}
                        subtitle={subtitle}
                        breadcrumbs={breadcrumbs}
                        actions={headerActions}
                        showBackButton={showBackButton}
                        onBackClick={onBackClick}
                        isMobile={isMobile}
                    />
                </div>

                {/* Content Section */}
                <div className={cx(
                    "mx-auto flex flex-col px-4 lg:gap-8 lg:px-8",
                    getContainerClass(),
                    contentClassName
                )}>
                    {children}
                </div>
            </main>
        </div>
    );
};

// Hook pour gérer l'état du layout
export const useDashboardLayout = () => {
    const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);
    const [isMobile, setIsMobile] = React.useState(false);

    React.useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 1024);
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);

        return () => {
            window.removeEventListener('resize', checkMobile);
        };
    }, []);

    const toggleSidebar = () => {
        setSidebarCollapsed(prev => !prev);
    };

    return {
        sidebarCollapsed,
        setSidebarCollapsed,
        isMobile,
        toggleSidebar,
    };
};