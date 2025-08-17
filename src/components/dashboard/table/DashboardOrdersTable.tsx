import React from "react";
import { Check, ReverseLeft, X } from "@untitledui/icons";
import { type SortDescriptor } from "react-aria-components";
import { Table, TableCard } from "@/components/application/table/table";
import { Avatar } from "@/components/base/avatar/avatar";
import { BadgeWithIcon } from "@/components/base/badges/badges";
import { Button } from "@/components/base/buttons/button";

export interface Order {
    id: string;
    invoice: string;
    date: string;
    status: "paid" | "refunded" | "cancelled";
    customer: {
        id: string;
        name: string;
        email: string;
        avatarUrl?: string;
        initials: string;
    };
    purchase: string;
}

export interface DashboardOrdersTableProps {
    orders: Order[];
    sortDescriptor?: SortDescriptor;
    onSortChange?: (descriptor: SortDescriptor) => void;
    className?: string;
}

export const DashboardOrdersTable: React.FC<DashboardOrdersTableProps> = ({
    orders,
    sortDescriptor,
    onSortChange,
    className,
}) => {
    const getStatusBadge = (status: Order["status"]) => {
        const statusConfig = {
            paid: {
                color: "success" as const,
                icon: Check,
            },
            refunded: {
                color: "gray" as const,
                icon: ReverseLeft,
            },
            cancelled: {
                color: "error" as const,
                icon: X,
            },
        };

        const config = statusConfig[status];
        return (
            <BadgeWithIcon
                color={config.color}
                iconLeading={config.icon}
                size="sm"
                type="color"
                className="capitalize"
            >
                {status}
            </BadgeWithIcon>
        );
    };

    const renderCustomer = (customer: Order["customer"]) => (
        <div className="group flex items-center gap-3 outline-hidden">
            <Avatar
                src={customer.avatarUrl}
                alt={customer.name}
                size="sm"
                initials={customer.initials}
            />
            <div>
                <p className="text-sm font-medium text-primary">{customer.name}</p>
                <p className="text-sm font-medium text-tertiary">{customer.email}</p>
            </div>
        </div>
    );

    return (
        <div className={className}>
            <TableCard.Root className="-mx-4 rounded-none shadow-xs lg:mx-0 lg:rounded-xl">
                <Table
                    aria-label="Orders"
                    selectionMode="multiple"
                    sortDescriptor={sortDescriptor}
                    onSortChange={onSortChange}
                    className="bg-primary"
                >
                    <Table.Header>
                        <Table.Head
                            id="invoice"
                            isRowHeader
                            allowsSorting
                            label="Invoice"
                            className="w-full"
                        />
                        <Table.Head id="date" label="Date" />
                        <Table.Head id="status" label="Status" />
                        <Table.Head id="customer" label="Customer" />
                        <Table.Head id="purchase" label="Purchase" />
                        <Table.Head id="actions" />
                    </Table.Header>
                    <Table.Body items={orders}>
                        {(order) => (
                            <Table.Row id={order.id}>
                                <Table.Cell className="text-sm font-medium whitespace-nowrap text-primary">
                                    {order.invoice}
                                </Table.Cell>
                                <Table.Cell className="whitespace-nowrap">
                                    {order.date}
                                </Table.Cell>
                                <Table.Cell>
                                    {getStatusBadge(order.status)}
                                </Table.Cell>
                                <Table.Cell>
                                    {renderCustomer(order.customer)}
                                </Table.Cell>
                                <Table.Cell className="font-medium!">
                                    {order.purchase}
                                </Table.Cell>
                                <Table.Cell>
                                    <div className="flex gap-3">
                                        <Button size="sm" color="link-gray">
                                            Delete
                                        </Button>
                                        <Button size="sm" color="link-color">
                                            Edit
                                        </Button>
                                    </div>
                                </Table.Cell>
                            </Table.Row>
                        )}
                    </Table.Body>
                </Table>
            </TableCard.Root>
        </div>
    );
};