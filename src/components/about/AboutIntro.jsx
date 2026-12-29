
"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import { useScroll, useTransform } from "framer-motion";
import { ShieldCheck, Users, Zap } from "lucide-react";

const FEATURES = [
    {
        icon: Users,
        title: "Leadership",
        description:
            "A customer-focused approach to understanding business requirements.",
    },
    {
        icon: ShieldCheck,
        title: "Responsibility",
        description:
            "Committed to dependable products and professional business support.",
    },
    {
        icon: Zap,
        title: "Flexibility",
        description:
            "Product options for diverse industrial and automotive applications.",
    },
    {
        icon: Zap,
        title: "Flexibility",
        description:
            "Product options for diverse industrial and automotive applications.",
    },
];

export default function AboutIntro() {
    const sectionRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });

    const imageScale = useTransform(
        scrollYProgress,
        [0, 0.5, 1],
        [0.9, 1.06, 0.96]
    );

    return (
        <section
            ref={sectionRef}
            className="overflow-hidden bg-[#F7F4F0] py-10 sm:py-12 lg:py-15"
        >
            <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
                <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.5fr] lg:gap-16">
                    {/* LEFT SIDE */}
                    <motion.div
                        initial={{ opacity: 0, x: -25 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <span className="text-[10px] font-bold tracking-[2px] text-[#076B15]">
                            ABOUT GLOBAL SALES
                        </span>

                        <h2 className="mt-1 max-w-md text-4xl font-extrabold leading-[1.13] tracking-[-1.5px] text-[#173B36] sm:text-5xl">
                            The Right Lubrication Partner For Your Business.
                        </h2>

                        {/* Feature list */}
                        <div className="mt-5 space-y-4">
                            {FEATURES.map((item, index) => {
                                const Icon = item.icon;

                                return (
                                    <motion.div
                                        key={item.title}
                                        initial={{ opacity: 0, y: 15 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{
                                            duration: 0.5,
                                            delay: index * 0.12,
                                        }}
                                        className="relative flex gap-4"
                                    >
                                        <div className="relative flex shrink-0 flex-col items-center">
                                            <div className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#076B15] shadow-sm">
                                                <Icon size={17} />
                                            </div>

                                            {index !== FEATURES.length - 1 && (
                                                <div className="mt-2 h-7 w-px border-l border-dashed border-[#A8B7A3]" />
                                            )}
                                        </div>

                                        <div className="">
                                            <h3 className="text-sm font-bold text-[#243A33]">
                                                {item.title}
                                            </h3>

                                            <p className="mt-1 max-w-[260px] text-[11px] text-[#7B8079]">
                                                {item.description}
                                            </p>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.div>

                    {/* RIGHT SIDE */}
                    <motion.div
                        initial={{ opacity: 0, x: 25 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative pt-0 lg:pt-1"
                    >
                        {/* Top description */}
                        <div className="max-w-3xl flex justify-end items-end">
                            <p className="max-w-xl text-end text-sm leading-6 text-[#626E65] sm:text-base">
                                Connecting businesses with established lubricant
                                brands and product solutions. We focus on understanding
                                your requirements and helping you explore suitable
                                products for your applications.
                            </p>
                        </div>

                        {/* Image area */}
                        <div className="relative mt-12">
                            <div className="relative aspect-video overflow-hidden rounded-[14px] bg-[#DCE2D9]">
                                <video
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                    preload="metadata"
                                    poster="/images/about/about-hero-poster.webp"
                                    className="h-full w-full object-cover"
                                >
                                    <source
                                        src="/videos/how.mp4"
                                        type="video/mp4"
                                    />
                                </video>

                                <div className="absolute inset-0 bg-gradient-to-t from-[#102D28]/5 to-transparent" />
                            </div>

                            {/* Floating statistics bar */}
                            <motion.div
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.7, delay: 0.3 }}
                                className="absolute -top-12 right-4 flex w-[85%] max-w-[490px] items-center justify-between gap-3 rounded-sm bg-[#8CC66C] px-4 py-4 text-[#173B36] shadow-lg sm:-top-8 sm:px-6 sm:py-2"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-3xl font-extrabold sm:text-4xl">
                                        07+
                                    </span>
                                    <span className="max-w-[75px] text-[8px] font-bold uppercase leading-4 sm:text-[9px]">
                                        Trusted Brand Partners
                                    </span>
                                </div>

                                <div className="h-9 w-px bg-[#173B36]/30" />

                                <div className="flex items-center gap-3">
                                    <span className="text-3xl font-extrabold sm:text-4xl">
                                        100%
                                    </span>
                                    <span className="max-w-[75px] text-[8px] font-bold uppercase leading-4 sm:text-[9px]">
                                        Customer Focus
                                    </span>
                                </div>
                            </motion.div>

                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
