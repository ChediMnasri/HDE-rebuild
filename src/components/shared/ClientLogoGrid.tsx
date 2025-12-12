"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface ClientLogoGridProps {
    logos: Array<{ name: string; logo: string }>;
}

export function ClientLogoGrid({ logos }: ClientLogoGridProps) {
    return (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-x-8 gap-y-10 md:gap-x-12 md:gap-y-10 max-w-5xl mx-auto px-4">
            {logos.map((client, index) => (
                <motion.div
                    key={client.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    className="flex items-center justify-center group cursor-pointer h-20"
                >
                    <div className="relative w-44 h-24 grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300">
                        <Image
                            src={client.logo}
                            alt={client.name}
                            fill
                            className="object-contain"
                        />
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
