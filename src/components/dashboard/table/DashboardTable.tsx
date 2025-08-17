import React from "react";
import { type SortDescriptor } from "react-aria-components";
import { Table, TableCard } from "@/components/application/table/table";
import { Avatar } from "@/components/base/avatar/avatar";
import { BadgeWithIcon, BadgeWithDot } from "@/components/base/badges/badges";
import { Button } from "@/components/base/buttons/button";
import { PaginationPageDefault } from "@/components/application/pagination/pagination";
import { cx } from "@/utils/cx";

export interface TableColumn<T = any> {
    id: string;
    label: string;
    key: keyof T;
    sortable?: boolean;
    width?: string;
    render?: (value: any, item: T, index: number) => React.ReactNode;
    className?: string;
}

export interface TableAction<T = any> {
    id: string;
    label: string;
    color?: "primary" | "secondary" | "danger" | "link-gray" | "link-color";
    size?: "sm" | "md" | "lg";
    icon?: React.ComponentType<{ className?: string }>;
    onClick?: (item: T, index: number) => void;
    show?: (item: T, index: number) => boolean;
}

export interface TableBadgeConfig {
    color: "success" | "error" | "warning" | "gray" | "brand";
    icon?: React.ComponentType<{ className?: string }>;
    type?: "color" | "modern";
}

export interface DashboardTableProps<T = any> {
    data: T[];
    columns: TableColumn<T>[];
    actions?: TableAction<T>[];
    loading?: boolean;
    selectable?: boolean;
    selectedItems?: string[];
    onSelectionChange?: (selectedKeys: string[]) => void;
    sortDescriptor?: SortDescriptor;
    onSortChange?: (descriptor: SortDescriptor) => void;
    pagination?: {
        page: number;
        total: number;
        onPageChange: (page: number) => void;
    };
    className?: string;
    emptyState?: React.ReactNode;
    keyExtractor?: (item: T, index: number) => string;
}

export const DashboardTable = <T extends Record<string, any>>({
    data,
    columns,
    actions = [],
    loading = false,
    selectable = false,
    selectedItems = [],
    onSelectionChange,
    sortDescriptor,
    onSortChange,
    pagination,
    className,
    emptyState,
    keyExtractor = (item, index) => item.id || `row-${index}`,
}: DashboardTableProps<T>) => {
    const renderCellValue = (item: T, column: TableColumn<T>, index: number) => {
        const value = item[column.key];

        if (column.render) {
            return column.render(value, item, index);
        }

        // Default renderers for common data types
        if (typeof value === 'boolean') {
            return value ? 'Oui' : 'Non';
        }

        if (value === null || value === undefined) {
            return '-';
        }

        return String(value);
    };

    const renderActions = (item: T, index: number) => {
        if (actions.length === 0) return null;

        const visibleActions = actions.filter(action => 
            !action.show || action.show(item, index)
        );

        if (visibleActions.length === 0) return null;

        return (
            <div className="flex gap-3">
                {visibleActions.map((action) => {
                    const Icon = action.icon;
                    return (
                        <Button
                            key={action.id}
                            size={action.size || "sm"}
                            color={action.color || "link-gray"}
                            iconLeading={Icon}
                            onClick={() => action.onClick?.(item, index)}
                        >
                            {action.label}
                        </Button>
                    );
                })}
            </div>
        );
    };

    const renderEmptyState = () => {
        if (emptyState) return emptyState;

        return (
            <div className="flex flex-col items-center justify-center py-12">
                <p className="text-sm text-gray-500">Aucune donnée disponible</p>
            </div>
        );
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
            </div>
        );
    }

    if (data.length === 0) {
        return renderEmptyState();
    }

    return (
        <div className={cx("flex flex-col gap-6", className)}>
            <TableCard.Root className="-mx-4 rounded-none shadow-xs lg:mx-0 lg:rounded-xl">
                <Table
                    aria-label="Data table"
                    selectionMode={selectable ? "multiple" : "none"}
                    selectedKeys={selectedItems}
                    onSelectionChange={onSelectionChange ? (keys) => {
                        const selectedKeys = Array.from(keys as Set<string>);
                        onSelectionChange(selectedKeys);
                    } : undefined}
                    sortDescriptor={sortDescriptor}
                    onSortChange={onSortChange}
                    className="bg-primary"
                >
                    <Table.Header>
                        {columns.map((column) => (
                            <Table.Head
                                key={column.id}
                                id={column.id}
                                isRowHeader={column.id === columns[0]?.id}
                                allowsSorting={column.sortable}
                                label={column.label}
                                className={cx(
                                    column.width && `w-${column.width}`,
                                    column.className
                                )}
                            />
                        ))}
                        {actions.length > 0 && (
                            <Table.Head id="actions" label="" />
                        )}
                    </Table.Header>
                    <Table.Body items={data}>
                        {(item, index) => (
                            <Table.Row key={keyExtractor(item, index)} id={keyExtractor(item, index)}>
                                {columns.map((column) => (
                                    <Table.Cell
                                        key={column.id}
                                        className={column.className}
                                    >
                                        {renderCellValue(item, column, index)}
                                    </Table.Cell>
                                ))}
                                {actions.length > 0 && (
                                    <Table.Cell>
                                        {renderActions(item, index)}
                                    </Table.Cell>
                                )}
                            </Table.Row>
                        )}
                    </Table.Body>
                </Table>
            </TableCard.Root>

            {/* Pagination */}
            {pagination && (
                <div className="mt-6 px-4 lg:px-8">
                    <PaginationPageDefault
                        rounded
                        page={pagination.page}
                        total={pagination.total}
                        onPageChange={pagination.onPageChange}
                    />
                </div>
            )}
        </div>
    );
};

// Fonctions utilitaires pour les renderers communs
export const TableRenderers = {
    badge: (config: Record<string, TableBadgeConfig>) => 
        (value: string) => {
            const badgeConfig = config[value];
            if (!badgeConfig) return value;

            return (
                <BadgeWithIcon
                    color={badgeConfig.color}
                    iconLeading={badgeConfig.icon}
                    size="sm"
                    type={badgeConfig.type || "color"}
                    className="capitalize"
                >
                    {value}
                </BadgeWithIcon>
            );
        },

    avatar: (nameKey: string = 'name', emailKey: string = 'email', avatarKey: string = 'avatarUrl') => 
        (value: any, item: any) => (
            <div className="group flex items-center gap-3 outline-hidden">
                <Avatar
                    src={item[avatarKey]}
                    alt={item[nameKey]}
                    size="sm"
                    initials={item[nameKey]?.split(' ').map((n: string) => n[0]).join('').toUpperCase()}
                />
                <div>
                    <p className="text-sm font-medium text-primary">{item[nameKey]}</p>
                    <p className="text-sm font-medium text-tertiary">{item[emailKey]}</p>
                </div>
            </div>
        ),

    date: (format?: Intl.DateTimeFormatOptions) => 
        (value: string | Date) => {
            if (!value) return '-';
            const date = new Date(value);
            return date.toLocaleDateString('fr-FR', format || {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            });
        },

    currency: (currency: string = 'EUR') => 
        (value: number) => {
            if (typeof value !== 'number') return '-';
            return new Intl.NumberFormat('fr-FR', {
                style: 'currency',
                currency
            }).format(value);
        },

    status: (config: Record<string, { color: string; icon?: React.ComponentType<any> }>) =>
        (value: string) => {
            const statusConfig = config[value.toLowerCase()];
            if (!statusConfig) return value;

            return (
                <BadgeWithDot
                    color={statusConfig.color as any}
                    type="modern"
                    size="sm"
                >
                    {value}
                </BadgeWithDot>
            );
        }
};