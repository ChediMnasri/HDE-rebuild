"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

interface NavigationLinkProps {
    href: string;
    children: React.ReactNode;
    className?: string;
    activeClassName?: string;
    exact?: boolean;
    onClick?: () => void;
}

export function NavigationLink({
    href,
    children,
    className,
    activeClassName,
    exact = false,
    onClick,
}: NavigationLinkProps) {
    const pathname = usePathname();
    const isActive = exact ? pathname === href : pathname.startsWith(href);

    return (
        <Link
            href={href}
            onClick={onClick}
            className={cn(
                "transition-colors hover:text-primary",
                isActive && (activeClassName || "text-primary font-medium"),
                className
            )}
        >
            {children}
        </Link>
    );
}
