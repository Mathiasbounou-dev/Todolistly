import { ReactNode } from "react";

export interface ContainerProps {
    children: ReactNode;
    className?: string;
}

export const Container = ({ children, className = "" }: ContainerProps) => {
    return <div className={`max-w-8xl mx-auto px-4 ${className}`}>{children}</div>;
};
