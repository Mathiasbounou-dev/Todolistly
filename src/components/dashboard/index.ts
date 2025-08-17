// Main dashboard component
export { OrdersDashboard } from "./OrdersDashboard";

// Layout components
export { DashboardLayout, useDashboardLayout } from "./layout/DashboardLayout";
export { DashboardSidebar } from "./sidebar/DashboardSidebar";
export { DashboardHeader, useBreadcrumbs } from "./header/DashboardHeader";

// Table components
export { DashboardOrdersTable } from "./table/DashboardOrdersTable";
export type { Order } from "./table/DashboardOrdersTable";

// Filter components
export { DashboardFilters, defaultStatusOptions } from "./filters/DashboardFilters";
export type { FilterOption } from "./filters/DashboardFilters";

// Pagination components
export { DashboardPagination } from "./pagination/DashboardPagination";
