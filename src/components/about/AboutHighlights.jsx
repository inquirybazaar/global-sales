
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
    Factory,
    Award,
    PackageCheck,
    Handshake,
    ArrowUpRight,
    Sparkles,
} from "lucide-react";

const STATS = [
    {
        number: "15+",
        label: "Years of Experience",
        icon: Factory,
        theme: "light",
    },
    {
        number: "07+",
        label: "Trusted Brands",
        icon: Award,
        theme: "green",
    },
    {
        number: "500+",
        label: "Product Solutions",
        icon: PackageCheck,
        theme: "green",
    },
    {
        number: "30+",
        label: "Industry Applications",
        icon: Handshake,
        theme: "light",
    },
];

const fadeUp = {
    hidden: { opacity: 0, y: 25 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

export default function AboutHighlights() {
    return (
        <section className="relative overflow-hidden bg-[#FDFCFA] py-16 sm:py-20 lg:py-24">

            <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">

                <div className="grid items-stretch gap-4 lg:grid-cols-2 lg:gap-5">

                    {/* LEFT: IMAGE + STATISTICS */}
                    <motion.div
                        initial={{ opacity: 0, x: -35 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.8 }}
                        className="relative min-h-[430px] flex flex-1 justify-center items-center overflow-hidden rounded-[22px] bg-[#153D43] p-4 sm:min-h-[500px] sm:p-6"
                    >
                        {/* Background image */}
                        <img
                            src="/how-4.webp"
                            alt="Industrial lubricant products and operations"
                            className="absolute inset-0 h-full w-full object-cover"
                        />

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-[#102B30]/25" />

                        {/* Statistics grid */}
                        <div className="relative z-10 grid w-full min-h-[300px] grid-cols-2 overflow-hidden rounded-[18px] sm:min-h-[450px]">

                            {STATS.map((stat, index) => {
                                const Icon = stat.icon;
                                const isGreen = stat.theme === "green";

                                return (
                                    <motion.div
                                        key={stat.label}
                                        initial={{ opacity: 0, scale: 0.88 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: false }}
                                        transition={{ duration: 0.6, delay: index * 0.12, }}
                                        className={`group flex flex-col items-center justify-center px-3 py-5 text-center transition-all duration-300 hover:brightness-105 sm:px-5 ${isGreen
                                            ? "bg-[#C5D900] text-[#153D35]"
                                            : "bg-[#FDFCFA] text-[#153D35]"
                                            } ${index === 0
                                                ? "rounded-br-[48px]"
                                                : index === 1
                                                    ? "rounded-bl-[48px]"
                                                    : index === 2
                                                        ? "rounded-tr-[48px]"
                                                        : "rounded-tl-[48px]"
                                            }`}
                                    >
                                        <Icon
                                            size={25}
                                            strokeWidth={1.8}
                                            className="mb-4 transition-transform duration-300 group-hover:-translate-y-1"
                                        />

                                        <h3 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[42px]">
                                            {stat.number}
                                        </h3>

                                        <p className="mt-2 text-[9px] font-semibold tracking-wide sm:text-[11px]">
                                            {stat.label}
                                        </p>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.div>

                    {/* RIGHT: ABOUT CONTENT */}
                    <motion.div
                        initial={{ opacity: 0, x: 35 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.8 }}
                        className="flex flex-col justify-center rounded-[22px] bg-[#EEF2E9] p-6 sm:p-9 lg:p-10 xl:p-12"
                    >

                        {/* Label */}
                        <motion.div
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="mb-1 flex items-center gap-2"
                        >
                            {/* <Sparkles size={15} className="text-[#076B15]" /> */}

                            <span className="text-[10px] font-extrabold tracking-[2px] text-[#076B15]">
                                ABOUT GLOBAL SALES
                            </span>
                        </motion.div>

                        {/* Heading */}
                        <motion.h2
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="max-w-lg text-3xl font-extrabold leading-[1.15] tracking-[-1.2px] text-[#153D43] sm:text-4xl lg:text-[42px]"
                        >
                            Driving Business Forward With
                            <span className="text-[#076B15]">
                                {" "}Trusted Lubricant Solutions.
                            </span>
                        </motion.h2>

                        {/* Description */}
                        <motion.p
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="mt-4 max-w-xl text-xs leading-5 text-[#68766D] sm:text-sm sm:leading-6"
                        >
                            Global Sales focuses on connecting businesses with
                            quality industrial and automotive lubricant products.
                            Through established brand associations, product
                            knowledge and customer-focused coordination, we aim
                            to make every requirement easier to fulfil.
                        </motion.p>

                        {/* Supporting images */}
                        <motion.div
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: false }}
                            className="mt-6 grid grid-cols-[1.5fr_1fr] gap-3"
                        >
                            <div className="group h-[105px] overflow-hidden rounded-xl bg-[#DCE5D6] sm:h-[140px]">
                                <img
                                    src="/about.webp"
                                    alt="Industrial lubricant products"
                                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            </div>

                            <div className="group h-[105px] overflow-hidden rounded-xl bg-[#DCE5D6] sm:h-[140px]">
                                <img
                                    src="/about-2.webp"
                                    alt="Industrial machinery and lubrication"
                                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                            </div>
                        </motion.div>

                        {/* CTA */}
                        <motion.div
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="mt-6"
                        >
                            <Link
                                href="/our-products"
                                className="group inline-flex items-center gap-3 rounded-full bg-[#076B15] py-3 pl-6 pr-3 text-xs font-bold text-white! transition-all duration-300 hover:bg-[#0E4A63]"
                            >
                                Discover More

                                <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#076B15] transition-transform duration-300 group-hover:rotate-45">
                                    <ArrowUpRight size={17} />
                                </span>
                            </Link>
                        </motion.div>

                    </motion.div>
                </div>
            </div>
        </section>
    );
}
