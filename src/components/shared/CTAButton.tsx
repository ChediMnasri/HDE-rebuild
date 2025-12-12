import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface CTAButtonProps {
    href: string;
    children: React.ReactNode;
    className?: string;
    variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
    showArrow?: boolean;
}

export function CTAButton({
    href,
    children,
    className,
    variant = "default",
    showArrow = true,
}: CTAButtonProps) {
    return (
        <Button
            asChild
            size="lg"
            variant={variant}
            className={cn("group", className)}
        >
            <Link href={href}>
                {children}
                {showArrow && (
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                )}
            </Link>
        </Button>
    );
}
