import React from "react";
import { cn } from "@/lib/utils";

// Heading Components
interface HeadingProps {
    children: React.ReactNode;
    className?: string;
    as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}

export function H1({ children, className, as = "h1" }: HeadingProps) {
    const Component = as;
    return (
        <Component
            className={cn(
                "scroll-m-20 text-4xl font-bold tracking-tight lg:text-5xl",
                className
            )}
        >
            {children}
        </Component>
    );
}

export function H2({ children, className, as = "h2" }: HeadingProps) {
    const Component = as;
    return (
        <Component
            className={cn(
                "scroll-m-20 text-3xl font-semibold tracking-tight lg:text-4xl",
                className
            )}
        >
            {children}
        </Component>
    );
}

export function H3({ children, className, as = "h3" }: HeadingProps) {
    const Component = as;
    return (
        <Component
            className={cn(
                "scroll-m-20 text-2xl font-semibold tracking-tight lg:text-3xl",
                className
            )}
        >
            {children}
        </Component>
    );
}

export function H4({ children, className, as = "h4" }: HeadingProps) {
    const Component = as;
    return (
        <Component
            className={cn(
                "scroll-m-20 text-xl font-semibold tracking-tight",
                className
            )}
        >
            {children}
        </Component>
    );
}

// Paragraph and Text Components
interface TextProps {
    children: React.ReactNode;
    className?: string;
}

export function P({ children, className }: TextProps) {
    return (
        <p className={cn("leading-7 [&:not(:first-child)]:mt-6", className)}>
            {children}
        </p>
    );
}

export function Lead({ children, className }: TextProps) {
    return (
        <p className={cn("text-xl text-muted-foreground", className)}>
            {children}
        </p>
    );
}

export function Muted({ children, className }: TextProps) {
    return (
        <p className={cn("text-sm text-muted-foreground", className)}>
            {children}
        </p>
    );
}

export function Small({ children, className }: TextProps) {
    return (
        <small className={cn("text-sm font-medium leading-none", className)}>
            {children}
        </small>
    );
}

export function Large({ children, className }: TextProps) {
    return (
        <div className={cn("text-lg font-semibold", className)}>
            {children}
        </div>
    );
}
