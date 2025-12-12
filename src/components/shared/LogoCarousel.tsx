"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface LogoCarouselProps {
    logos: Array<{
        name: string;
        src?: string;
    }>;
    className?: string;
}

export function LogoCarousel({ logos, className }: LogoCarouselProps) {
    return (
        <div className={cn("w-full overflow-hidden bg-muted/30 py-8 rounded-lg", className)}>
            <div className="flex animate-scroll gap-12 py-4">
                {logos.map((logo, index) => (
                    <div
                        key={`${logo.name}-${index}`}
                        className="flex-shrink-0 flex items-center justify-center w-40 h-20 transition-all duration-300 grayscale hover:grayscale-0 hover:scale-110"
                        title={logo.name}
                    >
                        {logo.src ? (
                            <img
                                src={logo.src}
                                alt={logo.name}
                                className="max-w-full max-h-full object-contain"
                            />
                        ) : (
                            <div className="text-center px-4">
                                <span className="text-lg font-semibold text-foreground/80 hover:text-primary transition-colors">
                                    {logo.name}
                                </span>
                            </div>
                        )}
                    </div>
                ))}
                {/* Duplicate for seamless loop */}
                {logos.map((logo, index) => (
                    <div
                        key={`${logo.name}-duplicate-${index}`}
                        className="flex-shrink-0 flex items-center justify-center w-40 h-20 transition-all duration-300 grayscale hover:grayscale-0 hover:scale-110"
                        title={logo.name}
                    >
                        {logo.src ? (
                            <img
                                src={logo.src}
                                alt={logo.name}
                                className="max-w-full max-h-full object-contain"
                            />
                        ) : (
                            <div className="text-center px-4">
                                <span className="text-lg font-semibold text-foreground/80 hover:text-primary transition-colors">
                                    {logo.name}
                                </span>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
