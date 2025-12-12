import React from "react";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
    children: React.ReactNode;
    className?: string;
    containerClassName?: string;
    id?: string;
    variant?: "default" | "muted" | "dark";
}

export function SectionWrapper({
    children,
    className,
    containerClassName,
    id,
    variant = "default",
}: SectionWrapperProps) {
    const variantClasses = {
        default: "bg-background",
        muted: "bg-muted/50",
        dark: "bg-secondary",
    };

    return (
        <section
            id={id}
            className={cn("py-16 md:py-24", variantClasses[variant], className)}
        >
            <div className={cn("container mx-auto px-4", containerClassName)}>
                {children}
            </div>
        </section>
    );
}
