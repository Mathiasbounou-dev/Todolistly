"use client";

import { MetricsChart04 } from "@/components/application/metrics/metrics";

interface MetricsProps {
    title: string;
    subtitle: string;
    className: string;
}

export const Metrics = ({ title, subtitle, className }: MetricsProps) => (
    <MetricsChart04 title={title} subtitle={subtitle} change="100%" changeTrend="positive" className={className} changeDescription="" />
);
