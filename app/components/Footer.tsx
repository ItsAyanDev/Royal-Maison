"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";

const collectionsLinks = [
    { label: "The Signature Oud", href: "/collections/signature-oud" },
    { label: "Saffron & Iris", href: "/collections/saffron-iris" },
    { label: "Reserve Balsams", href: "/collections/reserve-balsams" },
    { label: "The Extraits", href: "/collections/extraits" },
    { label: "Discovery Set", href: "/collections/discovery-set" },
];

const atelierLinks = [
    { label: "Our Craft", href: "/our-craft" },
    { label: "Sourcing Philosophy", href: "/sourcing" },
    { label: "French Oak Aging", href: "/oak-aging" },
    { label: "Private Registry", href: "/registry" },
    { label: "Atelier Films", href: "/films" },
];

const careLinks = [
    { label: "Private Consultations", href: "/consultations" },
    { label: "Shipping & Delivery", href: "/shipping" },
    { label: "Returns & Exchanges", href: "/returns" },
    { label: "Scent Guide", href: "/scent-guide" },
    { label: "Atelier FAQs", href: "/faq" },
];

export default function Footer() {
    return (
        <footer className="bg-[#0D0C0B] text-white border-t border-[#B89768]/30">
            <div className="max-w-[100em] mx-auto px-5 sm:px-10 lg:px-12 pt-16 pb-10">
                {/* Main Columns */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14">
                    
                    <div className="lg:col-span-4 flex flex-col gap-4">
                        <Link href="/" className="inline-flex items-center w-fit">
                            <Image  src="/main/maison-logo.png" alt="Royal Maison Logo" width={170} height={90} className="h-9 w-auto object-contain" />
                        </Link>
                        <p className="text-xs sm:text-[13px] text-white/60 leading-relaxed max-w-xs"> Artisanal extraits de parfum, crafted slowly for an unforgettable presence. </p>
                    </div>

                    <div className="lg:col-span-2">
                        <h3 className="text-[10px] uppercase tracking-[0.25em] text-[#B89768] font-medium mb-4"> Collections </h3>
                        <ul className="space-y-2.5 text-xs text-white/70">
                            {collectionsLinks.map((item) => (
                                <li key={item.label}>
                                    <Link
                                        href={item.href}
                                        className="hover:text-[#D4B483] transition-colors"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:col-span-2">
                        <h3 className="text-[10px] uppercase tracking-[0.25em] text-[#B89768] font-medium mb-4"> The Atelier </h3>
                        <ul className="space-y-2.5 text-xs text-white/70">
                            {atelierLinks.map((item) => (
                                <li key={item.label}>
                                    <Link
                                        href={item.href}
                                        className="hover:text-[#D4B483] transition-colors"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Customer Care */}
                    <div className="lg:col-span-2">
                        <h3 className="text-[10px] uppercase tracking-[0.25em] text-[#B89768] font-medium mb-4">Customer Care</h3>
                        <ul className="space-y-2.5 text-xs text-white/70">
                            {careLinks.map((item) => (
                                <li key={item.label}>
                                    <Link
                                        href={item.href}
                                        className="hover:text-[#D4B483] transition-colors"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Visit & Contact */}
                    <div className="lg:col-span-2">
                        <h3 className="text-[10px] uppercase tracking-[0.25em] text-[#B89768] font-medium mb-4">Visit & Contact</h3>
                        <div className="space-y-3 text-xs text-white/70">
                            <div className="flex items-start gap-2.5">
                                <Phone className="w-3.5 h-3.5 text-[#B89768] shrink-0 mt-0.5" />
                                <span>+92 300 0000000</span>
                            </div>
                            <div className="flex items-start gap-2.5">
                                <Mail className="w-3.5 h-3.5 text-[#B89768] shrink-0 mt-0.5" />
                                <span>concierge@royalmaison.com</span>
                            </div>
                            <div className="flex items-start gap-2.5">
                                <MapPin className="w-3.5 h-3.5 text-[#B89768] shrink-0 mt-0.5" />
                                <span>By Appointment Only — Private Atelier</span>
                            </div>
                            <div className="flex items-start gap-2.5">
                                <Clock className="w-3.5 h-3.5 text-[#B89768] shrink-0 mt-0.5" />
                                <span>Mon–Sat, 11:00 AM – 8:00 PM</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-white/50">
                    <p>© 2026 Royal Maison. All rights reserved.</p>

                    <div className="flex flex-wrap items-center gap-6">
                        <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-white transition-colors"> Terms & Conditions </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}