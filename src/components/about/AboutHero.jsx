
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function  AboutHero() {
    return (
        <section className="relative isolate flex min-h-[540px] w-full items-center justify-center overflow-hidden bg-[#153D43] sm:min-h-[620px] lg:min-h-[720px]">

            {/* Background video */}
            <video
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/images/about/about-hero-poster.webp"
                className="absolute inset-0 -z-20 h-full w-full object-cover"
            >
                <source
                    src="/videos/gear.mp4"
                    type="video/mp4"
                />
            </video>

            {/* Dark overlay */}
            <div className="absolute inset-0 -z-10 bg-[#092B35]/25" />

            {/* Gradient overlay */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#092B35]/15 via-transparent to-[#092B35]/25" />

            {/* Decorative glow */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#076B15]/15 blur-[120px]" />

            {/* Content */}
            <motion.div
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                    duration: 0.9,
                    ease: [0.22, 1, 0.36, 1],
                }}
                className="relative z-10 mx-auto w-full max-w-5xl px-5 pt-16 text-center sm:px-8"
            >
                {/* Label */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 backdrop-blur-md"
                >
                    <span className="h-2 w-2 rounded-full bg-[#C5E2A8] shadow-[0_0_12px_#C5E2A8]" />

                    <span className="text-[10px] font-bold tracking-[2.5px] text-white sm:text-xs">
                        GET TO KNOW US
                    </span>
                </motion.div>

                {/* Heading */}
                <motion.h1
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35, duration: 0.8 }}
                    className="text-5xl font-extrabold leading-[1.08] tracking-[-2px] text-white sm:text-6xl md:text-7xl lg:text-[88px]"
                >
                    About
                    <span className="text-[#C5E2A8]"> Global Sales</span>
                </motion.h1>

                {/* Description */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.7 }}
                    className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/80 sm:text-base"
                >
                    Discover our approach to industrial lubrication solutions,
                    trusted brands and customer-focused business relationships.
                </motion.p>

                {/* Breadcrumb */}
                <motion.nav
                    aria-label="Breadcrumb"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, duration: 0.6 }}
                    className="mt-9 flex items-center justify-center gap-2.5"
                >
                    <Link
                        href="/"
                        className="text-xs font-semibold text-white/65! transition hover:text-[#C5E2A8]"
                    >
                        Home
                    </Link>

                    <ChevronRight
                        size={14}
                        className="text-[#C5E2A8]"
                    />

                    <span className="text-xs font-bold text-[#C5E2A8]">
                        About Us
                    </span>
                </motion.nav>
            </motion.div>

            {/* Bottom decorative line */}
            <div className="absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-transparent via-[#076B15] to-transparent" />

        </section>
    );
}
