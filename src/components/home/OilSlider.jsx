
"use client";

import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";

const hydraulicOils = [
    {
        name: "AW 32",
        subtitle: "Anti-Wear Hydraulic Oil",
        image: "/products/1.webp",
        bg: "#F6DFAE",
        features: ["Anti-Wear", "Stable", "Clean", "Protect"],
        href: "/our-products",
    },
    {
        name: "AW 46",
        subtitle: "Anti-Wear Hydraulic Oil",
        image: "/products/2.webp",
        bg: "#DCE9D2",
        features: ["Durable", "Smooth", "Reliable", "Efficient"],
        href: "/our-products",
    },
    {
        name: "AW 68",
        subtitle: "Anti-Wear Hydraulic Oil",
        image: "/products/3.webp",
        bg: "#D6E8E9",
        features: ["Powerful", "Stable", "Protect", "Resistant"],
        href: "/our-products",
    },
    {
        name: "HLP 32",
        subtitle: "High Performance Hydraulic Oil",
        image: "/products/4.webp",
        bg: "#E9DCEB",
        features: ["Premium", "Smooth", "Clean", "Stable"],
        href: "/our-products",
    },
    {
        name: "HLP 46",
        subtitle: "High Performance Hydraulic Oil",
        image: "/products/5.webp",
        bg: "#F3DCD4",
        features: ["Reliable", "Efficient", "Durable", "Protect"],
        href: "/our-products",
    },
    // {
    //     name: "HLP 68",
    //     subtitle: "High Performance Hydraulic Oil",
    //     image: "/products/hydraulic-oils/hlp-68.png",
    //     bg: "#E5E5CB",
    //     features: ["Powerful", "Stable", "Resistant", "Smooth"],
    //     href: "/products/hlp-68",
    // },
];

export default function OilSlider() {
    return (
        <section className="overflow-hidden border-y border-gray-300 bg-[#FDFCFA] py-10 md:py-14">
            <div className="mx-auto max-w-[1440px] px-4 md:px-10">

                {/* Section Heading */}
                <div className="mb-8 flex items-end justify-between gap-5">
                    <div>
                        <span className="mb-2 block text-sm font-bold uppercase tracking-[0.2em] text-[#B94813]">
                            Our Product Range
                        </span>

                        <h2 className="text-3xl font-bold tracking-tight text-[#0E4A63] md:text-5xl">
                            Hydraulic <span className="text-[#076B15]">Oils</span>
                        </h2>

                        {/* <p className="mt-3 max-w-xl text-sm leading-6 text-gray-500 md:text-base">
                            Explore our range of hydraulic oils engineered for
                            dependable performance across industrial applications.
                        </p> */}
                    </div>

                    <div className="hidden gap-3 sm:flex">
                        <button className="hydraulic-prev flex h-12 w-12 items-center justify-center rounded-full border border-[#0E4A63]/20 text-[#0E4A63] transition hover:bg-[#0E4A63] hover:text-white">
                            ←
                        </button>
                        <button className="hydraulic-next flex h-12 w-12 items-center justify-center rounded-full bg-[#0E4A63] text-white transition hover:bg-[#076B15]">
                            →
                        </button>
                    </div>
                </div>

                {/* Product Slider */}
                <Swiper
                    modules={[Navigation]}
                    navigation={{
                        prevEl: ".hydraulic-prev",
                        nextEl: ".hydraulic-next",
                    }}
                    spaceBetween={10}
                    slidesPerView={2}
                    breakpoints={{
                        640: {
                            slidesPerView: 2,
                            spaceBetween: 10,
                        },
                        1024: {
                            slidesPerView: 3,
                            spaceBetween: 28,
                        },
                    }}
                    className="!overflow-visible"
                >
                    {hydraulicOils.map((product, index) => (
                        <SwiperSlide key={product.name}>
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.5, delay: index * 0.08 }}
                                className="group"
                            >
                                {/* Product Image */}
                                <div
                                    className="relative flex aspect-[1/1] items-center justify-center overflow-hidden rounded-[24px] p-2 md:rounded-[30px] md:p-4"
                                    style={{ backgroundColor: product.bg }}
                                >
                                    <div className="absolute inset-0 opacity-20">
                                        <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full border border-white/80" />
                                        <div className="absolute -right-5 -top-5 h-28 w-28 rounded-full border border-white/80" />
                                    </div>

                                    <Image
                                        src={product.image}
                                        alt={`${product.name} hydraulic oil`}
                                        width={500}
                                        unoptimized
                                        height={500}
                                        className="relative z-10 h-[90%] w-full object-contain transition-transform duration-700 group-hover:scale-110"
                                    />

                                    <span className="absolute sm:block hidden left-4 top-4 z-20 rounded-full bg-white/70 px-3 py-1 text-[9px] font-bold uppercase tracking-wider text-[#0E4A63] backdrop-blur-md md:left-6 md:top-6 md:text-[10px]">
                                        Hydraulic Oil
                                    </span>
                                </div>

                                {/* Four Features */}
                                <div className="mt-4 flex flex-wrap justify-center gap-1 md:gap-2">
                                    {product.features.map((feature) => (
                                        <span
                                            key={feature}
                                            className="rounded-full bg-[#F0F0E9] px-2.5 py-1 text-[9px] font-semibold text-[#52615D] md:px-3 md:text-[11px]"
                                        >
                                            {feature}
                                        </span>
                                    ))}
                                </div>

                                {/* Product Name & Button */}
                                <div className="mt-4 flex items-center justify-between gap-2">
                                    <div>
                                        <h3 className="text-lg font-extrabold text-[#153D43] md:text-2xl">
                                            {product.name}
                                        </h3>
                                        <p className="sm:block hidden mt-1 text-[10px] leading-4 text-gray-500 md:text-xs">
                                            {product.subtitle}
                                        </p>
                                    </div>

                                    <Link
                                        href={product.href}
                                        className="flex shrink-0 items-center gap-1 rounded-full bg-[#0E4A63] sm:px-3 px-2 py-2 text-[10px] font-semibold text-white! transition hover:bg-[#076B15] md:px-5 md:py-3 md:text-xs"
                                    >
                                        <span className="sm:block hidden">
                                            View
                                        </span>
                                        <ArrowUpRight size={14} />
                                    </Link>
                                </div>
                            </motion.div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
}
