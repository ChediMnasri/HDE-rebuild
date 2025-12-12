import React from "react";
import { cn } from "@/lib/utils";

interface IconWrapperProps {
    children: React.ReactNode;
    className?: string;
    size?: "sm" | "md" | "lg" | "xl";
    variant?: "default" | "primary" | "muted" | "accent";
}

export function IconWrapper({
    children,
    className,
    size = "md",
    variant = "default",
}: IconWrapperProps) {
    const sizeClasses = {
        sm: "w-8 h-8 text-base",
        md: "w-12 h-12 text-xl",
        lg: "w-16 h-16 text-2xl",
        xl: "w-20 h-20 text-3xl",
    };

    const variantClasses = {
        default: "bg-background border border-border text-foreground",
        primary: "bg-primary text-primary-foreground",
        muted: "bg-muted text-muted-foreground",
        accent: "bg-accent text-accent-foreground",
    };

    return (
        <div
            className={cn(
                "flex items-center justify-center rounded-lg",
                sizeClasses[size],
                variantClasses[variant],
                className
            )}
        >
            {children}
        </div>
    );
}
