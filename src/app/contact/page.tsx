"use client";

import { useState } from "react";
import { Container } from "@/components/ui/container";
import { motion } from "framer-motion";
import { company } from "@/data/company";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import Link from "next/link";

export default function ContactPage() {
    const { t } = useLanguage();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitMessage, setSubmitMessage] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitMessage("");

        // Mock submit handler - in production, this would send to an API
        setTimeout(() => {
            setSubmitMessage("Merci ! Votre message a été envoyé avec succès. Nous vous répondrons dans les plus brefs délais.");
            setFormData({ name: "", email: "", subject: "", message: "" });
            setIsSubmitting(false);
        }, 1000);
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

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
                            <span className="text-white">{t.nav.contact}</span>
                        </nav>

                        {/* Page Title - Matching Home/Entreprise Typography */}
                        <h1 className="text-6xl md:text-8xl lg:text-9xl font-extrabold tracking-tight text-white mb-6 drop-shadow-2xl"
                            style={{ textShadow: '0 4px 30px rgba(0,0,0,0.3)' }}>
                            Contactez-nous
                        </h1>

                        {/* Description */}
                        <p className="text-xl text-white/80 font-light max-w-2xl mx-auto">
                            Notre équipe est à votre disposition pour répondre à toutes vos questions
                        </p>
                    </motion.div>
                </Container>
            </section>

            {/* Main Content Section: Form + Info/Map */}
            <section className="py-20 relative z-10"
                style={{
                    background: 'linear-gradient(180deg, rgba(129,133,137,0.95) 0%, rgba(107,130,153,0.95) 100%)'
                }}>
                <Container>
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
                        {/* LEFT COLUMN: Contact Form */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-10 shadow-2xl hover:bg-white/15 transition-all duration-500"
                        >
                            <h2 className="text-3xl font-bold text-white mb-2 drop-shadow-md">Envoyez-nous un message</h2>
                            <p className="text-white/70 text-sm mb-10">Remplissez le formulaire et nous vous contacterons rapidement</p>

                            <form onSubmit={handleSubmit} className="space-y-8">
                                {/* Personal Information - 3 Column Layout */}
                                <div className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        {/* Nom */}
                                        <div className="relative group">
                                            <input
                                                id="name"
                                                name="name"
                                                type="text"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                                placeholder=" "
                                                className="peer w-full px-4 py-3 bg-white/5 border-2 border-white/20 rounded-lg text-white placeholder-transparent focus:outline-none focus:border-blue-300 focus:bg-white/10 transition-all"
                                            />
                                            <label
                                                htmlFor="name"
                                                className="absolute left-4 top-3 text-white/60 text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-white/60 peer-focus:-top-3 peer-focus:left-2 peer-focus:text-xs peer-focus:text-blue-200 peer-focus:bg-[#818589] peer-focus:px-2 peer-valid:-top-3 peer-valid:left-2 peer-valid:text-xs peer-valid:text-blue-200 peer-valid:bg-[#818589] peer-valid:px-2 pointer-events-none rounded"
                                            >
                                                Nom *
                                            </label>
                                        </div>

                                        {/* Prénom */}
                                        <div className="relative group">
                                            <input
                                                id="firstname"
                                                name="firstname"
                                                type="text"
                                                onChange={handleChange}
                                                placeholder=" "
                                                className="peer w-full px-4 py-3 bg-white/5 border-2 border-white/20 rounded-lg text-white placeholder-transparent focus:outline-none focus:border-blue-300 focus:bg-white/10 transition-all"
                                            />
                                            <label
                                                htmlFor="firstname"
                                                className="absolute left-4 top-3 text-white/60 text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-white/60 peer-focus:-top-3 peer-focus:left-2 peer-focus:text-xs peer-focus:text-blue-200 peer-focus:bg-[#818589] peer-focus:px-2 peer-valid:-top-3 peer-valid:left-2 peer-valid:text-xs peer-valid:text-blue-200 peer-valid:bg-[#818589] peer-valid:px-2 pointer-events-none rounded"
                                            >
                                                Prénom
                                            </label>
                                        </div>

                                        {/* Company */}
                                        <div className="relative group">
                                            <input
                                                id="company"
                                                name="company"
                                                type="text"
                                                onChange={handleChange}
                                                placeholder=" "
                                                className="peer w-full px-4 py-3 bg-white/5 border-2 border-white/20 rounded-lg text-white placeholder-transparent focus:outline-none focus:border-blue-300 focus:bg-white/10 transition-all"
                                            />
                                            <label
                                                htmlFor="company"
                                                className="absolute left-4 top-3 text-white/60 text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-white/60 peer-focus:-top-3 peer-focus:left-2 peer-focus:text-xs peer-focus:text-blue-200 peer-focus:bg-[#818589] peer-focus:px-2 peer-valid:-top-3 peer-valid:left-2 peer-valid:text-xs peer-valid:text-blue-200 peer-valid:bg-[#818589] peer-valid:px-2 pointer-events-none rounded"
                                            >
                                                Entreprise
                                            </label>
                                        </div>
                                    </div>
                                </div>

                                {/* Contact Details - 2 Column Layout */}
                                <div className="space-y-6">

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {/* Email */}
                                        <div className="relative group">
                                            <input
                                                id="email"
                                                name="email"
                                                type="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                placeholder=" "
                                                className="peer w-full px-4 py-3 bg-white/5 border-2 border-white/20 rounded-lg text-white placeholder-transparent focus:outline-none focus:border-blue-300 focus:bg-white/10 transition-all"
                                            />
                                            <label
                                                htmlFor="email"
                                                className="absolute left-4 top-3 text-white/60 text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-white/60 peer-focus:-top-3 peer-focus:left-2 peer-focus:text-xs peer-focus:text-blue-200 peer-focus:bg-[#818589] peer-focus:px-2 peer-valid:-top-3 peer-valid:left-2 peer-valid:text-xs peer-valid:text-blue-200 peer-valid:bg-[#818589] peer-valid:px-2 pointer-events-none rounded"
                                            >
                                                E-mail *
                                            </label>
                                        </div>

                                        {/* Phone */}
                                        <div className="relative group">
                                            <input
                                                id="phone"
                                                name="phone"
                                                type="tel"
                                                onChange={handleChange}
                                                placeholder=" "
                                                className="peer w-full px-4 py-3 bg-white/5 border-2 border-white/20 rounded-lg text-white placeholder-transparent focus:outline-none focus:border-blue-300 focus:bg-white/10 transition-all"
                                            />
                                            <label
                                                htmlFor="phone"
                                                className="absolute left-4 top-3 text-white/60 text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-white/60 peer-focus:-top-3 peer-focus:left-2 peer-focus:text-xs peer-focus:text-blue-200 peer-focus:bg-[#818589] peer-focus:px-2 peer-valid:-top-3 peer-valid:left-2 peer-valid:text-xs peer-valid:text-blue-200 peer-valid:bg-[#818589] peer-valid:px-2 pointer-events-none rounded"
                                            >
                                                Téléphone
                                            </label>
                                        </div>
                                    </div>
                                </div>

                                {/* Message Section */}
                                <div className="space-y-6">

                                    {/* Subject */}
                                    <div className="relative group">
                                        <input
                                            id="subject"
                                            name="subject"
                                            type="text"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            required
                                            placeholder=" "
                                            className="peer w-full px-4 py-3 bg-white/5 border-2 border-white/20 rounded-lg text-white placeholder-transparent focus:outline-none focus:border-blue-300 focus:bg-white/10 transition-all"
                                        />
                                        <label
                                            htmlFor="subject"
                                            className="absolute left-4 top-3 text-white/60 text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-white/60 peer-focus:-top-3 peer-focus:left-2 peer-focus:text-xs peer-focus:text-blue-200 peer-focus:bg-[#818589] peer-focus:px-2 peer-valid:-top-3 peer-valid:left-2 peer-valid:text-xs peer-valid:text-blue-200 peer-valid:bg-[#818589] peer-valid:px-2 pointer-events-none rounded"
                                        >
                                            Objet *
                                        </label>
                                    </div>

                                    {/* Message */}
                                    <div className="relative group">
                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            rows={6}
                                            placeholder=" "
                                            className="peer w-full px-4 py-3 bg-white/5 border-2 border-white/20 rounded-lg text-white placeholder-transparent focus:outline-none focus:border-blue-300 focus:bg-white/10 transition-all resize-none"
                                        />
                                        <label
                                            htmlFor="message"
                                            className="absolute left-4 top-3 text-white/60 text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-white/60 peer-focus:-top-3 peer-focus:left-2 peer-focus:text-xs peer-focus:text-blue-200 peer-focus:bg-[#818589] peer-focus:px-2 peer-valid:-top-3 peer-valid:left-2 peer-valid:text-xs peer-valid:text-blue-200 peer-valid:bg-[#818589] peer-valid:px-2 pointer-events-none rounded"
                                        >
                                            Votre message *
                                        </label>
                                    </div>
                                </div>

                                {/* Submit Button */}
                                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                                    <p className="text-white/50 text-xs">* Champs obligatoires</p>
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="group relative px-10 py-4 bg-white hover:bg-blue-50 text-[#0f2e3d] font-bold rounded-lg transition-all shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-1 hover:shadow-2xl tracking-wide uppercase text-sm overflow-hidden"
                                    >
                                        <span className="relative z-10 flex items-center gap-2">
                                            {isSubmitting ? "Envoi en cours..." : "Envoyer le message"}
                                            {!isSubmitting && (
                                                <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                            )}
                                        </span>
                                        <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-white opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                    </button>
                                </div>

                                {submitMessage && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="p-5 rounded-xl bg-green-500/20 border-2 border-green-400/40 text-green-100 text-sm backdrop-blur-sm shadow-lg"
                                    >
                                        <div className="flex items-start gap-3">
                                            <div className="w-5 h-5 rounded-full bg-green-400 flex items-center justify-center flex-shrink-0 mt-0.5">
                                                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                            <p className="leading-relaxed">{submitMessage}</p>
                                        </div>
                                    </motion.div>
                                )}
                            </form>
                        </motion.div>

                        {/* RIGHT COLUMN: Info & Map */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-8"
                        >
                            {/* Horaires Card - Premium Glassmorphism */}
                            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 shadow-2xl relative overflow-hidden group hover:bg-white/15 transition-all duration-500">
                                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                    <div className="w-24 h-24 rounded-full bg-white blur-2xl"></div>
                                </div>

                                <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                                    <span className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </span>
                                    Horaires d&apos;ouverture
                                </h3>

                                <div className="space-y-4">
                                    <div className="flex justify-between items-center border-b border-white/10 pb-3">
                                        <span className="text-white/80 font-medium">Lundi - Vendredi</span>
                                        <div className="flex flex-col items-end gap-1">
                                            <span className="text-white font-bold bg-white/20 px-3 py-1 rounded-full text-sm">9h00 - 12h00</span>
                                            <span className="text-white font-bold bg-white/20 px-3 py-1 rounded-full text-sm">13h00 - 17h00</span>
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-center border-b border-white/10 pb-3">
                                        <span className="text-white/80 font-medium">Samedi - Dimanche</span>
                                        <span className="text-red-200 font-bold bg-red-500/20 px-3 py-1 rounded-full text-sm">Fermé</span>
                                    </div>
                                </div>
                            </div>

                            {/* Map & Address Card */}
                            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-2 shadow-2xl overflow-hidden group hover:border-white/30 transition-all duration-300">
                                <div className="w-full h-[400px] rounded-xl overflow-hidden relative group-hover:border-white/30 transition-all">
                                    <iframe
                                        src="https://maps.google.com/maps?q=48.65156,2.39875&z=15&output=embed"
                                        width="100%"
                                        height="100%"
                                        style={{
                                            border: 0,
                                            filter: 'grayscale(0.2) contrast(1.1)',
                                            marginTop: '-150px',
                                            height: 'calc(100% + 150px)'
                                        }}
                                        allowFullScreen
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        title="Localisation HDE Systems"
                                        className="w-full"
                                    />
                                    {/* Map Overlay info removed as requested */}

                                </div>
                            </div>
                        </motion.div>
                    </div>
                </Container>
            </section>
        </div>
    );
}
