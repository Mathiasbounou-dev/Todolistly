import { useState } from "react";
import {
    BarChartSquare02,
    Check,
    CheckDone01,
    Download04,
    HomeLine,
    LayoutAlt01,
    MessageChatCircle,
    PieChart03,
    ReverseLeft,
    Rows01,
    Settings01,
    Users01,
    X,
} from "@untitledui/icons";
import { type SortDescriptor } from "react-aria-components";

import {
    DashboardLayout,
    DashboardFilters,
    DashboardTable,
    TableRenderers,
    useFilters,
    useDashboardLayout,
    type SidebarItem,
    type SidebarFooterItem,
    type BreadcrumbItem,
    type HeaderAction,
    type FilterConfig,
    type TableColumn,
    type TableAction,
} from "../index";

import { FeaturedCardReferralLink } from "@/components/application/app-navigation/base-components/featured-cards.demo";
import { BadgeWithDot } from "@/components/base/badges/badges";
import { Dot } from "@/components/foundations/dot-icon";

// Types de données
interface Order {
    id: string;
    invoice: string;
    date: string;
    status: 'paid' | 'refunded' | 'cancelled';
    customer: {
        id: string;
        name: string;
        email: string;
        avatarUrl?: string;
        initials: string;
    };
    purchase: string;
}

export const OrdersDashboard = () => {
    // État des filtres
    const {
        filters,
        search,
        updateFilter,
        clearAllFilters,
        setSearch,
    } = useFilters({
        initialFilters: {
            status: 'paid',
            category: 'all',
            customer: 'all',
        }
    });

    // État du layout
    const { sidebarCollapsed, isMobile, toggleSidebar } = useDashboardLayout();

    // État du tri
    const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
        column: "invoice",
        direction: "ascending",
    });

    // Données exemple
    const orders: Order[] = [
        {
            id: "order-01",
            invoice: "INV-3066",
            date: "Jan 6, 2025",
            status: "paid",
            customer: {
                id: "olivia",
                name: "Olivia Rhye",
                email: "olivia@untitledui.com",
                avatarUrl: "https://www.untitledui.com/images/avatars/olivia-rhye?fm=webp&q=80",
                initials: "OR",
            },
            purchase: "Monthly",
        },
        {
            id: "order-02",
            invoice: "INV-3065",
            date: "Jan 6, 2025",
            status: "paid",
            customer: {
                id: "phoenix",
                name: "Phoenix Baker",
                email: "phoenix@untitledui.com",
                avatarUrl: "https://www.untitledui.com/images/avatars/phoenix-baker?fm=webp&q=80",
                initials: "PB",
            },
            purchase: "Monthly",
        },
        {
            id: "order-03",
            invoice: "INV-3064",
            date: "Jan 6, 2025",
            status: "paid",
            customer: { 
                id: "lana", 
                name: "Lana Steiner", 
                email: "lana@untitledui.com", 
                avatarUrl: "", 
                initials: "LS" 
            },
            purchase: "Monthly",
        },
        {
            id: "order-04",
            invoice: "INV-3063",
            date: "Jan 5, 2025",
            status: "paid",
            customer: { 
                id: "demi", 
                name: "Demi Wilkinson", 
                email: "demi@untitledui.com", 
                avatarUrl: "", 
                initials: "DW" 
            },
            purchase: "Monthly",
        },
        {
            id: "order-05",
            invoice: "INV-3062",
            date: "Jan 5, 2025",
            status: "refunded",
            customer: {
                id: "candice",
                name: "Candice Wu",
                email: "candice@untitledui.com",
                avatarUrl: "https://www.untitledui.com/images/avatars/candice-wu?fm=webp&q=80",
                initials: "CW",
            },
            purchase: "Monthly",
        },
        {
            id: "order-06",
            invoice: "INV-3061",
            date: "Jan 5, 2025",
            status: "paid",
            customer: { 
                id: "natali", 
                name: "Natali Craig", 
                email: "natali@untitledui.com", 
                avatarUrl: "", 
                initials: "NC" 
            },
            purchase: "Monthly",
        },
        {
            id: "order-07",
            invoice: "INV-3060",
            date: "Jan 4, 2025",
            status: "cancelled",
            customer: {
                id: "drew",
                name: "Drew Cano",
                email: "drew@untitledui.com",
                avatarUrl: "https://www.untitledui.com/images/avatars/drew-cano?fm=webp&q=80",
                initials: "DC",
            },
            purchase: "Monthly",
        },
    ];

    // Configuration de la sidebar
    const sidebarItems: SidebarItem[] = [
        {
            id: "home",
            label: "Home",
            href: "/",
            icon: HomeLine,
            items: [
                { id: "overview", label: "Overview", href: "/overview" },
                { id: "products", label: "Products", href: "/products" },
                { id: "orders", label: "Orders", href: "/orders", isActive: true },
                { id: "customers", label: "Customers", href: "/customers" },
            ],
        },
        {
            id: "dashboard",
            label: "Dashboard",
            href: "/dashboard",
            icon: BarChartSquare02,
            items: [
                { id: "dashboard-overview", label: "Overview", href: "/dashboard/overview" },
                { id: "notifications", label: "Notifications", href: "/dashboard/notifications", badge: 10 },
                { id: "analytics", label: "Analytics", href: "/dashboard/analytics" },
                { id: "reports", label: "Saved reports", href: "/dashboard/saved-reports" },
            ],
        },
        {
            id: "projects",
            label: "Projects",
            href: "/projects",
            icon: Rows01,
            items: [
                { id: "all-projects", label: "View all", href: "/projects/all" },
                { id: "personal", label: "Personal", href: "/projects/personal" },
                { id: "team", label: "Team", href: "/projects/team" },
                { id: "shared", label: "Shared with me", href: "/projects/shared-with-me" },
                { id: "archive", label: "Archive", href: "/projects/archive" },
            ],
        },
        {
            id: "tasks",
            label: "Tasks",
            href: "/tasks",
            icon: CheckDone01,
            badge: 8,
            items: [
                { id: "my-tasks", label: "My tasks", href: "/tasks/my-tasks" },
                { id: "assigned", label: "Assigned to me", href: "/tasks/assigned" },
                { id: "completed", label: "Completed", href: "/tasks/completed" },
                { id: "upcoming", label: "Upcoming", href: "/tasks/upcoming" },
            ],
        },
        {
            id: "reporting",
            label: "Reporting",
            href: "/reporting",
            icon: PieChart03,
            items: [
                { id: "reporting-dashboard", label: "Dashboard", href: "/reporting/dashboard" },
                { id: "revenue", label: "Revenue", href: "/reporting/revenue" },
                { id: "performance", label: "Performance", href: "/reporting/performance" },
                { id: "export", label: "Export data", href: "/reporting/export" },
            ],
        },
        {
            id: "users",
            label: "Users",
            href: "/users",
            icon: Users01,
            items: [
                { id: "all-users", label: "All users", href: "/users/all" },
                { id: "admins", label: "Admins", href: "/users/admins" },
                { id: "team-members", label: "Team members", href: "/users/team" },
                { id: "permissions", label: "Permissions", href: "/users/permissions" },
            ],
        },
    ];

    const sidebarFooterItems: SidebarFooterItem[] = [
        {
            id: "settings",
            label: "Settings",
            href: "/settings",
            icon: Settings01,
        },
        {
            id: "support",
            label: "Support",
            href: "/support",
            icon: MessageChatCircle,
            badge: (
                <BadgeWithDot color="success" type="modern" size="sm">
                    Online
                </BadgeWithDot>
            ),
        },
        {
            id: "browser",
            label: "Open in browser",
            href: "https://www.untitledui.com/",
            icon: LayoutAlt01,
        },
    ];

    // Configuration du header
    const breadcrumbs: BreadcrumbItem[] = [
        { id: "home", icon: HomeLine, href: "#" },
        { id: "dashboard", label: "Dashboard", href: "#" },
        { id: "orders", label: "Orders", href: "#", isActive: true },
    ];

    const headerActions: HeaderAction[] = [
        {
            id: "download-pdf",
            label: "Download PDF",
            icon: Download04,
            color: "secondary",
        },
        {
            id: "download-csv", 
            label: "Download CSV",
            icon: Download04,
            color: "secondary",
        },
    ];

    // Configuration des filtres
    const filterConfigs: FilterConfig[] = [
        {
            id: "status",
            label: "Status",
            type: "select",
            value: filters.status as string,
            onChange: (value) => updateFilter("status", value),
            options: [
                {
                    id: "all",
                    label: "All",
                    value: "all",
                    icon: <Dot className="size-2.5 shrink-0 text-fg-brand-secondary" />,
                },
                {
                    id: "paid",
                    label: "Paid",
                    value: "paid",
                    icon: <Dot className="size-2.5 shrink-0 text-fg-success-secondary" />,
                },
                {
                    id: "refunded",
                    label: "Refunded",
                    value: "refunded",
                    icon: <Dot className="size-2.5 shrink-0 text-fg-quaternary" />,
                },
                {
                    id: "cancelled",
                    label: "Cancelled",
                    value: "cancelled",
                    icon: <Dot className="size-2.5 shrink-0 text-fg-error-primary" />,
                },
            ],
        },
        {
            id: "category",
            label: "Category",
            type: "select",
            value: filters.category as string,
            onChange: (value) => updateFilter("category", value),
            options: [
                { id: "all", label: "All", value: "all" },
                { id: "books", label: "Books", value: "books" },
                { id: "tech", label: "Tech", value: "tech" },
                { id: "legal", label: "Legal", value: "legal" },
            ],
        },
        {
            id: "customer",
            label: "Customer",
            type: "select",
            value: filters.customer as string,
            onChange: (value) => updateFilter("customer", value),
            options: [
                { id: "all", label: "All", value: "all" },
                { id: "olivia", label: "Olivia Rhye", value: "olivia" },
                { id: "phoenix", label: "Phoenix Baker", value: "phoenix" },
                { id: "lana", label: "Lana Steiner", value: "lana" },
                { id: "demi", label: "Demi Wilkinson", value: "demi" },
                { id: "candice", label: "Candice Wu", value: "candice" },
                { id: "natali", label: "Natali Craig", value: "natali" },
                { id: "drew", label: "Drew Cano", value: "drew" },
            ],
        },
    ];

    // Configuration des colonnes de la table
    const columns: TableColumn<Order>[] = [
        {
            id: "invoice",
            label: "Invoice",
            key: "invoice",
            sortable: true,
            className: "text-sm font-medium whitespace-nowrap text-primary",
        },
        {
            id: "date",
            label: "Date",
            key: "date",
            className: "whitespace-nowrap",
        },
        {
            id: "status",
            label: "Status",
            key: "status",
            render: TableRenderers.badge({
                paid: { color: "success", icon: Check, type: "color" },
                refunded: { color: "gray", icon: ReverseLeft, type: "color" },
                cancelled: { color: "error", icon: X, type: "color" },
            }),
        },
        {
            id: "customer",
            label: "Customer",
            key: "customer",
            render: TableRenderers.avatar("name", "email", "avatarUrl"),
        },
        {
            id: "purchase",
            label: "Purchase",
            key: "purchase",
            className: "font-medium!",
        },
    ];

    // Actions de la table
    const tableActions: TableAction<Order>[] = [
        {
            id: "delete",
            label: "Delete",
            color: "link-gray",
            onClick: (order) => console.log("Delete", order),
        },
        {
            id: "edit",
            label: "Edit",
            color: "link-color",
            onClick: (order) => console.log("Edit", order),
        },
    ];

    return (
        <DashboardLayout
            // Sidebar
            sidebarItems={sidebarItems}
            sidebarFooterItems={sidebarFooterItems}
            featureCard={
                <FeaturedCardReferralLink
                    title="Refer a friend"
                    description="Earn 50% back for 12 months when someone uses your link."
                    onDismiss={() => {}}
                />
            }
            onSidebarItemClick={(item) => console.log("Sidebar item clicked:", item)}

            // Header
            title="Orders"
            breadcrumbs={breadcrumbs}
            headerActions={headerActions}
            
            // Layout
            isMobile={isMobile}
            sidebarCollapsed={sidebarCollapsed}
            onToggleSidebar={toggleSidebar}
        >
            {/* Filtres */}
            <DashboardFilters
                searchConfig={{
                    placeholder: "Search for order",
                    shortcut: true,
                    value: search,
                    onChange: setSearch,
                }}
                filters={filterConfigs}
                onClearAll={clearAllFilters}
                showFilterButton
            />

            {/* Table */}
            <DashboardTable
                data={orders}
                columns={columns}
                actions={tableActions}
                selectable
                sortDescriptor={sortDescriptor}
                onSortChange={setSortDescriptor}
                pagination={{
                    page: 1,
                    total: 10,
                    onPageChange: (page) => console.log("Page changed:", page),
                }}
            />
        </DashboardLayout>
    );
};