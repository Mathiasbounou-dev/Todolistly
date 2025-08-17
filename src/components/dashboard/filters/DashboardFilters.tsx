import { FilterFunnel01, SearchLg } from "@untitledui/icons";
import { Dot } from "@/components/foundations/dot-icon";
import { Input } from "@/components/base/input/input";
import { Select } from "@/components/base/select/select";
import { Button } from "@/components/base/buttons/button";
import { cx } from "@/utils/cx";

export interface FilterOption {
    id: string;
    label: string;
    icon?: React.ReactNode;
}

export interface DashboardFiltersProps {
    statusOptions: FilterOption[];
    categoryOptions: FilterOption[];
    customerOptions: FilterOption[];
    status: string;
    category: string;
    customer: string;
    onStatusChange: (value: string) => void;
    onCategoryChange: (value: string) => void;
    onCustomerChange: (value: string) => void;
    className?: string;
}

export const DashboardFilters = ({
    statusOptions,
    categoryOptions,
    customerOptions,
    status,
    category,
    customer,
    onStatusChange,
    onCategoryChange,
    onCustomerChange,
    className,
}: DashboardFiltersProps) => {
    return (
        <>
            {/* Desktop Filters */}
            <div className={cx("hidden gap-x-3 rounded-xl bg-secondary p-5 lg:flex", className)}>
                <Input 
                    label="Search for order" 
                    className="lg:max-w-90" 
                    size="sm" 
                    shortcut 
                    aria-label="Search" 
                    placeholder="Search" 
                    icon={SearchLg} 
                />
                <div className="flex flex-1 gap-x-3">
                    <Select
                        className="flex-1"
                        label="Status"
                        selectedKey={status}
                        onSelectionChange={(value) => onStatusChange(value as string)}
                        items={statusOptions}
                    >
                        {(item) => (
                            <Select.Item id={item.id} icon={item.icon}>
                                {item.label}
                            </Select.Item>
                        )}
                    </Select>
                    <Select
                        className="flex-1"
                        label="Category"
                        selectedKey={category}
                        onSelectionChange={(value) => onCategoryChange(value as string)}
                        items={categoryOptions}
                    >
                        {(item) => <Select.Item id={item.id}>{item.label}</Select.Item>}
                    </Select>
                    <Select
                        className="flex-1"
                        label="Customer"
                        selectedKey={customer}
                        onSelectionChange={(value) => onCustomerChange(value as string)}
                        items={customerOptions}
                    >
                        {(item) => <Select.Item id={item.id}>{item.label}</Select.Item>}
                    </Select>
                </div>
            </div>

            {/* Mobile Filters */}
            <div className="mb-6 flex flex-col gap-4 lg:hidden">
                <Input className="lg:max-w-90" size="sm" shortcut aria-label="Search" placeholder="Search" icon={SearchLg} />
                <Button iconLeading={FilterFunnel01} color="secondary" size="md">
                    Filters
                </Button>
            </div>
        </>
    );
};

// Default status options with colored dots
export const defaultStatusOptions = [
    {
        id: "all",
        label: "All",
        icon: <Dot className="size-2.5 shrink-0 text-fg-brand-secondary in-disabled:text-fg-disabled_subtle" />,
    },
    {
        id: "paid",
        label: "Paid",
        icon: <Dot className="size-2.5 shrink-0 text-fg-success-secondary in-disabled:text-fg-disabled_subtle" />,
    },
    {
        id: "refunded",
        label: "Refunded",
        icon: <Dot className="size-2.5 shrink-0 text-fg-quaternary in-disabled:text-fg-disabled_subtle" />,
    },
    {
        id: "cancelled",
        label: "Cancelled",
        icon: <Dot className="size-2.5 shrink-0 text-fg-error-primary in-disabled:text-fg-disabled_subtle" />,
    },
];