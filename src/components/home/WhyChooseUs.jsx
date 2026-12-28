
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";

const FEATURES = [
    {
        title: "Quality You Can Trust",
        subtitle: "QUALITY ASSURANCE",
        description:
            "We focus on dependable lubricant solutions with quality and performance at the centre of every offering.",
        image: "https://www.uslube.com/wp-content/uploads/2021/06/banner-hydraulic-oil.jpg",
    },
    {
        title: "Wide Product Range",
        subtitle: "COMPLETE SOLUTIONS",
        description:
            "Explore a diverse range of industrial and automotive lubricants for different applications.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuTqOyG3CTfafw_WcQf8ip7m-3-poBM_LfozpfVRDVs9akWJJjWWHHsS0&s=10",
    },
    {
        title: "Industry Expertise",
        subtitle: "KNOWLEDGE & EXPERIENCE",
        description:
            "Our industry-focused approach helps customers find suitable lubrication solutions for their operational needs.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQS4xAP9Wfe7XxrSoLeJYvu2RacgYNC-jYqKiOpquRCHw&s=10",
    },
    {
        title: "Reliable Supply",
        subtitle: "DEPENDABLE SERVICE",
        description:
            "We work towards dependable product availability and a smooth supply experience for our customers.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScUOuWl9ivbAfzuL4XQhQSMXMr5_UCe579Vtpz-9rVL5q9HmVI0o0EHP_9&s=10",
    },
    {
        title: "Customer First",
        subtitle: "CUSTOMER SUPPORT",
        description:
            "We value lasting business relationships through responsive communication and customer-focused service.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFYYohIzeCWuommyk0ZGvkXuj7SRLGTbI4x7wYdEEMMQ&s",
    },
];

const wrap = (index) =>
    (index + FEATURES.length) % FEATURES.length;

export default function WhyChooseUs() {
    const [active, setActive] = useState(0);
    const [paused, setPaused] = useState(false);

    const next = () => setActive((prev) => wrap(prev + 1));
    const previous = () => setActive((prev) => wrap(prev - 1));

    useEffect(() => {
        if (paused) return;

        const timer = setInterval(() => {
            setActive((prev) => wrap(prev + 1));
        }, 5000);

        return () => clearInterval(timer);
    }, [paused]);

    const visible = [-2, -1, 0, 1, 2].map((offset) => ({
        item: FEATURES[wrap(active + offset)],
        index: wrap(active + offset),
        offset,
    }));

    return (
        <section
            className="relative w-full overflow-hidden bg-[#FDFCFA] py-12 md:py-14"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
        >
            {/* Background */}
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute left-1/2 top-1/2 h-[450px] w-[850px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E9EDE3]/70 blur-[120px]" />
                <div className="absolute -left-40 top-20 h-72 w-72 rounded-full bg-[#076B15]/10 blur-[100px]" />
                <div className="absolute -right-40 bottom-0 h-72 w-72 rounded-full bg-[#B94813]/10 blur-[100px]" />
            </div>

            {/* Heading */}
            <div className="relative z-10 mb-5 px-5 text-center md:mb-10">
                <span className="inline-flex items-center gap-2 text-[10px] font-extrabold tracking-[2.5px] text-[#076B15]">
                    <span className="h-2 w-2 rounded-full bg-[#076B15]" />
                    THE GLOBAL SALES ADVANTAGE
                </span>

                <h2 className="text-4xl font-bold tracking-[-1.8px] text-[#153D43] sm:text-5xl md:text-6xl">
                    Why Choose <span className="text-[#0E4A63]">Us?</span>
                </h2>

                {/* <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#52615D]">
                    Discover the difference of working with a dependable
                    industrial and lubricant solutions partner.
                </p> */}
            </div>

            {/* Full width showcase */}
            <div className="relative w-full">
                <div className="flex h-[390px] w-full items-start justify-center gap-2 overflow-hidden px-0 sm:h-[420px] sm:gap-3 md:h-[445px] md:gap-4">
                    <AnimatePresence initial={false}>
                        {visible.map(({ item, index, offset }) => {
                            const isActive = offset === 0;
                            return (
                                <motion.article
                                    layout
                                    key={item.title}
                                    initial={false}
                                    animate={{
                                        width: isActive
                                            ? "350px"
                                            : "clamp(100px, 25vw, 250px)",
                                        y: isActive ? 0 : 100,
                                        opacity: isActive ? 1 : 0.9,
                                        scale: isActive ? 1 : 0.96,
                                    }}
                                    transition={{
                                        layout: {
                                            duration: 0.85,
                                            ease: [0.22, 1, 0.36, 1],
                                        },
                                        opacity: {
                                            duration: 0.6,
                                        },
                                        scale: {
                                            duration: 0.85,
                                            ease: [0.22, 1, 0.36, 1],
                                        },
                                        y: {
                                            duration: 0.85,
                                            ease: [0.22, 1, 0.36, 1],
                                        },
                                    }}
                                    onClick={() => setActive(index)}
                                    className="relative flex shrink-0 h-full cursor-pointer flex-col"
                                >
                                    {/* Product image */}
                                    <motion.div
                                        className="relative h-[300px] w-full overflow-hidden rounded-[22px]"
                                        animate={{
                                            borderRadius: isActive ? "20px" : "22px",
                                        }}
                                    >
                                        <motion.img
                                            src={item.image}
                                            alt={item.title}
                                            draggable="false"
                                            className="h-full w-full object-cover"
                                            animate={{
                                                filter: isActive
                                                    ? "grayscale(0%)"
                                                    : "grayscale(70%)",
                                                scale: isActive ? 1 : 1.03,
                                            }}
                                            transition={{
                                                duration: 0.8,
                                                ease: "easeInOut",
                                            }}
                                        />

                                        {isActive && (
                                            <motion.button
                                                initial={{ opacity: 0, y: 12 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.35, duration: 0.4 }}
                                                className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-[#076B15] px-5 py-1.5 text-[12px]! text-white"
                                            >
                                                EXPLORE
                                            </motion.button>
                                        )}

                                        {!isActive && (
                                            <motion.button
                                                initial={{ opacity: 0, y: 12 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.35, duration: 0.4 }}
                                                className="absolute text-nowrap bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-[#076B15] px-5 py-1.5 text-[12px]! text-white"
                                            >
                                                {item.subtitle}
                                            </motion.button>
                                        )}
                                    </motion.div>

                                    {/* Active information card */}
                                    <AnimatePresence mode="wait">
                                        {isActive && (
                                            <motion.div
                                                key={item.title}
                                                initial={{
                                                    opacity: 0,
                                                    y: 25,
                                                    scale: 0.97,
                                                }}
                                                animate={{
                                                    opacity: 1,
                                                    y: 0,
                                                    scale: 1,
                                                }}
                                                exit={{
                                                    opacity: 0,
                                                    y: 15,
                                                    scale: 0.98,
                                                }}
                                                transition={{
                                                    duration: 0.5,
                                                    delay: 0.2,
                                                    ease: [0.22, 1, 0.36, 1],
                                                }}
                                                className="relative z-20 mt-0.5 rounded-[18px] border border-[#E9E9E1] bg-white p-4 shadow-[0_12px_35px_rgba(21,61,67,0.08)]"
                                            >
                                                <span className="text-[9px] font-bold tracking-[1.5px] text-[#076B15]">
                                                    {item.subtitle}
                                                </span>

                                                <h3 className="mt-2 text-lg font-extrabold text-[#153D43]">
                                                    {item.title}
                                                </h3>

                                                <p className="mt-2 text-[11px] leading-6 text-[#778079]">
                                                    {item.description}
                                                </p>

                                                <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3">
                                                    <span className="text-[9px] font-bold tracking-wider text-[#0E4A63]">
                                                        GLOBAL SALES
                                                    </span>

                                                    <ArrowUpRight size={18} className="text-[#076B15]" />
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.article>
                            );
                        })}
                    </AnimatePresence>
                </div>
            </div>

            {/* Navigation */}
            <div className="relative z-30 mx-auto mt-7 flex max-w-[500px] items-center justify-between px-5">
                <div className="flex items-center gap-2">
                    {FEATURES.map((item, index) => (
                        <button
                            key={item.title}
                            onClick={() => setActive(index)}
                            aria-label={`Show ${item.title}`}
                            className={`h-[5px] rounded-full transition-all duration-500 ${active === index
                                ? "w-9 bg-[#076B15]"
                                : "w-3 bg-[#0E4A63]/20"
                                }`}
                        />
                    ))}
                </div>

                <div className="flex items-center gap-2">
                    <span className="mr-2 text-xs text-[#84908A]">
                        <b className="text-[#0E4A63]">
                            {String(active + 1).padStart(2, "0")}
                        </b>
                        {" / "}
                        {String(FEATURES.length).padStart(2, "0")}
                    </span>

                    <button
                        onClick={previous}
                        aria-label="Previous"
                        className="grid h-10 w-10 place-items-center rounded-full border border-[#0E4A63]/20 bg-white text-[#0E4A63] transition hover:bg-[#0E4A63] hover:text-white"
                    >
                        <ArrowLeft size={17} />
                    </button>

                    <button
                        onClick={next}
                        aria-label="Next"
                        className="grid h-10 w-10 place-items-center rounded-full bg-[#0E4A63] text-white transition hover:bg-[#076B15]"
                    >
                        <ArrowRight size={17} />
                    </button>
                </div>
            </div>
        </section>
    );
}
