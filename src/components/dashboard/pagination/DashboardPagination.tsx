import React from "react";
import { PaginationPageDefault } from "@/components/application/pagination/pagination";

export interface DashboardPaginationProps {
    page: number;
    total: number;
    onPageChange: (page: number) => void;
    className?: string;
    rounded?: boolean;
    showPageInfo?: boolean;
    pageSize?: number;
    totalItems?: number;
}

export const DashboardPagination: React.FC<DashboardPaginationProps> = ({
    page,
    total,
    onPageChange,
    className = "mt-6 px-4 lg:px-8",
    rounded = true,
    showPageInfo = false,
    pageSize = 10,
    totalItems,
}) => {
    const renderPageInfo = () => {
        if (!showPageInfo || !totalItems) return null;

        const startItem = (page - 1) * pageSize + 1;
        const endItem = Math.min(page * pageSize, totalItems);

        return (
            <div className="flex items-center justify-between">
                <p className="text-sm text-gray-700">
                    Showing <span className="font-medium">{startItem}</span> to{' '}
                    <span className="font-medium">{endItem}</span> of{' '}
                    <span className="font-medium">{totalItems}</span> results
                </p>
                <PaginationPageDefault
                    rounded={rounded}
                    page={page}
                    total={total}
                    onPageChange={onPageChange}
                />
            </div>
        );
    };

    if (showPageInfo) {
        return (
            <div className={className}>
                {renderPageInfo()}
            </div>
        );
    }

    return (
        <div className={className}>
            <PaginationPageDefault
                rounded={rounded}
                page={page}
                total={total}
                onPageChange={onPageChange}
            />
        </div>
    );
};