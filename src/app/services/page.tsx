"use client";

import { Container } from "@/components/ui/container";
import { motion } from "framer-motion";
import Image from "next/image";
import { getTranslatedServices } from "@/data/services";
import { useLanguage } from "@/contexts/LanguageContext";
import Link from "next/link";

export default function ServicesPage() {
    const { t, language } = useLanguage();
    const services = getTranslatedServices(language);

    return (
        // MASTER CONTAINER: Blue Gray / Gunmetal Gray Theme - matching home page
        <div className="relative min-h-screen text-white selection:bg-blue-400/30 selection:text-white"
            style={{
                background: 'linear-gradient(135deg, #7393B3 0%, #818589 50%, #6B8299 100%)'
            }}>

            {/* Subtle overlay pattern for depth */}
            <div className="fixed inset-0 z-0 opacity-10 pointer-events-none"
                style={{
                    backgroundImage: 'radial-gradient(rgba(255,255,255,0.3) 1px, transparent 1px)',
                    backgroundSize: '40px 40px'
                }}>
            </div>

            {/* Page Header Section */}
            <section className="relative z-10 pt-32 pb-16"
                style={{
                    background: 'linear-gradient(180deg, rgba(115,147,179,0.9) 0%, rgba(129,133,137,0.8) 100%)'
                }}>
                <Container>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center"
                    >
                        {/* Breadcrumb */}
                        <nav className="flex items-center justify-center gap-2 text-sm text-white/60 mb-6">
                            <Link href="/" className="hover:text-white transition-colors">{t.nav.home}</Link>
                            <span>/</span>
                            <span className="text-white">{t.nav.services}</span>
                        </nav>

                        {/* Page Title */}
                        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-6 drop-shadow-2xl"
                            style={{ textShadow: '0 4px 30px rgba(0,0,0,0.3)' }}>
                            {t.services.pageTitle}
                        </h1>

                        {/* Description */}
                        <p className="text-xl text-white/80 font-light max-w-2xl mx-auto">
                            {t.services.pageDescription}
                        </p>
                    </motion.div>
                </Container>
            </section>

            {/* Services Vertical Section - matching original website layout */}
            <section className="py-20 relative z-10"
                style={{
                    background: 'linear-gradient(180deg, rgba(129,133,137,0.95) 0%, rgba(107,130,153,0.95) 100%)'
                }}>
                <Container>
                    <div className="flex flex-col gap-20 max-w-7xl mx-auto">
                        {services.map((service, index) => (
                            <motion.div
                                key={service.id}
                                id={service.id}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                transition={{ duration: 0.7, delay: 0.1 }}
                                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 lg:gap-16 pt-24 scroll-mt-24`}
                            >
                                {/* Image Column */}
                                <div className="w-full lg:w-1/2">
                                    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/20 shadow-2xl group">
                                        <div className="absolute inset-0 bg-blue-500/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
                                        <Image
                                            src={service.image}
                                            alt={service.title}
                                            fill
                                            className="object-cover transform group-hover:scale-105 transition-transform duration-700"
                                            sizes="(max-width: 768px) 100vw, 50vw"
                                        />
                                    </div>
                                </div>

                                {/* Text Column */}
                                <div className="w-full lg:w-1/2 space-y-6">
                                    <div className="flex items-center gap-4 mb-2">
                                        <div className="p-3 rounded-lg bg-white/10 backdrop-blur-md border border-white/20">
                                            <service.icon className="w-6 h-6 text-white" />
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {service.tags.map(tag => (
                                                <span key={tag} className="text-xs uppercase tracking-wider px-2 py-1 rounded-full bg-white/5 border border-white/10 text-white/70">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">
                                        {service.title}
                                    </h2>

                                    <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors duration-300">
                                        <p className="text-lg text-white/90 leading-relaxed font-light">
                                            {service.description}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </Container>
            </section>
        </div>
    );
}
