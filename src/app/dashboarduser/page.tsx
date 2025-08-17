"use client";

import { MetricsChart04 } from "@/components/application/metrics/metrics";
import { ActiveProjects } from "./components/ActiveProjects";
import { KPICard } from "./components/KPICard";
import { Metrics } from "./components/Metrics";
import { RecentTasks } from "./components/RecentTasks";
import StatsChart from "./components/StatsChart";
import DashboarduserLayout from "./layout";

const DashboardPage = () => {
    return (
        <>
            <div className="ml-35">
                <h1 className="mb-6 text-2xl font-bold">Dashboard</h1>

                {/* Cartes KPI */}
                <div className="mb-8 grid grid-cols-1 items-baseline justify-around gap-6 md:grid-cols-4">
                    <MetricsChart04 title="200" subtitle="Tâches totales" type="modern" change="100%" changeTrend="positive" className="" changeDescription="" />
                    <MetricsChart04 title="120" subtitle="Tâches terminées" change="100%" changeTrend="positive" className="" changeDescription="" />
                    <MetricsChart04
                        title="80"
                        subtitle="Tâches non terminées"
                        type="modern"
                        change="100%"
                        changeTrend="negative"
                        className=""
                        changeDescription=""
                    />
                    <MetricsChart04 title="3" subtitle="Projets actifs" change="100%" changeTrend="positive" className="" changeDescription="" />
                </div>

                {/* Graphique statistiques */}
                <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                    <StatsChart />
                </div>

                {/* Tâches récentes et projets actifs */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <RecentTasks />
                    <ActiveProjects />
                </div>
            </div>
        </>
    );
};

export default DashboardPage;
