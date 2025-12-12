"use client";

import { Container } from "@/components/ui/container";
import { motion } from "framer-motion";
import { company } from "@/data/company";
import { ValueCard } from "@/components/shared/ValueCard";
import { useLanguage } from "@/contexts/LanguageContext";
import Link from "next/link";

export default function AboutPage() {
    const { t } = useLanguage();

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
                            <span className="text-white">Entreprise</span>
                        </nav>

                        {/* Page Title */}
                        <h1 className="text-6xl md:text-8xl lg:text-9xl font-extrabold tracking-tight text-white mb-6 drop-shadow-2xl"
                            style={{ textShadow: '0 4px 30px rgba(0,0,0,0.3)' }}>
                            Entreprise
                        </h1>

                        {/* Description */}
                        <p className="text-xl text-white/80 font-light max-w-2xl mx-auto">
                            {company.tagline}
                        </p>
                    </motion.div>
                </Container>
            </section>

            {/* Company Mission Section */}
            <section className="py-20 relative z-10"
                style={{
                    background: 'linear-gradient(180deg, rgba(129,133,137,0.95) 0%, rgba(107,130,153,0.95) 100%)'
                }}>
                <Container>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="max-w-3xl mx-auto space-y-6 text-center"
                    >
                        <h2 className="text-4xl font-bold text-white drop-shadow-md">Notre Mission</h2>
                        <p className="text-lg text-white/85 leading-relaxed">{company.description}</p>
                        <p className="text-white/70">
                            Depuis plus de 20 ans, nous accompagnons les entreprises dans leur transformation digitale
                            en proposant des solutions IT innovantes, fiables et adaptées à leurs besoins spécifiques.
                            Notre expertise technique combinée à notre approche personnalisée fait de nous un partenaire
                            de confiance pour optimiser votre infrastructure informatique.
                        </p>
                    </motion.div>
                </Container>
            </section>

            {/* Values Section */}
            <section className="py-20 relative z-10"
                style={{
                    background: 'linear-gradient(180deg, rgba(107,130,153,0.95) 0%, rgba(115,147,179,0.95) 100%)'
                }}>
                <Container>
                    <div className="text-center mb-16">
                        <h2 className="text-sm font-medium text-white/60 tracking-widest uppercase mb-2">NOS</h2>
                        <h3 className="text-4xl font-bold text-white drop-shadow-md">Valeurs</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {[
                            {
                                id: "integrite",
                                title: "L'intégrité",
                                text: "En tant qu'acteurs majeurs de l'industrie technologique, nous nous engageons fermement à maintenir des normes éthiques élevées, assurant ainsi la confidentialité, la transparence et la sécurité des données sans compromis."
                            },
                            {
                                id: "collaboration",
                                title: "La collaboration",
                                text: "En développant une culture axée sur la collaboration, nous renforçons non seulement nos liens internes, mais nous nous positionnons également de manière proactive pour répondre aux exigences complexes de nos clients. Cette approche nous permet de fournir des solutions technologiques novatrices et avant-gardistes."
                            },
                            {
                                id: "responsabilite",
                                title: "La responsabilité",
                                text: "Nous reconnaissons pleinement notre responsabilité en tant qu'intervenants dans le domaine technologique et nous nous engageons à appliquer notre expertise de manière responsable. Cela se traduit par une vigilance constante pour garantir la protection des données, promouvoir la durabilité et générer une valeur positive tant pour nos clients que pour la communauté dans son ensemble."
                            }
                        ].map((value, index) => (
                            <ValueCard key={value.id} value={value} index={index} />
                        ))}
                    </div>
                </Container>
            </section>

            {/* Expertise Section */}
            <section className="py-20 relative z-10"
                style={{
                    background: 'linear-gradient(180deg, rgba(115,147,179,0.95) 0%, rgba(129,133,137,0.95) 100%)'
                }}>
                <Container>
                    <div className="text-center mb-16">
                        <h2 className="text-sm font-medium text-white/60 tracking-widest uppercase mb-2">NOS</h2>
                        <h3 className="text-4xl font-bold text-white drop-shadow-md">domaines d&apos;expertises</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                        {[
                            { label: "Intégration des solutions", id: "integration" },
                            { label: "Maintenance post-garantie", id: "maintenance" },
                            { label: "Solutions de messagerie", id: "messaging" },
                            { label: "Assistance & Encadrement", id: "assistance" },
                            { label: "Infogérance informatique", id: "infogerance" },
                            { label: "Solutions de disponibilité", id: "high-availability" },
                            { label: "Développement d'applications", id: "development" },
                            { label: "Solutions d'infrastructure", id: "virtual-infra" },
                            { label: "Solutions d'impression", id: "printing" }
                        ].map((item, index) => (
                            <Link key={index} href={`/services#${item.id}`} className="block h-full">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.05 }}
                                    className="group bg-white/10 backdrop-blur-md border border-white/20 rounded-sm p-8 hover:bg-white/15 hover:border-white/30 transition-all duration-300 flex items-center justify-center min-h-[160px] shadow-lg hover:shadow-xl h-full"
                                >
                                    <h4 className="text-xl font-bold text-blue-100 text-center leading-tight group-hover:text-white transition-colors">
                                        {item.label}
                                    </h4>
                                </motion.div>
                            </Link>
                        ))}
                    </div>
                </Container>
            </section>
        </div>
    );
}
