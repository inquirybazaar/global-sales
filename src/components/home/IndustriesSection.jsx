
"use client";

import { useState, useEffect, useRef, useLayoutEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    Factory,
    Construction,
    Tractor,
    Truck,
    Pickaxe,
    Ship,
} from "lucide-react";

const INDUSTRIES = [
    {
        title: "Manufacturing",
        subtitle: "INDUSTRIAL EXCELLENCE",
        description:
            "Keeping industrial machinery, production lines and heavy-duty equipment performing with dependable hydraulic lubrication.",
        image:
            "https://images.unsplash.com/photo-1567789884554-0b844b597180?w=1200&q=90",
        icon: Factory,
        tag: "Industrial Machinery",
    },
    {
        title: "Construction",
        subtitle: "BUILT FOR PERFORMANCE",
        description:
            "Reliable hydraulic oil solutions for excavators, cranes, loaders and demanding construction machinery.",
        image:
            "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=90",
        icon: Construction,
        tag: "Heavy Equipment",
    },
    {
        title: "Agriculture",
        subtitle: "POWERING AGRICULTURE",
        description:
            "Supporting tractors, harvesters and agricultural machinery through demanding operating conditions.",
        image:
            "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=90",
        icon: Tractor,
        tag: "Farm Equipment",
    },
    {
        title: "Mining",
        subtitle: "STRENGTH UNDER PRESSURE",
        description:
            "Engineered lubrication solutions for mining equipment and machinery working in challenging environments.",
        image:
            "https://images.unsplash.com/photo-1516937941344-00b4e0337589?w=1200&q=90",
        icon: Pickaxe,
        tag: "Mining Equipment",
    },
    {
        title: "Transportation",
        subtitle: "KEEPING INDUSTRY MOVING",
        description:
            "Supporting material handling, commercial vehicles and hydraulic systems across transportation operations.",
        image:
            "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=1200&q=90",
        icon: Truck,
        tag: "Fleet & Logistics",
    },
    {
        title: "Marine",
        subtitle: "PERFORMANCE AT SEA",
        description:
            "Dependable hydraulic lubrication solutions for marine machinery and demanding offshore applications.",
        image:
            "https://images.unsplash.com/photo-1494412574643-35d324698f8a?w=1200&q=90",
        icon: Ship,
        tag: "Marine Operations",
    },
];

const wrap = (index) =>
    (index + INDUSTRIES.length) % INDUSTRIES.length;

export default function IndustriesSection() {
    const [active, setActive] = useState(0);
    const sectionRef = useRef(null);
    const timerRef = useRef(null);

    // GSAP entrance animation
    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(
                ".industry-eyebrow, .industry-title, .industry-description",
                {
                    y: 30,
                    opacity: 0,
                    stagger: 0.13,
                    duration: 0.9,
                    ease: "power3.out",
                }
            );

            gsap.from(".industry-carousel", {
                y: 55,
                opacity: 0,
                duration: 1,
                delay: 0.25,
                ease: "power3.out",
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    // Automatic carousel
    useEffect(() => {
        timerRef.current = setInterval(() => {
            setActive((prev) => wrap(prev + 1));
        }, 5000);

        return () => clearInterval(timerRef.current);
    }, []);

    const selectIndustry = (index) => {
        setActive(wrap(index));
    };

    const next = () => setActive((prev) => wrap(prev + 1));
    const previous = () => setActive((prev) => wrap(prev - 1));

    const visible = [-2, -1, 0, 1, 2].map((offset) => ({
        item: INDUSTRIES[wrap(active + offset)],
        index: wrap(active + offset),
        offset,
    }));

    return (
        <section
            ref={sectionRef}
            className="relative isolate overflow-hidden border-y border-gray-300 bg-[#FDFCFA] py-8 lg:py-10"
        >
            {/* Background glows */}
            <div className="pointer-events-none absolute -left-60 top-[25%] -z-10 h-[430px] w-[430px] rounded-full bg-[#0E4A63]/15 blur-[100px]" />

            <div className="pointer-events-none absolute -right-48 top-[10%] -z-10 h-[350px] w-[350px] rounded-full bg-[#076B15]/10 blur-[100px]" />

            <div className="pointer-events-none absolute -bottom-56 left-[40%] -z-10 h-[350px] w-[350px] rounded-full bg-[#B94813]/10 blur-[100px]" />

            <div className="mx-auto max-w-[1500px] px-4 sm:px-6 lg:px-9">

                {/* Heading */}
                <div className="industry-heading mx-auto mb-5 max-w-[850px] text-center md:mb-8">

                    <span className="industry-eyebrow inline-flex items-center gap-2.5 text-[10px] font-extrabold tracking-[2.5px] text-[#076B15]">
                        <span className="h-[7px] w-[7px] rounded-full bg-[#076B15]" />
                        INDUSTRIES WE SERVE
                    </span>

                    <h2 className="industry-title text-[35px] font-bold leading-[1.1] tracking-[-2px] text-[#153D43] sm:text-5xl lg:text-[67px] lg:tracking-[-2.8px]">
                        Powering Industries.
                        <span className="block text-[#0E4A63]">
                            Driving Performance.
                        </span>
                    </h2>

                    {/* <p className="industry-description mx-auto mt-5 max-w-[600px] text-xs leading-[1.8] text-[#52615D] sm:text-sm md:text-[15px]">
                        Advanced hydraulic lubrication solutions built to
                        support the industries that keep the world moving.
                    </p> */}
                </div>

                {/* Expandable cards */}
                <div className="industry-carousel flex w-full justify-center overflow-hidden py-4">
                    <div className="flex min-h-[340px] w-full items-stretch justify-center gap-3 sm:min-h-[390px] sm:gap-3">

                        <AnimatePresence initial={false} mode="popLayout">

                            {visible.map(({ item, index, offset }) => {
                                const isActive = offset === 0;
                                const Icon = item.icon;

                                return (
                                    <motion.article
                                        layout
                                        key={item.title}
                                        initial={{
                                            opacity: 0,
                                            scale: 0.95,
                                        }}
                                        animate={{
                                            opacity: 1,
                                            scale: 1,
                                            width: isActive
                                                ? "min(600px, calc(140vw - 200px))"
                                                : "clamp(150px, 9vw, 150px)",
                                        }}
                                        exit={{
                                            opacity: 0,
                                            scale: 0.95,
                                        }}
                                        transition={{
                                            width: {
                                                duration: 0.75,
                                                ease: [0.22, 1, 0.36, 1],
                                            },
                                            opacity: {
                                                duration: 0.35,
                                            },
                                            layout: {
                                                duration: 0.75,
                                                ease: [0.22, 1, 0.36, 1],
                                            },
                                        }}
                                        onClick={() => selectIndustry(index)}
                                        className={`relative h-[340px] shrink-0 cursor-pointer overflow-hidden rounded-xl bg-[#e8ece6] shadow-[0_15px_40px_rgba(21,61,67,0.10)] sm:h-[390px] sm:rounded-2xl ${isActive
                                            ? "z-10 shadow-[0_25px_60px_rgba(14,74,99,0.16)]"
                                            : "z-0"
                                            } ${!isActive ? "hidden sm:block" : "block w-full sm:w-auto"
                                            }`}
                                    >

                                        {/* Card image */}
                                        <div className="absolute inset-0 overflow-hidden rounded-inherit">

                                            <img
                                                src={item.image}
                                                alt={item.title}
                                                draggable="false"
                                                className="h-full w-full select-none object-cover transition-transform duration-700 hover:scale-105"
                                            />

                                            <div
                                                className={`absolute inset-0 ${isActive
                                                    ? "bg-gradient-to-r from-[#071C25]/90 via-[#071C25]/75 to-transparent"
                                                    : "bg-[#0E4A63]/20"
                                                    }`}
                                            />

                                        </div>

                                        {/* Inactive card icon */}
                                        {!isActive && (
                                            <div className="absolute bottom-4 left-1/2 grid h-9 w-9 -translate-x-1/2 place-items-center rounded-full bg-[#0E4A63]/80 text-white backdrop-blur-lg">
                                                <Icon size={19} />
                                            </div>
                                        )}

                                        {/* Active card content */}
                                        <AnimatePresence>
                                            {isActive && (
                                                <motion.div
                                                    initial={{
                                                        opacity: 0,
                                                        x: 25,
                                                    }}
                                                    animate={{
                                                        opacity: 1,
                                                        x: 0,
                                                    }}
                                                    exit={{
                                                        opacity: 0,
                                                        x: -15,
                                                    }}
                                                    transition={{
                                                        duration: 0.4,
                                                        delay: 0.2,
                                                    }}
                                                    className="absolute inset-0 flex w-full flex-col justify-between p-4 text-white sm:p-6 md:p-[30px]"
                                                >

                                                    {/* Top */}
                                                    <div className="flex items-center justify-between text-[9px] font-bold tracking-[1.5px] text-white/75 sm:text-[10px]">
                                                        <span>INDUSTRY</span>
                                                        <span>
                                                            0{index + 1} / 06
                                                        </span>
                                                    </div>

                                                    {/* Middle */}
                                                    <div className="max-w-[320px]">

                                                        <span className="text-[8px] font-bold tracking-[2px] text-[#D5E7C9] sm:text-[9px]">
                                                            {item.subtitle}
                                                        </span>

                                                        <h3 className="mb-3 mt-3 text-[26px] font-bold leading-[1.05] tracking-[-1px] text-white sm:text-4xl md:text-[43px]">
                                                            {item.title}
                                                        </h3>

                                                        <p className="max-w-[260px] text-[10px] leading-[1.8] text-white/85 sm:text-[12px]">
                                                            {item.description}
                                                        </p>

                                                        <div className="mt-4 flex items-center gap-2 text-[9px] font-semibold text-white sm:text-[10px]">
                                                            <span className="h-[7px] w-[7px] rounded-full bg-[#B7D99D]" />
                                                            {item.tag}
                                                        </div>

                                                    </div>

                                                    {/* Bottom */}
                                                    <div className="flex items-center justify-between border-t border-white/25 pt-4 text-[8px] font-bold tracking-[1.5px] text-white/70">
                                                        <span>
                                                            ENGINEERED FOR EVERY CHALLENGE
                                                        </span>
                                                        <ArrowUpRight size={19} />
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

                {/* Footer navigation */}
                <div className="mx-auto mt-2 flex max-w-[570px] items-center justify-between">

                    {/* Pagination */}
                    <div className="flex items-center gap-[7px]">
                        {INDUSTRIES.map((item, index) => (
                            <button
                                key={item.title}
                                onClick={() => selectIndustry(index)}
                                aria-label={`Show ${item.title}`}
                                className={`h-1 rounded-full transition-all duration-500 ${active === index
                                    ? "w-[38px] bg-[#076B15]"
                                    : "w-[17px] bg-[#D6DED8] hover:bg-[#0E4A63]/50"
                                    }`}
                            />
                        ))}
                    </div>

                    {/* Arrows */}
                    <div className="flex items-center gap-2.5">

                        <span className="mr-2 text-[11px] text-[#84908A]">
                            <b className="text-[#0E4A63]">
                                0{active + 1}
                            </b>{" "}
                            / 06
                        </span>

                        <button
                            onClick={previous}
                            aria-label="Previous industry"
                            className="grid h-[34px] w-[34px] place-items-center rounded-full border border-[#0E4A63]/20 bg-white text-[#0E4A63] transition-all duration-300 hover:border-[#0E4A63] hover:bg-[#0E4A63] hover:text-white sm:h-[39px] sm:w-[39px]"
                        >
                            <ArrowLeft size={18} />
                        </button>

                        <button
                            onClick={next}
                            aria-label="Next industry"
                            className="grid h-[34px] w-[34px] place-items-center rounded-full border border-[#0E4A63]/20 bg-white text-[#0E4A63] transition-all duration-300 hover:border-[#0E4A63] hover:bg-[#0E4A63] hover:text-white sm:h-[39px] sm:w-[39px]"
                        >
                            <ArrowRight size={18} />
                        </button>

                    </div>
                </div>
            </div>
        </section>
    );
}
