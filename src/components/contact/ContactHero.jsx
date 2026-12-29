
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight, Sparkles } from "lucide-react";

export default function ContactHero() {
    return (
        <section className="relative isolate flex min-h-[420px] items-center justify-center overflow-hidden bg-[#153D43] sm:min-h-[500px] lg:min-h-[560px]">

            {/* Background image */}
            <img
                src="/cta.webp"
                alt=""
                className="absolute inset-0 -z-20 h-full w-full object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 -z-10 bg-[#092B35]/70" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#092B35]/30 via-transparent to-[#092B35]/70" />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto max-w-4xl px-5 pt-16 text-center"
            >
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 backdrop-blur-md">
                    {/* <Sparkles size={14} className="text-[#C5E2A8]" /> */}
                    <span className="text-[10px] font-bold tracking-[2px] text-white">
                        LET'S CONNECT
                    </span>
                </div>

                <h1 className="text-5xl font-extrabold tracking-[-2px] text-white sm:text-6xl lg:text-7xl">
                    Get In
                    <span className="text-[#C5E2A8]"> Touch.</span>
                </h1>

                <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                    Have a question or need help finding the right lubricant
                    solution? Our team is here to assist you.
                </p>

                <nav
                    aria-label="Breadcrumb"
                    className="mt-8 flex items-center justify-center gap-2"
                >
                    <Link
                        href="/"
                        className="text-xs font-medium text-white/65! hover:text-white"
                    >
                        Home
                    </Link>

                    <ChevronRight size={14} className="text-[#C5E2A8]" />

                    <span className="text-xs font-bold text-[#C5E2A8]">
                        Contact Us
                    </span>
                </nav>
            </motion.div>
        </section>
    );
}
