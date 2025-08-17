"use client";
// components/dashboard/KPICard.tsx
interface KPICardProps {
    title: string;
    value: number;
    color?: string;
}

export const KPICard = ({ title, value, color }: KPICardProps) => {
    return (
        <div className={`rounded-lg p-4 text-white shadow-md ${color}`}>
            <p className="text-sm opacity-80">{title}</p>
            <h2 className="text-2xl font-bold">{value}</h2>
        </div>
    );
};
