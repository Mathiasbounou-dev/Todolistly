// components/dashboard/RecentTasks.tsx
"use client";

const tasks = [
    { id: 1, title: "Finaliser le rapport", status: "En cours" },
    { id: 2, title: "Réunion équipe", status: "Terminé" },
    { id: 3, title: "Mise à jour design", status: "En retard" },
];

export const RecentTasks = () => {
    return (
        <div className="rounded-lg bg-white p-4 shadow-md">
            <h3 className="mb-4 text-lg font-semibold">Tâches récentes</h3>
            <ul className="space-y-2">
                {tasks.map((task) => (
                    <li key={task.id} className="flex justify-between border-b pb-2">
                        <span>{task.title}</span>
                        <span className="text-sm text-gray-500">{task.status}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};
