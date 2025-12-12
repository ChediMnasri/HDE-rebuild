"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import { NavigationLink } from "./NavigationLink";
import { services } from "@/data/services";

export function MobileMenu() {
    const [open, setOpen] = useState(false);

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Toggle menu</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="right">
                <SheetHeader>
                    <SheetTitle>Menu</SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col space-y-4 mt-6">
                    <NavigationLink href="/" onClick={() => setOpen(false)}>
                        Accueil
                    </NavigationLink>
                    <NavigationLink href="/about" onClick={() => setOpen(false)}>
                        L&apos;entreprise
                    </NavigationLink>
                    <div className="space-y-2">
                        <div className="font-medium text-sm text-foreground">Services</div>
                        <div className="pl-4 space-y-2">
                            {services.slice(0, 6).map((service) => (
                                <Link
                                    key={service.id}
                                    href={`/services#${service.id}`}
                                    onClick={() => setOpen(false)}
                                    className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
                                >
                                    {service.title}
                                </Link>
                            ))}
                            <Link
                                href="/services"
                                onClick={() => setOpen(false)}
                                className="block text-sm font-semibold text-primary hover:underline"
                            >
                                Tous les services →
                            </Link>
                        </div>
                    </div>
                    <NavigationLink href="/contact" onClick={() => setOpen(false)}>
                        Contact
                    </NavigationLink>
                </nav>
            </SheetContent>
        </Sheet>
    );
}
