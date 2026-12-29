
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
    ShieldCheck,
    Award,
    Recycle,
    Headset,
    ArrowUpRight,
    Sparkles,
    Play,
} from "lucide-react";

const FEATURES = [
    {
        icon: ShieldCheck,
        title: "Quality Focus",
        description: "A focus on dependable lubricant products.",
    },
    {
        icon: Award,
        title: "Trusted Brands",
        description: "Working with established lubricant brands.",
    },
    {
        icon: Recycle,
        title: "Right Solutions",
        description: "Product options for diverse applications.",
    },
    {
        icon: Headset,
        title: "Customer Support",
        description: "Responsive assistance for business needs.",
    },
];

const reveal = {
    hidden: { opacity: 0, y: 25 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.65,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

export default function AboutCommitment() {
    return (
        <section className="relative isolate overflow-hidden bg-[#F3F3E9] py-10 sm:py-12 lg:py-15">

            {/* Decorative background */}
            <div className="pointer-events-none absolute -left-32 top-20 -z-10 h-80 w-80 rounded-full bg-[#C5D9A7]/30 blur-[100px]" />
            <div className="pointer-events-none absolute -right-32 bottom-10 -z-10 h-80 w-80 rounded-full bg-[#076B15]/10 blur-[100px]" />

            <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">

                {/* Heading */}
                <motion.div
                    variants={reveal}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="mx-auto mb-8 max-w-3xl text-center"
                >
                    <span className="inline-flex items-center gap-2 text-[10px] font-extrabold tracking-[2.5px] text-[#076B15]">
                        {/* <Sparkles size={14} /> */}
                        OUR COMMITMENT
                    </span>

                    <h2 className="text-3xl font-extrabold tracking-[-1.3px] text-[#153D43] sm:text-4xl md:text-5xl">
                        More Than Products.
                        <span className="block text-[#076B15]">
                            A Commitment to Quality.
                        </span>
                    </h2>
                </motion.div>

                {/* Four feature cards */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={{
                        hidden: {},
                        visible: {
                            transition: { staggerChildren: 0.1 },
                        },
                    }}
                    className="relative z-10 mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4"
                >
                    {FEATURES.map((feature, index) => {
                        const Icon = feature.icon;

                        return (
                            <motion.div
                                key={feature.title}
                                variants={reveal}
                                className={`rounded-xl border border-[#153D43]/5 p-4 sm:p-5 ${index === 0 || index === 2
                                    ? "bg-[#E4EACF]"
                                    : "bg-white"
                                    }`}
                            >
                                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#076B15] text-white">
                                    <Icon size={19} />
                                </div>

                                <h3 className="text-xs font-extrabold text-[#153D43] sm:text-sm">
                                    {feature.title}
                                </h3>

                                <p className="mt-1 text-[10px] leading-5 text-[#68766D] sm:text-xs">
                                    {feature.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </motion.div>

                {/* Large background image / video panel */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="group relative min-h-[280px] flex items-end overflow-hidden rounded-[20px] bg-[#153D43] sm:min-h-[360px] lg:min-h-[550px]"
                >
                    <img
                        src="/cta.webp"
                        alt="Industrial lubricant products and machinery"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-r from-[#092D2D]/80 via-[#092D2D]/35 to-transparent" />

                    {/* Main image content */}
                    <div className="relative z-10 flex min-h-[280px] flex-col items-start justify-end p-4 sm:min-h-[360px] sm:p-6 lg:min-h-[430px] lg:p-8">
                        <h3 className="mt-3 max-w-2xl text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
                            Supporting Industries
                            <span className="block text-[#C5E2A8]">
                                With the Right Lubrication.
                            </span>
                        </h3>

                        <Link
                            href="/our-products"
                            className="group/btn mt-6 inline-flex items-center gap-3 rounded-full bg-[#C5E2A8] py-3 pl-6 pr-3 text-xs font-extrabold text-[#153D43] transition hover:bg-white"
                        >
                            Explore Our Products

                            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#076B15] text-white transition-transform group-hover/btn:rotate-45">
                                <ArrowUpRight size={16} />
                            </span>
                        </Link>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
