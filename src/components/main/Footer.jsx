
"use client";

import { useState } from "react";
import Link from "next/link";
import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaYoutube,
    FaWhatsapp,
} from "react-icons/fa6";
import { ArrowUpRight, Send } from "lucide-react";

const FOOTER_GROUPS = [
    {
        title: "Explore",
        links: [
            { label: "Home", href: "/" },
            { label: "About Us", href: "/about-us" },
            { label: "Our Products", href: "/our-products" },
            { label: "Our Articles", href: "/our-articles" },
            { label: "Contact Us", href: "/contact-us" },
        ],
    },
    {
        title: "Product Categories",
        links: [
            { label: "Industrial Gear Oil", href: "/categories/industrial-gear-oil" },
            { label: "Hydraulic Oil", href: "/categories/hydraulic-oil" },
            { label: "Turbine Oil", href: "/categories/turbine-oil" },
            { label: "Compressor Oil", href: "/categories/compressor-oil" },
            { label: "Industrial Greases", href: "/categories/greases" },
        ],
    },
];

const SOCIAL_LINKS = [
    {
        label: "Facebook",
        icon: FaFacebookF,
        href: "https://facebook.com/",
    },
    {
        label: "Instagram",
        icon: FaInstagram,
        href: "https://instagram.com/",
    },
    {
        label: "LinkedIn",
        icon: FaLinkedinIn,
        href: "https://linkedin.com/",
    },
    {
        label: "YouTube",
        icon: FaYoutube,
        href: "https://youtube.com/",
    },
];

export default function Footer() {
    const [email, setEmail] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        // Connect this form to your newsletter/email service.
        console.log("Newsletter email:", email);
    };

    return (
        <footer className="relative overflow-hidden bg-[#EEF3EC] pt-24 sm:pt-28">
            <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#076B15]/10 blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#B94813]/10 blur-[100px]" />
            {/* Main footer background */}
            <div className="relative bg-[#153D35] text-white">

                {/* Main footer content */}
                <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-10 px-6 pb-12 pt-10 sm:px-10 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1.65fr_1fr_1fr] lg:gap-8 lg:px-12 lg:pb-16 lg:pt-12">

                    {/* Explore */}
                    <div className="order-2 lg:order-1">
                        <h3 className="mb-5 text-xs font-bold tracking-wide text-white">
                            Explore
                        </h3>

                        <ul className="space-y-3">
                            {FOOTER_GROUPS[0].links.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-[11px] text-white/70 transition-colors hover:text-[#C5E2A8]"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Product categories */}
                    <div className="order-3 lg:order-2">
                        <h3 className="mb-5 text-xs font-bold tracking-wide text-white">
                            Products
                        </h3>

                        <ul className="space-y-3">
                            {FOOTER_GROUPS[1].links.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-[11px] text-white/70 transition-colors hover:text-[#C5E2A8]"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter card spacer on desktop */}
                    <div className="order-1 lg:order-3 lg:pt-0">
                        <div className="relative -mt-[125px] rounded-[20px] bg-[#DCE8C4] px-5 py-7 text-center text-[#153D35] shadow-[0_12px_35px_rgba(0,0,0,0.12)] sm:px-8 lg:-mt-[140px] lg:min-h-[205px] lg:px-7">
                            {/* Brand */}
                            <Link
                                href="/"
                                className="inline-flex flex-col items-center"
                            >
                                <img src="/logo.jpeg" alt="logo" className="h-20 w-auto" />
                                <span className="text-xl mt-2 font-extrabold uppercase tracking-[1px] text-[#153D43]">
                                    Global <span className="font-normal">Sales.</span>
                                </span>
                            </Link>

                            <h3 className="mt-2 text-lg font-extrabold tracking-tight sm:text-xl">
                                Stay Connected With Us
                            </h3>

                            <p className="mx-auto max-w-xs text-[10px] leading-5 text-[#52615D]">
                                Get product updates, industry insights and
                                the latest news from Global Sales.
                            </p>

                            <form
                                onSubmit={handleSubmit}
                                className="mx-auto mt-5 flex max-w-sm overflow-hidden rounded-md border border-[#153D35]/10 bg-white p-1"
                            >
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Your email address"
                                    aria-label="Email address"
                                    className="min-w-0 flex-1 bg-transparent px-3 py-2 text-[10px] text-[#153D43] outline-none placeholder:text-[#89918B]"
                                />

                                <button
                                    type="submit"
                                    className="flex shrink-0 items-center gap-1.5 bg-[#153D35] px-4 py-2 text-[10px] font-bold text-white transition hover:bg-[#076B15]"
                                >
                                    Subscribe
                                    <Send size={11} />
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Important links */}
                    <div className="order-4">
                        <h3 className="mb-5 text-xs font-bold tracking-wide text-white">
                            Important Links
                        </h3>

                        <ul className="space-y-3">
                            {[
                                { label: "Privacy Policy", href: "/privacy-policy" },
                                { label: "Terms & Conditions", href: "/terms-and-conditions" },
                                { label: "Disclaimer", href: "/disclaimer" },
                                { label: "Contact Support", href: "/contact-us" },
                            ].map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-[11px] text-white/70 transition-colors hover:text-[#C5E2A8]"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social links */}
                    <div className="order-5">
                        <h3 className="mb-5 text-xs font-bold tracking-wide text-white">
                            Connect With Us
                        </h3>

                        <div className="flex flex-wrap gap-3">
                            {SOCIAL_LINKS.map((social) => {
                                const Icon = social.icon;

                                return (
                                    <a
                                        key={social.label}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={social.label}
                                        className="grid h-8 w-8 place-items-center rounded-full border border-white/20 text-white/80 transition-all hover:-translate-y-1 hover:border-[#C5E2A8] hover:bg-[#C5E2A8] hover:text-[#153D35]"
                                    >
                                        <Icon size={13} />
                                    </a>
                                );
                            })}
                        </div>

                        <div className="mt-6 flex items-center gap-3">
                            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/20 text-[#C5E2A8]">
                                <FaWhatsapp size={19} />
                            </div>

                            <div>
                                <span className="block text-[9px] text-white/50">
                                    TALK TO OUR TEAM
                                </span>

                                <a
                                    href="https://wa.me/91XXXXXXXXXX"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-1 block text-[11px] font-bold text-white transition hover:text-[#C5E2A8]"
                                >
                                    WhatsApp Us
                                    <ArrowUpRight
                                        size={11}
                                        className="ml-1 inline"
                                    />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="mx-auto flex max-w-[1500px] flex-col justify-between gap-3 border-t border-white/15 px-6 py-5 sm:flex-row sm:items-center sm:px-10 lg:px-12">

                    <p className="text-[10px] text-white/55">
                        © {new Date().getFullYear()} Global Sales. All Rights Reserved.
                    </p>

                    <p className="text-[10px] text-white/55">
                        Built on Trust. Driven by Quality.
                    </p>
                </div>
            </div>
        </footer>
    );
}
