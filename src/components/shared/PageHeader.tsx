import React from "react";
import { H1, Lead } from "@/components/ui/typography";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
    title: string;
    description?: string;
    className?: string;
    breadcrumbs?: Array<{ label: string; href?: string }>;
}

export function PageHeader({
    title,
    description,
    className,
    breadcrumbs,
}: PageHeaderProps) {
    return (
        <div className={cn("space-y-4", className)}>
            {breadcrumbs && breadcrumbs.length > 0 && (
                <nav className="flex items-center gap-2 text-sm text-muted-foreground">
                    {breadcrumbs.map((crumb, index) => (
                        <React.Fragment key={index}>
                            {index > 0 && <span>/</span>}
                            {crumb.href ? (
                                <a
                                    href={crumb.href}
                                    className="hover:text-foreground transition-colors"
                                >
                                    {crumb.label}
                                </a>
                            ) : (
                                <span className="text-foreground">{crumb.label}</span>
                            )}
                        </React.Fragment>
                    ))}
                </nav>
            )}
            <div>
                <H1>{title}</H1>
                {description && <Lead className="mt-4">{description}</Lead>}
            </div>
        </div>
    );
}
