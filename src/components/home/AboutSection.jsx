
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.16,
            delayChildren: 0.1,
        },
    },
};

const textVariants = {
    hidden: {
        opacity: 0,
        y: 35,
        filter: "blur(8px)",
    },
    visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
            duration: 0.75,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

const cardVariants = {
    hidden: {
        opacity: 0,
        y: 45,
        scale: 0.94,
    },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

const propertyCards = [
    {
        title: "Explore",
        subtitle: "Discover our",
        icon: ArrowUpRight,
        href: "/our-products",
    },
    {
        title: "Connect",
        subtitle: "Work with us",
        icon: ArrowUpRight,
        href: "/contact-us",
    },
];

const imageCards = [
    {
        title: "Our Solutions",
        image: "/about-2.webp",
        href: "/our-products",
    },
    {
        title: "Our Products",
        image: "/about.webp",
        href: "/our-products",
    },
];

export default function AboutSection() {
    return (
        <section className="relative overflow-hidden bg-[#FDFCFA] px-4 py-12 sm:px-8 lg:px-14 lg:py-15">
            <div className="mx-auto grid max-w-[1300px] grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
                {/* LEFT CONTENT */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.25 }}
                    className="flex flex-col"
                >

                    {/* LABEL */}
                    <motion.div
                        variants={textVariants}
                        className="mb-4 flex items-center gap-3"
                    >
                        <span className="h-[2px] w-8 bg-[#B94813]" />

                        <span className="text-[11px] font-semibold uppercase tracking-[2.5px] text-[#0E4A63]">
                            About Global Sales
                        </span>
                    </motion.div>

                    {/* ANIMATED HEADING */}
                    <motion.h2
                        variants={containerVariants}
                        className="max-w-[580px] text-[42px] font-semibold leading-[1] tracking-[-1px] text-[#153D4B] sm:text-[53px] lg:text-[59px]"
                    >
                        <motion.span variants={textVariants} className="block">
                            Discover Your
                        </motion.span>

                        <motion.span variants={textVariants} className="relative inline-block">
                            <span className="absolute inset-x-0 bottom-1 -z-0 h-[65%] bg-[#9DD9E9]/70" />
                            <span className="relative">Business</span>
                        </motion.span>

                        <motion.span
                            variants={textVariants}
                            className="block text-[#B94813]"
                        >
                            Opportunities.
                        </motion.span>
                    </motion.h2>

                    {/* DESCRIPTION */}
                    <motion.p
                        variants={textVariants}
                        className="mt-6 max-w-[450px] text-[14px] leading-[1.9] text-[#6C777A] sm:text-[15px]"
                    >
                        Discover quality products and dependable business
                        solutions with Global Sales. We focus on building
                        lasting partnerships through trust, quality and
                        customer satisfaction.
                    </motion.p>

                    {/* ACTION CARDS */}
                    <motion.div
                        variants={containerVariants}
                        className="mt-8 grid max-w-[490px] grid-cols-2 gap-3 sm:gap-4"
                    >
                        {propertyCards.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <motion.a
                                    key={item.title}
                                    href={item.href}
                                    variants={cardVariants}
                                    whileHover={{
                                        y: -7,
                                        scale: 1.025,
                                        transition: { duration: 0.3 },
                                    }}
                                    whileTap={{ scale: 0.97 }}
                                    className="group flex min-h-[90px] items-center justify-between rounded-2xl border border-[#E8EEEE] bg-[#F2F5F3] p-3 transition-colors duration-300 hover:border-[#087FA5]/30 hover:bg-[#EAF4F5] sm:p-4"
                                >
                                    <div>
                                        <span className="text-[10px] text-[#929B9D]">
                                            {item.subtitle}
                                        </span>

                                        <h3 className="text-[21px] font-bold text-[#153D4B]">
                                            {item.title}
                                        </h3>
                                    </div>

                                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0E4A63] text-white transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#B94813]">
                                        <Icon size={17} />
                                    </span>
                                </motion.a>
                            );
                        })}
                    </motion.div>

                    {/* BOTTOM IMAGE CARDS */}
                    <motion.div
                        variants={containerVariants}
                        className="mt-4 grid max-w-[490px] grid-cols-2 gap-3 sm:gap-4"
                    >
                        {imageCards.map((item) => (
                            <motion.a
                                key={item.title}
                                href={item.href}
                                variants={cardVariants}
                                whileHover={{ y: -6 }}
                                className="group relative h-[105px] overflow-hidden rounded-2xl sm:h-[125px]"
                            >
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    unoptimized
                                    sizes="(max-width: 640px) 50vw, 245px"
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-[#0E4A63]/65 via-transparent to-transparent" />

                                <span className="absolute bottom-3 left-3 text-[11px] font-semibold text-white">
                                    {item.title}
                                </span>

                                <motion.span
                                    whileHover={{ rotate: 45 }}
                                    className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0E4A63]"
                                >
                                    <ArrowUpRight size={14} />
                                </motion.span>
                            </motion.a>
                        ))}
                    </motion.div>

                </motion.div>

                {/* RIGHT GIF SHOWCASE CARD */}
                <motion.div
                    initial={{
                        opacity: 0,
                        x: 70,
                        scale: 0.92,
                    }}
                    whileInView={{
                        opacity: 1,
                        x: 0,
                        scale: 1,
                    }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{
                        duration: 1,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative"
                >

                    {/* BACKGROUND GLOW */}
                    <motion.div
                        animate={{
                            scale: [1, 1.12, 1],
                            opacity: [0.35, 0.6, 0.35],
                        }}
                        transition={{
                            duration: 5,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="absolute -right-8 -top-8 h-48 w-48 rounded-full bg-[#B9E5EE] blur-3xl"
                    />

                    {/* MAIN GIF CARD */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: false }}
                        whileHover={{
                            y: -5,
                            transition: { duration: 0.4 },
                        }}
                        className="group relative aspect-[0.95] overflow-hidden rounded-[28px] bg-[#D8EAF0] shadow-[0_20px_50px_rgba(14,74,99,0.10)] sm:aspect-[1.05]"
                    >

                        {/* GIF - NORMAL IMG TO PRESERVE ANIMATION */}
                        <video
                            autoPlay
                            loop
                            muted
                            playsInline
                            preload="auto"
                            src="/videos/about.mp4"
                            aria-label="Global Sales animated product showcase"
                            className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                        />

                        {/* OVERLAY */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0E4A63]/45 via-transparent to-transparent" />

                        {/* FLOATING INFORMATION CARD */}
                        <motion.div
                            initial={{ opacity: 0, x: 25, y: 15 }}
                            whileInView={{ opacity: 1, x: 0, y: 0 }}
                            viewport={{ once: false }}
                            transition={{
                                delay: 0.7,
                                duration: 0.8,
                                ease: "easeOut",
                            }}
                            animate={{
                                y: [0, -7, 0],
                            }}
                            className="absolute right-4 top-5 z-10 max-w-[185px] rounded-2xl border border-white/60 bg-white/90 p-3 shadow-xl backdrop-blur-lg sm:right-4 sm:top-5"
                        >
                            <span className="text-[9px] font-bold uppercase tracking-[1.5px] text-[#B94813]">
                                Global Sales
                            </span>

                            <h3 className="mt-1 text-[15px] font-bold leading-tight text-[#153D4B]">
                                Quality That Builds Trust
                            </h3>

                            <p className="mt-2 text-[10px] leading-relaxed text-gray-500">
                                Creating stronger business connections.
                            </p>

                            {/* <motion.div
                                whileHover={{
                                    rotate: 45,
                                    scale: 1.1,
                                }}
                                className="mt-3 flex h-7 w-7 items-center justify-center rounded-full bg-[#0E4A63] text-white"
                            >
                                <ArrowUpRight size={15} />
                            </motion.div> */}
                        </motion.div>

                        {/* BOTTOM BADGE */}
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: false }}
                            transition={{ delay: 1, duration: 0.6 }}
                            className="absolute bottom-5 left-5 z-10 rounded-full border border-white/30 bg-white/15 px-4 py-2 backdrop-blur-md"
                        >
                            <span className="text-[10px] font-semibold tracking-wider text-white">
                                GLOBAL BUSINESS SOLUTIONS
                            </span>
                        </motion.div>

                    </motion.div>

                </motion.div>
            </div>
        </section>
    );
}
