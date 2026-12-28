
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    ArrowUpRight,
    ChevronRight,
    Sparkles,
} from "lucide-react";
import Link from "next/link";

const CATEGORIES = [
    {
        id: "gear",
        name: "Industrial Gear Oil",
        image: "/products/6.webp",
        color: "#E7EEDC",
        description: "Reliable lubrication for industrial gear systems.",
        href: "/categories/industrial-gear-oil",
    },
    {
        id: "turbine",
        name: "Turbine Oil",
        image: "/products/6.webp",
        color: "#E8E9D8",
        description: "Performance lubrication for turbine applications.",
        href: "/categories/turbine-oil",
    },
    {
        id: "hydraulic",
        name: "Hydraulic & Circulating Oil",
        image: "/products/6.webp",
        color: "#DCE9E9",
        description: "Dependable protection for hydraulic systems.",
        href: "/categories/hydraulic-circulating-oil",
    },
    {
        id: "antiwear",
        name: "Anti-Wear Hydraulic Oil",
        image: "/products/6.webp",
        color: "#F1E2D1",
        description: "Designed for demanding hydraulic equipment.",
        href: "/categories/anti-wear-hydraulic-oil",
    },
    {
        id: "compressor",
        name: "Compressor Oil",
        image: "/products/6.webp",
        color: "#E2E8ED",
        description: "Lubrication for industrial compressor systems.",
        href: "/categories/compressor-oil",
    },
    {
        id: "toolway",
        name: "Tool Way Oil",
        image: "/products/6.webp",
        color: "#E9E2D8",
        description: "Smooth lubrication for machine tool ways.",
        href: "/categories/tool-way-oil",
    },
    {
        id: "cutting",
        name: "Cutting Oil",
        image: "/products/6.webp",
        color: "#DDE9DF",
        description: "Lubrication for metalworking operations.",
        href: "/categories/cutting-oil",
    },
    {
        id: "greases",
        name: "Greases",
        image: "/products/6.webp",
        color: "#EAE2D7",
        description: "Lubricating greases for industrial applications.",
        href: "/categories/greases",
    },
    {
        id: "automotive",
        name: "Automotive Grease",
        image: "/products/6.webp",
        color: "#E1E7E9",
        description: "Grease solutions for automotive components.",
        href: "/categories/automotive-grease",
    },
];

const BRANDS = [
    {
        name: "Balmer Lawrie",
        logo: "https://www.envecon.com/wp-content/uploads/2025/04/Balmer-Lawrie.png",
        categoryIds: ["gear", "turbine", "hydraulic", "antiwear", "compressor", "toolway", "cutting", "greases", "automotive"],
        products: {
            gear: "/products/6.webp",
            turbine: "/products/6.webp",
            hydraulic: "/products/6.webp",
            antiwear: "/products/6.webp",
            compressor: "/products/6.webp",
            toolway: "/products/6.webp",
            cutting: "/products/6.webp",
            greases: "/products/6.webp",
            automotive: "/products/6.webp",
        },
    },
    {
        name: "Indian Oil",
        logo: "https://www.uxdt.nic.in/wp-content/uploads/2020/06/IndianOil-Preview.png",
        categoryIds: ["gear", "turbine", "hydraulic", "antiwear", "compressor", "toolway", "cutting", "greases", "automotive"],
        products: {
            gear: "/products/3.webp",
            turbine: "/products/3.webp",
            hydraulic: "/products/3.webp",
            antiwear: "/products/3.webp",
            compressor: "/products/3.webp",
            toolway: "/products/3.webp",
            cutting: "/products/3.webp",
            greases: "/products/3.webp",
            automotive: "/products/3.webp",
        },
    },
    {
        name: "HPCL",
        logo: "https://download.logo.wine/logo/Hindustan_Petroleum/Hindustan_Petroleum-Logo.wine.png",
        categoryIds: ["gear", "turbine", "hydraulic", "antiwear", "compressor", "toolway", "cutting", "greases", "automotive"],
        products: {
            gear: "/products/2.webp",
            turbine: "/products/2.webp",
            hydraulic: "/products/2.webp",
            antiwear: "/products/2.webp",
            compressor: "/products/2.webp",
            toolway: "/products/2.webp",
            cutting: "/products/2.webp",
            greases: "/products/2.webp",
            automotive: "/products/2.webp",
        },
    },
    {
        name: "BPCL",
        logo: "https://download.logo.wine/logo/Bharat_Petroleum/Bharat_Petroleum-Logo.wine.png",
        categoryIds: ["gear", "turbine", "hydraulic", "antiwear", "compressor", "toolway", "cutting", "greases", "automotive"],
        products: {
            gear: "/products/7.webp",
            turbine: "/products/7.webp",
            hydraulic: "/products/7.webp",
            antiwear: "/products/7.webp",
            compressor: "/products/7.webp",
            toolway: "/products/7.webp",
            cutting: "/products/7.webp",
            greases: "/products/7.webp",
            automotive: "/products/7.webp",
        },
    },
    {
        name: "Gulf",
        logo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Gulf_logo.png/330px-Gulf_logo.png",
        categoryIds: ["gear", "turbine", "hydraulic", "antiwear", "compressor", "toolway", "cutting", "greases", "automotive"],
        products: {
            gear: "/products/1.webp",
            turbine: "/products/1.webp",
            hydraulic: "/products/1.webp",
            antiwear: "/products/1.webp",
            compressor: "/products/1.webp",
            toolway: "/products/1.webp",
            cutting: "/products/1.webp",
            greases: "/products/1.webp",
            automotive: "/products/1.webp",
        },
    },
    {
        name: "Castrol",
        logo: "https://crystalpng.com/wp-content/uploads/2025/03/castrol-logo.png",
        categoryIds: ["gear", "turbine", "hydraulic", "antiwear", "compressor", "toolway", "cutting", "greases", "automotive"],
        products: {
            gear: "/products/4.webp",
            turbine: "/products/4.webp",
            hydraulic: "/products/4.webp",
            antiwear: "/products/4.webp",
            compressor: "/products/4.webp",
            toolway: "/products/4.webp",
            cutting: "/products/4.webp",
            greases: "/products/4.webp",
            automotive: "/products/4.webp",
        },
    },
    {
        name: "Veedol",
        logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpzzB0Ip_wjZDj3ukDZ9aX7IBxfWtR6aawC0SAEIVsxg&s=10",
        categoryIds: ["gear", "turbine", "hydraulic", "antiwear", "compressor", "toolway", "cutting", "greases", "automotive"],
        products: {
            gear: "/products/5.webp",
            turbine: "/products/5.webp",
            hydraulic: "/products/5.webp",
            antiwear: "/products/5.webp",
            compressor: "/products/5.webp",
            toolway: "/products/5.webp",
            cutting: "/products/5.webp",
            greases: "/products/5.webp",
            automotive: "/products/5.webp",
        },
    },
];

export default function BrandsCategories() {
    const [activeBrand, setActiveBrand] = useState(0);
    const selectedBrand = BRANDS[activeBrand];
    const selectedCategories = CATEGORIES.filter((category) =>
        selectedBrand.categoryIds.includes(category.id)
    );

    return (
        <section className="relative overflow-hidden border-y border-gray-200 bg-[#FDFCFA] py-12 md:py-16">

            {/* Background */}
            <div className="pointer-events-none absolute -left-40 top-40 h-80 w-80 rounded-full bg-[#076B15]/10 blur-[110px]" />
            <div className="pointer-events-none absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-[#B94813]/10 blur-[110px]" />

            <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">

                {/* Brand heading */}
                <div className="text-center">
                    <span className="text-[10px] font-extrabold tracking-[2.5px] text-[#076B15]">
                        OUR TRUSTED BRANDS
                    </span>

                    <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#153D43] md:text-4xl">
                        Brands We <span className="text-[#0E4A63]">Represent</span>
                    </h2>
                </div>

                {/* Brand selector */}
                <div className="relative mx-auto mt-7 max-w-[1250px]">
                    <div className="absolute left-[7%] right-[7%] top-[43px] hidden h-px bg-gradient-to-r from-transparent via-[#0E4A63]/50 to-transparent md:block" />

                    <div className="relative grid grid-cols-4 gap-3 sm:grid-cols-4 md:grid-cols-7 md:gap-5">
                        {BRANDS.map((brand, index) => (
                            <motion.button
                                key={brand.name}
                                onClick={() => setActiveBrand(index)}
                                whileHover={{ y: -4 }}
                                whileTap={{ scale: 0.96 }}
                                className="group flex flex-col items-center gap-2.5"
                            >
                                <div
                                    className={`relative grid h-[68px] w-[68px] place-items-center rounded-full border bg-white p-3 shadow-sm transition-all duration-300 sm:h-[80px] sm:w-[80px] md:h-[94px] md:w-[94px] md:p-4 ${activeBrand === index
                                        ? "border-[#076B15] shadow-[0_8px_25px_rgba(7,107,21,0.13)]"
                                        : "border-[#E8EAE3] hover:border-[#0E4A63]/40"
                                        }`}
                                >
                                    <img
                                        src={brand.logo}
                                        alt={`${brand.name} logo`}
                                        className="h-full w-full object-cover"
                                    />

                                    {activeBrand === index && (
                                        <motion.span
                                            layoutId="active-brand-dot"
                                            className="absolute -bottom-1 h-3 w-3 rounded-full border-2 border-white bg-[#076B15]"
                                        />
                                    )}
                                </div>

                                <span
                                    className={`text-center text-[10px] font-bold sm:text-xs ${activeBrand === index
                                        ? "text-[#076B15]"
                                        : "text-[#52615D]"
                                        }`}
                                >
                                    {brand.name}
                                </span>
                            </motion.button>
                        ))}
                    </div>
                </div>

                {/* Selected brand categories */}
                <div className="mt-8 md:mt-10">
                    <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                        <div>
                            <span className="text-[10px] font-extrabold tracking-[2px] text-[#B94813]">
                                EXPLORE BRAND PRODUCTS
                            </span>

                            <h2 className="mt-1 text-3xl font-bold tracking-tight text-[#153D43] sm:text-4xl">
                                <span className="text-[#0E4A63]">
                                    {selectedBrand.name}
                                </span>{" "}
                                Categories
                            </h2>

                            {/* <p className="mt-2 text-sm text-[#718079]">
                                Explore lubricant categories from {selectedBrand.name}.
                            </p> */}
                        </div>

                        <Link
                            href="/our-products"
                            className="group flex w-fit items-center gap-2 rounded-full border border-[#0E4A63]/20 px-5 py-3 text-xs font-bold text-[#0E4A63] transition hover:bg-[#0E4A63] hover:text-white"
                        >
                            View All Products
                            <ArrowUpRight
                                size={16}
                                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                            />
                        </Link>
                    </div>

                    {/* Category cards + CTA */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={selectedBrand.name}
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -12 }}
                            transition={{ duration: 0.4 }}
                            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5"
                        >
                            {selectedCategories.map((category, index) => (
                                <motion.div
                                    key={category.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        duration: 0.4,
                                        delay: index * 0.05,
                                    }}
                                >
                                    <Link
                                        href={category.href}
                                        className="group block h-full overflow-hidden rounded-[20px] border border-[#E9EAE3] bg-white shadow-[0_8px_30px_rgba(21,61,67,0.035)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(21,61,67,0.10)]"
                                    >
                                        <div
                                            className="relative flex h-[190px] items-center justify-center overflow-hidden"
                                            style={{ backgroundColor: category.color }}
                                        >
                                            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border border-white/90" />

                                            <span className="absolute left-3 top-3 z-10 rounded-full bg-white/80 px-3 py-1.5 text-[8px] font-bold tracking-wider text-[#0E4A63]">
                                                {String(index + 1).padStart(2, "0")}
                                            </span>

                                            <img
                                                src={
                                                    selectedBrand.products?.[category.id] ||
                                                    category.image
                                                }
                                                alt={`${selectedBrand.name} ${category.name}`}
                                                loading="lazy"
                                                className="relative z-10 h-[82%] w-[85%] object-contain transition-transform duration-700 group-hover:scale-110"
                                            />
                                        </div>

                                        <div className="flex items-center justify-between gap-2 px-3 py-2">
                                            <div className="min-w-0">
                                                <h3 className="text-sm font-extrabold leading-tight text-[#153D43] transition-colors group-hover:text-[#076B15]">
                                                    {category.name}
                                                </h3>

                                                <p className="mt-2 text-[10px] leading-4 text-[#89918B]">
                                                    {category.description}
                                                </p>
                                            </div>

                                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#EAF0E7] text-[#076B15] transition-all group-hover:bg-[#0E4A63] group-hover:text-white">
                                                <ChevronRight size={17} />
                                            </span>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}

                            {/* CTA card fills the final grid space */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, delay: 0.35 }}
                                className="group relative flex flex-col justify-between overflow-hidden rounded-[20px] bg-[#0E4A63] p-5 text-white shadow-[0_15px_40px_rgba(14,74,99,0.15)]"
                            >
                                <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full border border-white/20" />
                                <div className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full border border-white/30" />

                                <div className="relative z-10">
                                    <span className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-[#C5E2A8]">
                                        <Sparkles size={20} />
                                    </span>

                                    <span className="mt-4 block text-[9px] font-bold tracking-[2px] text-[#C5E2A8]">
                                        NEED THE RIGHT PRODUCT?
                                    </span>

                                    <h3 className="mt-2 text-2xl font-bold leading-tight">
                                        Let's Find Your
                                        <span className="block text-[#C5E2A8]">
                                            Perfect Solution.
                                        </span>
                                    </h3>

                                    {/* <p className="mt-2 text-xs leading-5 text-white/70">
                    Talk to our team about your lubricant requirements
                    and product applications.
                  </p> */}
                                </div>

                                <Link
                                    href="/contact-us"
                                    className="relative z-10 mt-2 flex w-full items-center justify-between rounded-full bg-[#C5E2A8] px-5 py-3.5 text-xs font-extrabold text-[#153D43]! transition hover:bg-white"
                                >
                                    Get In Touch
                                    <ArrowUpRight
                                        size={17}
                                        className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                                    />
                                </Link>

                                <div className="pointer-events-none absolute -bottom-16 -right-12 h-48 w-48 rounded-full bg-[#076B15]/30 blur-3xl" />
                            </motion.div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
