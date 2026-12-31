"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function ArticlesHero() {
    return (
        <section className="relative isolate flex min-h-[420px] items-center justify-center overflow-hidden bg-[#153D43] sm:min-h-[500px] lg:min-h-[560px]">
            <img src="/product-banner.webp" alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#092B35]/50 via-[#092B35]/30 to-[#092B35]/80" />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto max-w-4xl px-5 pt-16 text-center"
            >
                <h1 className="text-5xl font-extrabold tracking-[-2px] text-white sm:text-6xl lg:text-7xl">
                    Our<span className="text-[#C5E2A8]"> Articles.</span>
                </h1>
                <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
                    Guides and updates on industrial lubricants, oils and greases.
                </p>
                <nav aria-label="Breadcrumb" className="mt-8 flex items-center justify-center gap-2">
                    <Link href="/" className="text-xs font-medium text-white/70! hover:text-white!">Home</Link>
                    <ChevronRight size={14} className="text-[#C5E2A8]" />
                    <span className="text-xs font-bold text-[#C5E2A8]">Our Articles</span>
                </nav>
            </motion.div>
        </section>
    );
}