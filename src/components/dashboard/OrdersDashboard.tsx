import { useState } from "react";
import {
    ArrowLeft,
    BarChartSquare02,
    Check,
    CheckDone01,
    Download04,
    FilterFunnel01,
    HomeLine,
    LayoutAlt01,
    MessageChatCircle,
    PieChart03,
    ReverseLeft,
    Rows01,
    SearchLg,
    Settings01,
    Users01,
    X,
} from "@untitledui/icons";
import { type SortDescriptor } from "react-aria-components";
import { FeaturedCardReferralLink } from "@/components/application/app-navigation/base-components/featured-cards.demo";
import { BadgeWithDot } from "@/components/base/badges/badges";
import { DashboardFilters, type FilterOption, defaultStatusOptions } from "./filters/DashboardFilters";
import { DashboardLayout } from "./layout/DashboardLayout";
import { DashboardPagination } from "./pagination/DashboardPagination";
import { DashboardOrdersTable, type Order } from "./table/DashboardOrdersTable";

export const OrdersDashboard = () => {
    const [status, setStatus] = useState("paid");
    const [category, setCategory] = useState("all");
    const [customer, setCustomer] = useState("all");

    const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
        column: "invoice",
        direction: "ascending",
    });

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
            customer: { id: "lana", name: "Lana Steiner", email: "lana@untitledui.com", avatarUrl: "", initials: "LS" },
            purchase: "Monthly",
        },
        {
            id: "order-04",
            invoice: "INV-3063",
            date: "Jan 5, 2025",
            status: "paid",
            customer: { id: "demi", name: "Demi Wilkinson", email: "demi@untitledui.com", avatarUrl: "", initials: "DW" },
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
            customer: { id: "natali", name: "Natali Craig", email: "natali@untitledui.com", avatarUrl: "", initials: "NC" },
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

    const sidebarItems = [
        {
            id: "home",
            label: "Home",
            href: "/",
            icon: HomeLine,
            items: [
                { id: "overview", label: "Overview", href: "/overview" },
                { id: "products", label: "Products", href: "/products" },
                { id: "orders", label: "Orders", href: "/orders" },
                { id: "customers", label: "Customers", href: "/customers" },
            ],
        },
        {
            id: "dashboard",
            label: "Dashboard",
            href: "/dashboard",
            icon: BarChartSquare02,
            items: [
                { id: "overview", label: "Overview", href: "/dashboard/overview" },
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
                { id: "all", label: "View all", href: "/projects/all" },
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
                { id: "dashboard", label: "Dashboard", href: "/reporting/dashboard" },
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
                { id: "all", label: "All users", href: "/users/all" },
                { id: "admins", label: "Admins", href: "/users/admins" },
                { id: "team", label: "Team members", href: "/users/team" },
                { id: "permissions", label: "Permissions", href: "/users/permissions" },
            ],
        },
    ];

    const footerItems = [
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

    const categoryOptions: FilterOption[] = [
        { id: "all", label: "All" },
        { id: "books", label: "Books" },
        { id: "tech", label: "Tech" },
        { id: "legal", label: "Legal" },
    ];

    const customerOptions: FilterOption[] = [
        { id: "all", label: "All" },
        { id: "olivia", label: "Olivia Rhye" },
        { id: "phoenix", label: "Phoenix Baker" },
        { id: "lana", label: "Lana Steiner" },
        { id: "demi", label: "Demi Wilkinson" },
        { id: "candice", label: "Candice Wu" },
        { id: "natali", label: "Natali Craig" },
        { id: "drew", label: "Drew Cano" },
    ];

    const breadcrumbs = [
        { id: "home", href: "#", icon: HomeLine },
        { id: "dashboard", href: "#", label: "Dashboard" },
        { id: "orders", href: "#", label: "Orders" },
    ];

    const headerActions = [
        {
            id: "download-pdf",
            label: "Download PDF",
            icon: Download04,
            color: "secondary" as const,
            size: "md" as const,
        },
        {
            id: "download-csv",
            label: "Download CSV",
            icon: Download04,
            color: "secondary" as const,
            size: "md" as const,
        },
    ];

    return (
        <DashboardLayout
            sidebarItems={sidebarItems}
            sidebarFooterItems={footerItems}
            featureCard={
                <FeaturedCardReferralLink title="Refer a friend" description="Earn 50% back for 12 months when someone uses your link." onDismiss={() => {}} />
            }
            title="Orders"
            breadcrumbs={breadcrumbs}
            headerActions={headerActions}
        >
            <DashboardFilters
                statusOptions={defaultStatusOptions}
                categoryOptions={categoryOptions}
                customerOptions={customerOptions}
                status={status}
                category={category}
                customer={customer}
                onStatusChange={setStatus}
                onCategoryChange={setCategory}
                onCustomerChange={setCustomer}
            />

            <DashboardOrdersTable orders={orders} sortDescriptor={sortDescriptor} onSortChange={setSortDescriptor} />

            <DashboardPagination page={1} total={10} onPageChange={(page) => console.log("Page changed:", page)} />
        </DashboardLayout>
    );
};
