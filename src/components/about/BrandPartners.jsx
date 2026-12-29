
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Quote, Sparkles } from "lucide-react";
import Link from "next/link";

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

const fadeUp = {
    hidden: { opacity: 0, y: 25 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
};

export default function BrandPartners() {
    return (
        <section className="relative overflow-hidden bg-[#FDFCFA] py-10 sm:py-12 lg:py-15">

            <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">

                <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
                    {/* LEFT CONTENT */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        {/* Label */}
                        <div className="flex items-center gap-2">
                            {/* <Sparkles size={15} className="text-[#076B15]" /> */}
                            <span className="text-[10px] font-extrabold tracking-[2px] text-[#076B15]">
                                OUR BRAND PARTNERS
                            </span>
                        </div>

                        {/* Heading */}
                        <h2 className="max-w-xl text-4xl font-extrabold leading-[1.12] tracking-[-1.5px] text-[#153D43] sm:text-5xl">
                            Our Outstanding
                            <span className="block text-[#076B15]">
                                Brand Partners.
                            </span>
                        </h2>

                        {/* Description */}
                        <p className="mt-5 max-w-3xl text-sm leading-6 text-[#718079]">
                            We work with recognised lubricant brands to bring
                            quality products and dependable solutions to
                            businesses across industrial and automotive sectors.
                            We work with recognised lubricant brands to bring
                            quality products and dependable solutions to
                            businesses across industrial and automotive sectors.
                            We work with recognised lubricant brands to bring
                            quality products and dependable solutions to
                            businesses across industrial and automotive sectors.
                        </p>

                        {/* Brand grid */}
                        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">

                            {BRANDS.map((brand, index) => (
                                <motion.div
                                    key={brand.name}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: 0.5,
                                        delay: index * 0.07,
                                    }}
                                    className="group flex h-[90px] items-center justify-center rounded-xl border border-[#153D43]/[0.07] bg-white px-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#076B15]/30 hover:shadow-[0_10px_25px_rgba(21,61,67,0.07)] sm:h-[100px]"
                                >
                                    <img
                                        src={brand.logo}
                                        alt={`${brand.name} logo`}
                                        loading="lazy"
                                        className="h-full w-full object-contain transition-all duration-300"
                                    />
                                </motion.div>
                            ))}

                            {/* Brand count card */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.5 }}
                                className="col-span-2 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#076B15] px-4 py-5 text-white transition-transform duration-300 hover:-translate-y-1"
                            >
                                <div className="flex flex-col items-center justify-center">
                                    <span className="text-2xl font-extrabold">07+</span>
                                    <span className="mt-1 text-[9px] font-semibold tracking-wide text-white/85">
                                        TRUSTED BRANDS
                                    </span>
                                </div>

                                <div className="flex flex-wrap items-center gap-2">
                                    <Link
                                        href="/our-products"
                                        className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[10px] font-bold text-[#076B15]! transition-all duration-300 hover:bg-[#C5E2A8]"
                                    >
                                        Explore Products
                                        <ArrowUpRight size={13} />
                                    </Link>

                                    <Link
                                        href="/contact-us"
                                        className="inline-flex items-center gap-2 rounded-full border border-white/60 px-4 py-2.5 text-[10px] font-bold text-white transition-all duration-300 hover:bg-white hover:text-[#076B15]!"
                                    >
                                        Contact Us
                                        <ArrowUpRight size={13} />
                                    </Link>
                                </div>
                            </motion.div>

                        </div>
                    </motion.div>

                    {/* RIGHT IMAGE CARD */}
                    <motion.div
                        initial={{ opacity: 0, x: 35 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative mx-auto w-full max-w-[520px]"
                    >
                        <div className="group relative min-h-[440px] overflow-hidden rounded-[22px] bg-[#153D43] sm:min-h-[600px]">

                            {/* Main image */}
                            <img
                                src="/how-2.webp"
                                alt="Industrial lubricant products and brand partnerships"
                                loading="lazy"
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />

                            {/* Image overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-[#063B20]/95 via-[#063B20]/25 to-transparent" />

                            {/* Quote icon */}
                            <div className="absolute left-6 top-6 grid h-12 w-12 place-items-center rounded-full bg-white text-[#076B15]">
                                <Quote size={25} fill="currentColor" />
                            </div>

                            {/* Bottom content */}
                            <div className="absolute bottom-0 left-0 w-full p-2 sm:p-4">

                                <span className="text-[10px] font-bold tracking-[2px] text-[#C5E2A8]">
                                    STRONG PARTNERSHIPS
                                </span>

                                <h3 className="mt-1 max-w-lg text-2xl font-extrabold text-white sm:text-3xl">
                                    Bringing Trusted Lubricant Brands Together.
                                </h3>

                                <p className="mt-2 max-w-lg text-xs leading-6 text-white/80 sm:text-sm">
                                    Our brand partnerships help us serve diverse
                                    lubrication requirements with a focus on
                                    product quality and customer needs.
                                </p>

                                <Link
                                    href="/our-products"
                                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#C5E2A8] px-5 py-3 text-xs font-bold text-[#153D43] transition hover:bg-white"
                                >
                                    Explore Our Products
                                    <ArrowUpRight size={16} />
                                </Link>
                            </div>

                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
