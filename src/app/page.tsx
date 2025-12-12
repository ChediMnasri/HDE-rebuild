"use client";

import { Container } from "@/components/ui/container";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  const { t } = useLanguage();

  return (
    // MASTER CONTAINER: Blue Gray / Gunmetal Gray Theme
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

      {/* ---------------- HERO SECTION ---------------- */}
      <section className="relative z-10 min-h-screen flex items-center">
        {/* Gradient overlay for hero */}
        <div className="absolute inset-0 z-0"
          style={{
            background: 'linear-gradient(180deg, rgba(115,147,179,0.9) 0%, rgba(129,133,137,0.8) 100%)'
          }}>
        </div>

        <Container className="py-24 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            {/* Main Title - Bigger and better typography */}
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-extrabold tracking-tight text-white mb-8 drop-shadow-2xl"
              style={{ textShadow: '0 4px 30px rgba(0,0,0,0.3)' }}>
              HD&ES SERVICES
            </h1>

            {/* Tagline */}
            <p className="text-xl md:text-2xl text-white/90 font-light italic mb-12">
              {t.hero.tagline}
            </p>

            {/* CTA Button - under tagline */}
            <Link
              href="/company"
              className="inline-block px-10 py-4 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white font-medium rounded-lg transition-all border border-white/30 shadow-lg mb-24"
            >
              {t.hero.cta}
            </Link>
          </motion.div>

          {/* À PROPOS Section with Welcome Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="max-w-4xl mx-auto text-center"
          >
            {/* À PROPOS headline */}
            <h2 className="text-sm font-medium text-white/60 tracking-widest uppercase mb-3">
              {t.hero.ctaLabel}
            </h2>

            {/* Welcome Text */}
            <p className="text-lg text-white/85 leading-relaxed">
              {t.hero.welcomeText}
            </p>
          </motion.div>
        </Container>
      </section>

      {/* ---------------- SERVICES SECTION ---------------- */}
      <section id="services" className="py-32 relative z-10"
        style={{
          background: 'linear-gradient(180deg, rgba(129,133,137,0.95) 0%, rgba(107,130,153,0.95) 100%)'
        }}>
        <Container>
          {/* Section Header */}
          <div className="text-center mb-20">
            <h2 className="text-sm font-medium text-white/60 tracking-widest uppercase mb-2">
              {t.servicesSection.titlePrefix}
            </h2>
            <h3 className="text-5xl font-bold text-white drop-shadow-md">
              {t.servicesSection.title}
            </h3>
          </div>

          {/* Services - 5 items matching real website layout */}
          <div className="max-w-6xl mx-auto space-y-6">
            {/* Top Row - 3 services */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Assistance technique */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0 }}
                className="group relative h-64 overflow-hidden rounded-lg shadow-xl cursor-pointer"
              >
                <Image
                  src="/images/services/assistance.png"
                  alt="Assistance technique"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-blue-900/40 group-hover:bg-blue-900/30 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center p-4">
                  <h4 className="text-xl md:text-2xl font-bold text-white text-center drop-shadow-lg">
                    Assistance technique
                  </h4>
                </div>
              </motion.div>

              {/* Encadrement professionnel */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="group relative h-64 overflow-hidden rounded-lg shadow-xl cursor-pointer"
              >
                <Image
                  src="/images/services/assistance.png"
                  alt="Encadrement professionnel"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gray-600/40 group-hover:bg-gray-600/30 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center p-4">
                  <h4 className="text-xl md:text-2xl font-bold text-white text-center drop-shadow-lg">
                    Encadrement professionnel
                  </h4>
                </div>
              </motion.div>

              {/* Support */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="group relative h-64 overflow-hidden rounded-lg shadow-xl cursor-pointer"
              >
                <Image
                  src="/images/services/infogerance.png"
                  alt="Support"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-blue-800/40 group-hover:bg-blue-800/30 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center p-4">
                  <h4 className="text-xl md:text-2xl font-bold text-white text-center drop-shadow-lg">
                    Support
                  </h4>
                </div>
              </motion.div>
            </div>

            {/* Bottom Row - 2 services centered */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Développement d'applications sur mesure */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="group relative h-64 overflow-hidden rounded-lg shadow-xl cursor-pointer"
              >
                <Image
                  src="/images/services/development.png"
                  alt="Développement d'applications sur mesure"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-indigo-900/40 group-hover:bg-indigo-900/30 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center p-4">
                  <h4 className="text-xl md:text-2xl font-bold text-white text-center drop-shadow-lg">
                    Développement d&apos;applications sur mesure
                  </h4>
                </div>
              </motion.div>

              {/* Maintenance préventive & curative */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="group relative h-64 overflow-hidden rounded-lg shadow-xl cursor-pointer"
              >
                <Image
                  src="/images/services/maintenance.png"
                  alt="Maintenance préventive & curative"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-slate-800/40 group-hover:bg-slate-800/30 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center p-4">
                  <h4 className="text-xl md:text-2xl font-bold text-white text-center drop-shadow-lg">
                    Maintenance préventive & curative
                  </h4>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Discover Button */}
          <div className="text-center mt-16">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white font-medium rounded-lg transition-all border border-white/30"
            >
              {t.servicesSection.discover}
            </Link>
          </div>
        </Container>
      </section>

      {/* ---------------- PRESTATIONS CLIENTS SECTION ---------------- */}
      <section className="py-32 relative z-10"
        style={{
          background: 'linear-gradient(180deg, rgba(107,130,153,0.95) 0%, rgba(115,147,179,0.95) 100%)'
        }}>
        <Container>
          {/* Section Header */}
          <div className="text-center mb-20">
            <h2 className="text-sm font-medium text-white/60 tracking-widest uppercase mb-2">
              {t.prestations.titlePrefix}
            </h2>
            <h3 className="text-5xl font-bold text-white drop-shadow-md">
              {t.prestations.title}
            </h3>
          </div>

          {/* Client Logos Grid */}
          <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16">
            {[
              { name: "ANSM", logo: "/logos/ansm.png" },
              { name: "Axway", logo: "/logos/Axway.png" },
              { name: "EDF", logo: "/logos/EDF.png" },
              { name: "IB Cegos", logo: "/logos/Ibcegos.png" },
              { name: "Inetum", logo: "/logos/INETUM_LOGO.png" },
              { name: "Ma Compta Data", logo: "/logos/macomptadata.png" },
              { name: "Vinci", logo: "/logos/Vinci .png" },
            ].map((client) => (
              <div
                key={client.name}
                className="group cursor-pointer"
              >
                <img
                  src={client.logo}
                  alt={client.name}
                  className="h-12 md:h-16 w-auto object-contain filter grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-115 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </Container>
      </section>

    </div>
  );
}