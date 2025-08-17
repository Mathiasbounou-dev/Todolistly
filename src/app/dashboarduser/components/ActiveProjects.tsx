"use client";

// components/dashboard/ActiveProjects.tsx
const projects = [
    { id: 1, name: "Application mobile", progress: 70 },
    { id: 2, name: "Refonte site web", progress: 40 },
];

export const ActiveProjects = () => {
    return (
        <div className="rounded-lg bg-white p-4 shadow-md">
            <h3 className="mb-4 text-lg font-semibold">Projets actifs</h3>
            {projects.map((project) => (
                <div key={project.id} className="mb-4">
                    <p>{project.name}</p>
                    <div className="h-2 w-full rounded-full bg-gray-200">
                        <div className="h-2 rounded-full bg-blue-500" style={{ width: `${project.progress}%` }}></div>
                    </div>
                </div>
            ))}
        </div>
    );
};
