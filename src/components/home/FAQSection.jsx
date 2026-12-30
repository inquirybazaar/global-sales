
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
    FaWhatsapp,
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaYoutube,
    FaPhoneAlt,
} from "react-icons/fa";
import {
    FaOilWell,
    FaBoxesStacked,
    FaIndustry,
    FaTruckFast,
    FaHandshake,
} from "react-icons/fa6";
import {
    Plus,
    Minus,
    ArrowUpRight,
    MessageCircle,
    Headset,
} from "lucide-react";

const FAQS = [
    {
        icon: FaOilWell,
        question: "What types of lubricants do you offer?",
        answer:
            "We offer a range of industrial and automotive lubricant categories, including industrial gear oil, turbine oil, hydraulic oil, compressor oil, cutting oil and greases.",
    },
    {
        icon: FaBoxesStacked,
        question: "Which lubricant brands are available?",
        answer:
            "Our represented brands include Balmer Lawrie, Indian Oil, HPCL, BPCL, Gulf, Castrol and Veedol. Product availability may vary by category.",
    },
    {
        icon: FaIndustry,
        question: "How can I find the right lubricant for my application?",
        answer:
            "Share your machinery details, operating conditions and lubrication requirements with our team. We can help you explore suitable product options.",
    },
    {
        icon: FaTruckFast,
        question: "Can I enquire about bulk product requirements?",
        answer:
            "Yes. Contact our team with your required product, grade and quantity so we can discuss availability and order requirements.",
    },
    {
        icon: FaHandshake,
        question: "How can I become a regular customer?",
        answer:
            "Get in touch with our team to discuss your business requirements, product needs and potential long-term supply arrangements.",
    },
];

const SOCIALS = [
    {
        name: "Facebook",
        icon: FaFacebookF,
        href: "https://www.facebook.com/",
    },
    {
        name: "Instagram",
        icon: FaInstagram,
        href: "https://www.instagram.com/",
    },
    {
        name: "LinkedIn",
        icon: FaLinkedinIn,
        href: "https://www.linkedin.com/",
    },
    {
        name: "YouTube",
        icon: FaYoutube,
        href: "https://www.youtube.com/",
    },
];

// Replace with your actual business contact details.
const PHONE_NUMBER = "917982497500";
const DISPLAY_NUMBER = "+91 79824 97500";

export default function FAQSection() {
    const [active, setActive] = useState(0);

    return (
        <section className="relative overflow-hidden bg-[#FDFCFA] py-12 lg:py-15">
            {/* Background decoration */}
            <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#076B15]/10 blur-[110px]" />
            <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-[#B94813]/10 blur-[110px]" />

            <div className="relative mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-12">
                {/* Section heading */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-8"
                >
                    <span className="flex items-center gap-2 text-[10px] font-extrabold tracking-[2.5px] text-[#076B15]">
                        <span className="h-2 w-2 rounded-full bg-[#076B15]" />
                        GOT QUESTIONS?
                    </span>

                    <h2 className="mt-2 text-4xl font-extrabold tracking-[-1.5px] text-[#153D43] sm:text-5xl md:text-6xl">
                        Frequently Asked
                        <span className="block text-[#076B15]">Questions.</span>
                    </h2>
                </motion.div>

                {/* Main layout */}
                <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12 lg:gap-10">

                    {/* FAQ accordion */}
                    <motion.div
                        initial={{ opacity: 0, x: -25 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="lg:col-span-7"
                    >
                        <div className="overflow-hidden rounded-[22px] border border-[#E8EAE3] bg-white px-4 shadow-[0_10px_35px_rgba(21,61,67,0.04)] sm:px-6">
                            {FAQS.map((faq, index) => {
                                const Icon = faq.icon;
                                const isOpen = active === index;

                                return (
                                    <div
                                        key={faq.question}
                                        className="border-b border-[#E9ECE6] last:border-0"
                                    >
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setActive(isOpen ? -1 : index)
                                            }
                                            aria-expanded={isOpen}
                                            className="flex w-full items-center gap-3 py-5 text-left sm:gap-4"
                                        >
                                            <span
                                                className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-colors duration-300 ${isOpen
                                                    ? "bg-[#076B15] text-white"
                                                    : "bg-[#EAF0E7] text-[#0E4A63]"
                                                    }`}
                                            >
                                                <Icon size={17} />
                                            </span>

                                            <span className="flex-1 text-sm font-bold leading-6 text-[#153D43] sm:text-base">
                                                {faq.question}
                                            </span>

                                            <span
                                                className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-300 ${isOpen
                                                    ? "bg-[#0E4A63] text-white"
                                                    : "bg-[#F1F3EE] text-[#0E4A63]"
                                                    }`}
                                            >
                                                {isOpen ? (
                                                    <Minus size={16} />
                                                ) : (
                                                    <Plus size={16} />
                                                )}
                                            </span>
                                        </button>

                                        <AnimatePresence initial={false}>
                                            {isOpen && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "auto", opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{
                                                        duration: 0.3,
                                                        ease: "easeInOut",
                                                    }}
                                                    className="overflow-hidden"
                                                >
                                                    <p className="pb-5 pl-[52px] pr-8 text-xs leading-7 text-[#758079] sm:pl-[56px] sm:text-sm">
                                                        {faq.answer}
                                                    </p>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                );
                            })}
                        </div>
                    </motion.div>

                    {/* Right contact card */}
                    <motion.aside
                        initial={{ opacity: 0, x: 25 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="relative isolate overflow-hidden rounded-[25px] bg-[#0E4A63] p-4 text-white shadow-[0_20px_55px_rgba(14,74,99,0.16)] sm:p-6 lg:col-span-5"
                    >
                        {/* Decorative circles */}
                        <div className="pointer-events-none absolute -right-20 -top-20 -z-10 h-64 w-64 rounded-full border border-white/10" />
                        <div className="pointer-events-none absolute -right-12 -top-12 -z-10 h-44 w-44 rounded-full border border-white/10" />
                        <div className="pointer-events-none absolute -bottom-24 -left-20 -z-10 h-64 w-64 rounded-full bg-[#076B15]/40 blur-3xl" />

                        {/* Top icon */}
                        <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white/10 text-[#C5E2A8]">
                            <Headset size={27} />
                        </div>

                        <span className="mt-5 block text-[10px] font-extrabold tracking-[2.5px] text-[#C5E2A8]">
                            WE'RE HERE TO HELP
                        </span>

                        <h3 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                            Let's Talk About
                            <span className="block text-[#C5E2A8]">
                                Your Requirements.
                            </span>
                        </h3>

                        {/* Call button */}
                        <a
                            href={`tel:+${PHONE_NUMBER}`}
                            className="mt-5 flex w-full items-center justify-center gap-3 rounded-full bg-[#C5E2A8] px-5 py-4 text-sm font-extrabold text-[#153D43] transition hover:bg-white"
                        >
                            <FaPhoneAlt size={16} />
                            Call Now
                            <ArrowUpRight size={17} />
                        </a>

                        {/* WhatsApp button */}
                        <a
                            href={`https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(
                                "Hello Global Sales, I would like to enquire about your lubricant products."
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 flex w-full items-center justify-center gap-3 rounded-full border border-white/30 bg-white/10 px-5 py-4 text-sm font-extrabold text-white transition hover:border-[#25D366] hover:bg-[#25D366]"
                        >
                            <FaWhatsapp size={20} />
                            Chat on WhatsApp
                            <ArrowUpRight size={17} />
                        </a>

                        {/* Divider */}
                        <div className="my-5 h-px bg-white/15" />

                        {/* Social links */}
                        <div>
                            <span className="text-[10px] font-bold tracking-[2px] text-white/60">
                                CONNECT WITH US
                            </span>

                            <div className="mt-2 flex flex-wrap gap-3">
                                {SOCIALS.map((social) => {
                                    const Icon = social.icon;

                                    return (
                                        <a
                                            key={social.name}
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={social.name}
                                            title={social.name}
                                            className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-white/10 text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#C5E2A8] hover:bg-[#C5E2A8] hover:text-[#153D43]"
                                        >
                                            <Icon size={17} />
                                        </a>
                                    );
                                })}
                            </div>
                        </div>
                    </motion.aside>
                </div>
            </div>
        </section>
    );
}
