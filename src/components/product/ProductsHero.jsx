
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowDown, ChevronRight, Sparkles } from "lucide-react";

export default function ProductsHero() {
    return (
        <section className="relative isolate flex min-h-[540px] items-center justify-center overflow-hidden bg-[#153D43] sm:min-h-[620px] lg:min-h-[520px]">

            <img
                src="/products.webp"
                alt="Industrial lubricant products and machinery"
                className="absolute inset-0 -z-20 h-full w-full object-cover"
            />

            <div className="absolute inset-0 -z-10 bg-[#092B35]/25" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#092B35]/20 via-transparent to-[#092B35]/50" />

            <motion.div
                initial={{ opacity: 0, y: 35 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9 }}
                className="mx-auto max-w-4xl px-5 pt-16 text-center"
            >
                <h1 className="text-5xl font-extrabold leading-[1.08] tracking-[-2px] text-white sm:text-6xl lg:text-7xl">
                    Lubrication
                    <span className="block text-[#fff]">
                        For Every Industry.
                    </span>
                </h1>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <Link
                        href="#brand-selector"
                        className="inline-flex items-center gap-3 rounded-full bg-[#C5E2A8] py-3 pl-6 pr-3 text-xs font-bold text-[#153D43] transition hover:bg-white"
                    >
                        Explore Brands
                        {/* <span className="grid h-8 w-8 place-items-center rounded-full bg-[#076B15] text-white"> */}
                            <ArrowDown size={18} />
                        {/* </span> */}
                    </Link>

                    <Link
                        href="/contact-us"
                        className="rounded-full border border-white/50 px-6 py-3 text-xs font-bold text-white! transition hover:bg-white hover:text-[#153D43]!"
                    >
                        Enquire Now
                    </Link>
                </div>

                <nav
                    aria-label="Breadcrumb"
                    className="mt-9 flex items-center justify-center gap-2"
                >
                    <Link href="/" className="text-xs text-white/65! hover:text-white">
                        Home
                    </Link>
                    <ChevronRight size={14} className="text-[#C5E2A8]" />
                    <span className="text-xs font-bold text-[#C5E2A8]">
                        Our Products
                    </span>
                </nav>
            </motion.div>
        </section>
    );
}
