import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin } from "lucide-react";
import { company } from "@/data/company";
import Image from "next/image";

export function Footer() {
    return (
        <footer className="bg-[#0a1628] text-white">
            <div className="container py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Company Info */}
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center space-x-3">
                            <Image
                                src="/hde-logo.png"
                                alt={company.name}
                                width={40}
                                height={40}
                                className="h-10 w-auto brightness-0 invert"
                            />
                            <span className="font-bold text-lg">{company.name}</span>
                        </Link>
                        <p className="text-sm text-gray-300">
                            {company.tagline}
                        </p>
                        <p className="text-sm text-gray-400">
                            Expertise en solutions IT, systèmes et infrastructure depuis plus de 20 ans.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold text-lg mb-4">Navigation</h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link
                                    href="/"
                                    className="text-gray-300 hover:text-white transition-colors"
                                >
                                    Accueil
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/services"
                                    className="text-gray-300 hover:text-white transition-colors"
                                >
                                    Nos Services
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/about"
                                    className="text-gray-300 hover:text-white transition-colors"
                                >
                                    À Propos
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/contact"
                                    className="text-gray-300 hover:text-white transition-colors"
                                >
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-semibold text-lg mb-4">Contact</h3>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start gap-2">
                                <Phone className="w-4 h-4 mt-0.5 text-blue-400 flex-shrink-0" />
                                <a
                                    href={`tel:${company.contact.phone}`}
                                    className="text-gray-300 hover:text-white transition-colors"
                                >
                                    {company.contact.phone}
                                </a>
                            </li>
                            <li className="flex items-start gap-2">
                                <Mail className="w-4 h-4 mt-0.5 text-blue-400 flex-shrink-0" />
                                <a
                                    href={`mailto:${company.contact.email}`}
                                    className="text-gray-300 hover:text-white transition-colors"
                                >
                                    {company.contact.email}
                                </a>
                            </li>
                            <li className="flex items-start gap-2">
                                <MapPin className="w-4 h-4 mt-0.5 text-blue-400 flex-shrink-0" />
                                <span className="text-gray-300">
                                    {company.contact.address}
                                </span>
                            </li>
                        </ul>
                    </div>

                    {/* Social & Legal */}
                    <div>
                        <h3 className="font-semibold text-lg mb-4">Suivez-nous</h3>
                        <div className="flex gap-4 mb-6">
                            {company.social?.linkedin && (
                                <a
                                    href={company.social.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-gray-300 hover:text-blue-400 transition-colors"
                                    aria-label="LinkedIn"
                                >
                                    <Linkedin className="w-6 h-6" />
                                </a>
                            )}
                        </div>
                        <div className="space-y-2 text-sm">
                            <p className="text-gray-400">
                                © {new Date().getFullYear()} {company.name}
                            </p>
                            <p className="text-gray-400">
                                Tous droits réservés.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gray-700">
                <div className="container py-4">
                    <p className="text-center text-sm text-gray-400">
                        Solutions IT professionnelles • Infrastructure • Cloud • Sécurité
                    </p>
                </div>
            </div>
        </footer>
    );
}
