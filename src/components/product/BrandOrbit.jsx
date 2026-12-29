
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const BRANDS = [
    {
        name: "Balmer Lawrie",
        logo: "https://www.envecon.com/wp-content/uploads/2025/04/Balmer-Lawrie.png",
    },
    {
        name: "Indian Oil",
        logo: "https://www.uxdt.nic.in/wp-content/uploads/2020/06/IndianOil-Preview.png",
    },
    {
        name: "HPCL",
        logo: "https://download.logo.wine/logo/Hindustan_Petroleum/Hindustan_Petroleum-Logo.wine.png",
    },
    {
        name: "BPCL",
        logo: "https://download.logo.wine/logo/Bharat_Petroleum/Bharat_Petroleum-Logo.wine.png",
    },
    {
        name: "Gulf",
        logo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Gulf_logo.png/330px-Gulf_logo.png",
    },
    {
        name: "Castrol",
        logo: "https://crystalpng.com/wp-content/uploads/2025/03/castrol-logo.png",
    },
    {
        name: "Veedol",
        logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpzzB0Ip_wjZDj3ukDZ9aX7IBxfWtR6aawC0SAEIVsxg&s=10",
    },
];

// Positions follow a downward semicircular curve.
const POSITIONS = [
    { left: "7%", top: "30%" },
    { left: "20%", top: "70%" },
    { left: "35%", top: "90%" },
    { left: "50%", top: "90%" },
    { left: "65%", top: "90%" },
    { left: "80%", top: "70%" },
    { left: "93%", top: "30%" },
];

export default function BrandOrbit({ selectedBrand = "All", onSelect }) {
    const selected = BRANDS.find((brand) => brand.name === selectedBrand);

    return (
        <section id="brand-selector" className="relative overflow-hidden bg-[#FDFCFA] pb-20 pt-0">
            <div className="mx-auto max-w-[1450px] px-4 sm:px-8">
                {/* ORBIT AREA */}
                <div className="relative mx-auto -mt-1 h-[150px] w-full max-w-[1050px] sm:h-[180px] lg:h-[200px]">
                    {/* Outer semicircle */}
                    <svg
                        viewBox="0 0 1000 560"
                        preserveAspectRatio="none"
                        className="absolute inset-0 h-full w-full"
                        fill="none"
                    >
                        <path
                            d="M 55 0 C 55 300 260 510 500 510 C 740 510 945 300 945 0"
                            stroke="#E6EDE0"
                            strokeWidth="2"
                        />

                        <path
                            d="M 55 0 C 55 300 260 510 500 510 C 740 510 945 300 945 0"
                            stroke="#8BC66A"
                            strokeWidth="4"
                            strokeLinecap="round"
                            strokeDasharray="1150 1600"
                            className="opacity-80"
                        />

                        <path
                            d="M 145 0 C 145 235 295 405 500 405 C 705 405 855 235 855 0"
                            stroke="#E1E8DC"
                            strokeWidth="1.5"
                            strokeDasharray="5 8"
                        />

                        {/* Decorative orbit points */}
                        {/* {[55, 260, 500, 740, 945].map((x, i) => (
                            <circle
                                key={i}
                                cx={x}
                                cy={[0, 390, 510, 390, 0][i]}
                                r="6"
                                fill="#8BC66A"
                            />
                        ))} */}
                    </svg>

                    {/* TOP CENTRAL SELECTED LABEL */}
                    <div className="absolute left-1/2 top-0 z-30 -translate-x-1/2">
                        <div className="rounded-b-[28px] bg-[#8BC66A] px-9 py-4 text-center shadow-md sm:px-14 sm:py-5">
                            <span className="block text-[10px] font-extrabold tracking-[2px] text-[#153D43]/70">
                                EXPLORE OUR PARTNERS
                            </span>

                            <AnimatePresence mode="wait">
                                <motion.span
                                   key={selectedBrand}
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -8 }}
                                    className="mt-1 block whitespace-nowrap text-base font-extrabold text-[#153D43] sm:text-lg"
                                >
                                    {selectedBrand === "All"
                                        ? "All Brand Partners"
                                        : selectedBrand}
                                </motion.span>
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* BRAND LOGOS ALONG THE ARC */}
                    {BRANDS.map((brand, index) => {
                        const position = POSITIONS[index];
                        const active = selectedBrand === brand.name;

                        return (
                            <motion.button
                                key={brand.name}
                                type="button"
                                onClick={() => onSelect?.(
                                    active ? "All" : brand?.name
                                )}
                                aria-label={`Select ${brand?.name}`}
                                aria-pressed={active}
                                style={{
                                    left: position.left,
                                    top: position.top,
                                }}
                                initial={{ opacity: 0, scale: 0.7 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.5,
                                    delay: index * 0.08,
                                }}
                                animate={{
                                    y: active ? -12 : 0,
                                    scale: active ? 1.13 : 1,
                                }}
                                className="absolute z-20 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
                            >
                                <span
                                    className={`flex h-[57px] w-[57px] items-center justify-center rounded-full border bg-white p-1 shadow-[0_8px_25px_rgba(21,61,67,0.10)] transition-all duration-300 sm:h-[70px] sm:w-[70px] sm:p-1.5 overflow-hidden ${active
                                        ? "border-[#076B15] ring-[5px] ring-[#8BC66A]/25"
                                        : "border-[#153D43]/10 hover:border-[#8BC66A]"
                                        }`}
                                >
                                    <img
                                        src={brand.logo}
                                        alt={brand.name}
                                        draggable="false"
                                        className="h-full w-full object-cover"
                                    />
                                </span>

                                <span
                                    className={`mt-2 whitespace-nowrap text-[8px] font-bold sm:text-[10px] ${active ? "text-[#076B15]" : "text-[#66736A]"
                                        }`}
                                >
                                    {brand.name}
                                </span>
                            </motion.button>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
