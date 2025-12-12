import React from "react";
import { cn } from "@/lib/utils";

interface TechBadgeProps {
    name: string;
    className?: string;
    variant?: "default" | "primary" | "secondary";
}

export function TechBadge({
    name,
    className,
    variant = "default",
}: TechBadgeProps) {
    const variantClasses = {
        default: "bg-muted text-muted-foreground border-border",
        primary: "bg-primary/10 text-primary border-primary/20",
        secondary: "bg-secondary text-secondary-foreground border-secondary",
    };

    return (
        <span
            className={cn(
                "inline-flex items-center rounded-md border px-3 py-1 text-xs font-medium transition-colors",
                variantClasses[variant],
                className
            )}
        >
            {name}
        </span>
    );
}
