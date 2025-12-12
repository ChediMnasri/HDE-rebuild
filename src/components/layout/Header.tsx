"use client";

import Link from "next/link";
import { Globe, ChevronDown } from "lucide-react";
import { NavigationLink } from "@/components/layout/NavigationLink";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { company } from "@/data/company";
import { services } from "@/data/services";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/contexts/LanguageContext";

export function Header() {
    const [isServicesOpen, setIsServicesOpen] = useState(false);
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);
    const router = useRouter();
    const { language, setLanguage, t } = useLanguage();

    const handleMouseEnter = () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        setIsServicesOpen(true);
    };

    const handleMouseLeave = () => {
        timeoutRef.current = setTimeout(() => {
            setIsServicesOpen(false);
        }, 150);
    };

    const handleServicesClick = () => {
        router.push("/services");
        setIsServicesOpen(false);
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center hover:opacity-80 transition-opacity">
                    <Image
                        src="/hdes-logo-full.png"
                        alt={company.name}
                        width={200}
                        height={50}
                        className="h-12 w-auto object-contain"
                        priority
                    />
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
                    <NavigationLink href="/">{t.nav.home}</NavigationLink>
                    <NavigationLink href="/about">{t.nav.company}</NavigationLink>

                    {/* Services Dropdown */}
                    <div
                        className="relative"
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                    >
                        <button
                            onClick={handleServicesClick}
                            className="flex items-center gap-1 text-sm font-medium transition-colors hover:text-foreground/80 text-foreground/60 cursor-pointer"
                        >
                            {t.nav.services}
                            <ChevronDown className="h-4 w-4" />
                        </button>

                        {isServicesOpen && (
                            <div className="absolute left-0 top-full mt-2 w-[500px] rounded-md border bg-popover p-4 shadow-md z-50">
                                <div className="grid grid-cols-2 gap-3">
                                    {services.slice(0, 6).map((service) => (
                                        <Link
                                            key={service.id}
                                            href={`/services#${service.id}`}
                                            onClick={() => setIsServicesOpen(false)}
                                            className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground"
                                        >
                                            <div className="text-sm font-medium leading-none">{service.title}</div>
                                            <p className="line-clamp-2 text-xs leading-snug text-muted-foreground">
                                                {service.description}
                                            </p>
                                        </Link>
                                    ))}
                                    <Link
                                        href="/services"
                                        onClick={() => setIsServicesOpen(false)}
                                        className="col-span-2 block select-none rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground font-semibold text-primary"
                                    >
                                        {t.nav.allServices}
                                    </Link>
                                </div>
                            </div>
                        )}
                    </div>

                    <NavigationLink href="/contact">{t.nav.contact}</NavigationLink>
                </nav>

                {/* Language Switcher & Mobile Menu */}
                <div className="flex items-center gap-2">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" className="gap-2">
                                <Globe className="h-4 w-4" />
                                <span className="hidden sm:inline">{language.toUpperCase()}</span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => setLanguage("fr")}>
                                🇫🇷 Français
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setLanguage("en")}>
                                🇬🇧 English
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>

                    <MobileMenu />
                </div>
            </div>
        </header>
    );
}
