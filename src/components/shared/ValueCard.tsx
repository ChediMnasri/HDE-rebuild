"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

export function ValueCard({ value, index }: { value: { title: string; text: string }; index: number }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <motion.div
            layout
            onClick={() => setIsOpen(!isOpen)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, layout: { duration: 0.3 } }}
            className={`cursor-pointer overflow-hidden rounded-lg shadow-xl transition-all duration-500 border ${isOpen
                    ? "bg-white border-white scale-105 z-10"
                    : "bg-[#2c7a9c] border-[#2c7a9c] hover:brightness-110"
                }`}
        >
            <motion.div layout className="p-6 flex items-center justify-between">
                <h4 className={`text-xl font-bold ${isOpen ? "text-[#2c7a9c]" : "text-white"}`}>
                    {value.title}
                </h4>
                <div className={`${isOpen ? "text-[#2c7a9c]" : "text-white/70"}`}>
                    {isOpen ? <ChevronUp /> : <ChevronDown />}
                </div>
            </motion.div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="px-6 pb-8"
                    >
                        <p className="text-gray-800 leading-relaxed text-base font-medium">
                            {value.text}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
