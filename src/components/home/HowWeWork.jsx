
"use client";

import { motion } from "framer-motion";
import {
    Users,
    Settings,
    FlaskConical,
    ClipboardCheck,
    Truck,
    Award,
    Play,
    ArrowUpRight,
    Film,
    Sparkles,
} from "lucide-react";
import Link from "next/link";

const CARDS = [
    {
        number: "01.",
        title: "Understand",
        description: "We discuss your application, requirements and goals.",
        image: "/how-1.webp",
        icon: Users,
        position: "left-top",
    },
    {
        number: "02.",
        title: "Select",
        description:
            "We help you choose the most suitable lubricant and grade from our brand range.",
        image: "/how-3.webp",
        icon: Settings,
        position: "left-tall",
    },
    {
        number: "Quality Assured",
        description: "Genuine products from trusted lubricant brands.",
        image: "/how-2.webp",
        icon: FlaskConical,
        position: "left-bottom",
    },
    {
        number: "03.",
        title: "Coordinate",
        description:
            "We manage product details, availability and order processing smoothly.",
        image: "/how-4.webp",
        icon: ClipboardCheck,
        position: "right-tall",
    },
    {
        number: "04.",
        title: "Deliver",
        description: "Timely and reliable delivery at your location.",
        image: "/how-5.webp",
        icon: Truck,
        position: "right-top",
    },
    {
        number: "Long-Term Support",
        description:
            "Ongoing assistance for a consistent and smooth supply experience.",
        image: "/how-6.webp",
        icon: Award,
        position: "right-bottom",
    },
];

const cardMotion = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

function ProcessCard({ item, className = "" }) {
    const Icon = item.icon;

    return (
        <motion.article
            variants={cardMotion}
            className={`group relative isolate overflow-hidden rounded-[18px] bg-[#153D43] ${className}`}
        >
            <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#102B30] via-[#102B30]/25 to-transparent" />

            {/* Icon badge */}
            <div className="absolute left-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-[14px] bg-white text-[#076B15] shadow-lg sm:h-12 sm:w-12">
                <Icon size={21} strokeWidth={2} />
            </div>

            {/* Content */}
            <div className="absolute bottom-0 left-0 z-10 w-full p-4 sm:p-5">
                <h3 className="text-[17px] font-extrabold leading-tight tracking-tight text-white sm:text-lg">
                    {item.number} {item.title}
                </h3>

                <div className="mt-1 h-[4px] w-9 rounded-full bg-[#B94813]" />

                <p className="mt-1 text-[11px] leading-[1.2] text-white/90 sm:text-xs">
                    {item.description}
                </p>
            </div>
        </motion.article>
    );
}

export default function HowWeWork() {
    return (
        <section className="relative isolate overflow-hidden bg-[#FDFCFA] py-10 sm:py-12 lg:py-15">
            {/* Background placeholder - custom background will be added later */}
            <div className="relative z-10 mx-auto max-w-[1600px] px-4 sm:px-7 lg:px-10">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mb-5 text-center md:mb-8"
                >
                    <div className="flex items-center justify-center gap-3">
                        <span className="h-px w-12 bg-[#076B15]/50" />

                        <span className="flex items-center gap-2 text-[10px] font-extrabold tracking-[2px] text-[#076B15] sm:text-xs">
                            <span className="h-2 w-2 rounded-full bg-[#076B15]" />
                            OUR WORKING PROCESS
                        </span>

                        <span className="h-px w-12 bg-[#076B15]/50" />
                    </div>

                    <h2 className="mt-2 text-4xl font-extrabold leading-[1.05] tracking-[-2px] text-[#153D43] sm:text-5xl md:text-7xl">
                        How We <span className="text-[#076B15]">Work</span>
                    </h2>

                    <p className="mx-auto mt-1 max-w-2xl text-sm text-[#52615D] sm:text-base">
                        A structured approach to deliver the right lubricant
                        solutions for your business.
                    </p>
                </motion.div>

                {/* Main asymmetric grid */}
                <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, amount: 0.06 }}
                    variants={{
                        hidden: {},
                        visible: {
                            transition: {
                                staggerChildren: 0.1,
                            },
                        },
                    }}
                    className="grid grid-cols-2 items-stretch gap-3 md:grid-cols-12 md:gap-3 lg:gap-4"
                >

                    {/* Far left: two stacked cards */}
                    <div className="order-1 flex flex-col gap-3 md:col-span-2 md:pt-0">
                        <ProcessCard
                            item={CARDS[0]}
                            className="min-h-[190px] flex-1 sm:min-h-[220px] md:min-h-0"
                        />

                        <ProcessCard
                            item={CARDS[2]}
                            className="min-h-[150px] flex-1 sm:min-h-[180px] md:min-h-0"
                        />
                    </div>

                    {/* Left tall card */}
                    <div className="order-2 md:col-span-2 md:pt-4">
                        <ProcessCard
                            item={CARDS[1]}
                            className="h-full min-h-[355px] md:min-h-[440px]"
                        />
                    </div>

                    {/* Central video */}
                    <div className="order-3 col-span-2 flex flex-col justify-end md:col-span-4 md:pt-12 lg:pt-14">
                        <motion.div
                            variants={cardMotion}
                            className="group relative aspect-[1.48/1] overflow-hidden rounded-[20px] bg-[#153D43] shadow-[0_18px_50px_rgba(21,61,67,0.12)]"
                        >
                            <video
                                autoPlay
                                muted
                                loop
                                playsInline
                                preload="metadata"
                                poster="/images/how-we-work/video-poster.webp"
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            >
                                <source
                                    src="/videos/how.mp4"
                                    type="video/mp4"
                                />
                            </video>

                            <div className="absolute inset-0 bg-gradient-to-t from-[#102B30]/90 via-transparent to-transparent" />

                            {/* Play indicator */}
                            {/* <div className="absolute left-1/2 top-[43%] flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-white/10 text-white backdrop-blur-sm transition duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-[#0E4A63] sm:h-[76px] sm:w-[76px]">
                                <Play size={26} fill="currentColor" />
                            </div> */}

                            {/* Video bottom label */}
                            <div className="absolute bottom-0 left-0 flex w-full items-center gap-3 p-4 sm:p-6">
                                <Film
                                    size={25}
                                    className="shrink-0 text-[#F1A33B]"
                                />

                                <span className="h-8 w-[3px] rounded-full bg-[#B94813]" />

                                <div>
                                    <h3 className="text-xs font-extrabold tracking-wide text-white sm:text-sm">
                                        WATCH OUR PROCESS
                                    </h3>

                                    <p className="mt-1 text-[10px] text-white/85 sm:text-xs">
                                        From requirement to delivery
                                    </p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Video CTAs */}
                        <motion.div
                            variants={cardMotion}
                            className="mt-4 grid grid-cols-2 gap-2 sm:gap-3"
                        >
                            <Link
                                href="/our-products"
                                className="group flex items-center justify-center gap-2 rounded-full bg-[#076B15] px-3 py-3.5 text-[10px] font-bold text-white! transition hover:bg-[#0E4A63] sm:text-xs"
                            >
                                Explore Products
                                <ArrowUpRight size={15} />
                            </Link>

                            <Link
                                href="/contact-us"
                                className="group flex items-center justify-center gap-2 rounded-full border border-[#076B15] bg-white px-3 py-3.5 text-[10px] font-bold text-[#076B15] transition hover:bg-[#076B15] hover:text-white! sm:text-xs"
                            >
                                Contact Our Team
                                <ArrowUpRight size={15} />
                            </Link>
                        </motion.div>
                    </div>

                    {/* Right tall card */}
                    <div className="order-4 md:col-span-2 md:pt-4">
                        <ProcessCard
                            item={CARDS[3]}
                            className="h-full min-h-[355px] md:min-h-[440px]"
                        />
                    </div>

                    {/* Far right: two stacked cards */}
                    <div className="order-5 flex flex-col gap-3 md:col-span-2 md:pt-0">
                        <ProcessCard
                            item={CARDS[4]}
                            className="min-h-[190px] flex-1 sm:min-h-[220px] md:min-h-0"
                        />

                        <ProcessCard
                            item={CARDS[5]}
                            className="min-h-[150px] flex-1 sm:min-h-[180px] md:min-h-0"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
