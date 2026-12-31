"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ImageOff } from "lucide-react";
import { brands } from "@/utils/data";

const GREEN = "#076B15";
const BLUE = "#0E4A63";
const ORANGE = "#B94813";

// Card text and accent colour, matched by category slug
const DETAILS = {
    "industrial-gear-oil": ["Reliable lubrication for industrial gear systems.", GREEN],
    "turbine-oil": ["Performance lubrication for turbine applications.", GREEN],
    "hydraulic-circulating-oil": ["Dependable protection for hydraulic systems.", BLUE],
    "anti-wear-hydraulic-oil": ["Designed for demanding hydraulic equipment.", BLUE],
    "compressor-oil": ["Lubrication for industrial compressor systems.", BLUE],
    "tool-way-oil": ["Smooth lubrication for machine tool ways.", GREEN],
    "cutting-oil": ["Lubrication for metalworking operations.", GREEN],
    greases: ["Lubricating greases for industrial applications.", ORANGE],
    "automotive-grease": ["Grease solutions for automotive components.", ORANGE],
};

// Category image first, otherwise the first product that has one
const imageFor = (category) =>
    category?.image || category?.products.find((p) => p.image)?.image || "";

function ProductImage({ src, alt, className }) {
    if (!src) {
        return (
            <span className="flex flex-col items-center gap-1 text-[11px] font-semibold text-[#5E6B66]">
                <ImageOff size={24} aria-hidden="true" />
                Image coming soon
            </span>
        );
    }
    return <img src={src} alt={alt} loading="lazy" className={`object-contain mix-blend-multiply ${className}`} />;
}

export default function BrandsCategories() {
    const [activeSlug, setActiveSlug] = useState(brands[0].slug);
    const brand = brands.find((b) => b.slug === activeSlug) ?? brands[0];
    const productCount = brand.categories.reduce((sum, c) => sum + c.products.length, 0);
    const headerImage = brand.categories.map(imageFor).find(Boolean);

    return (
        <section aria-labelledby="brands-heading" className="bg-[#F3F1EA] py-12 text-[#153D43] md:py-16">
            <div className="mx-auto flex max-w-[1500px] flex-col gap-8 px-4 sm:px-8 lg:flex-row lg:items-start lg:px-12">
                {/* Brand list: sideways scroll on phones, sidebar on desktop */}
                <div className="min-w-0 lg:sticky lg:top-24 lg:w-64 lg:shrink-0">
                    <h2 id="brands-heading" className="mb-4 text-2xl font-extrabold leading-tight">
                        Brands we represent
                    </h2>

                    <div className="flex gap-1 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
                        {brands.map((b) => {
                            const active = b.slug === brand.slug;
                            return (
                                <button
                                    key={b.slug}
                                    type="button"
                                    aria-pressed={active}
                                    onClick={() => setActiveSlug(b.slug)}
                                    className={`flex shrink-0 items-center gap-3 rounded-2xl px-3 py-2.5 text-left font-semibold transition-colors ${active ? "bg-[#153D43] text-white" : "hover:bg-white"
                                        }`}
                                >
                                    <span className="grid h-12 w-12 place-items-center overflow-hidden rounded-full bg-white p-1.5">
                                        <img src={b.image} alt="" className="h-full w-full object-cover" />
                                    </span>
                                    <span className="whitespace-nowrap">{b.name}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="min-w-0 flex-1 space-y-5">
                    {/* Compact brand header */}
                    <div className="flex items-center justify-between gap-4 rounded-[20px] bg-[#0E4A63] px-6 py-4 text-white">
                        <div>
                            <h3 className="text-2xl font-extrabold md:text-3xl">{brand.name}</h3>
                            <p className="mt-1 text-sm text-[#D5E5EC]">
                                {brand.categories.length} categories, {productCount} products
                            </p>

                        </div>

                        <div className="hidden sm:grid">
                            <Link
                                href="/our-products"
                                className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#C5E2A8] px-4 py-2 text-xs font-extrabold text-[#153D43]! hover:bg-white"
                            >
                                View all products <ArrowUpRight size={15} aria-hidden="true" />
                            </Link>
                        </div>
                    </div>

                    {/* Categories */}
                    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {brand.categories.map((category) => {
                            const [text, tone] = DETAILS[category.slug] ?? ["", BLUE];
                            const name = category.name.toLowerCase();
                            return (
                                <li key={category.slug}>
                                    <Link
                                        href={`/our-products/${brand.slug}/${category.slug}`}
                                        className="group block h-full rounded-[18px] bg-white p-3 pb-5 transition hover:-translate-y-1 hover:shadow-xl motion-reduce:transform-none"
                                    >
                                        <div
                                            className="flex h-40 items-center justify-center rounded-xl border-b-4 bg-[#E7EEDC]"
                                            style={{ borderColor: tone }}
                                        >
                                            <ProductImage
                                                src={imageFor(category)}
                                                alt={`${brand.name} ${name}`}
                                                className="h-36 w-full transition-transform duration-500 group-hover:scale-105"
                                            />
                                        </div>
                                        <h4 className="mt-3 px-1 font-extrabold capitalize">{name}</h4>
                                        <p className="mt-1 px-1 text-[13px] leading-5 text-[#55625E]">{text}</p>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>

                    {/* Contact strip */}
                    <div className="flex flex-wrap items-center justify-between gap-4 rounded-[18px] border-2 border-[#B94813] px-6 py-4">
                        <p className="text-lg font-extrabold">Not sure which lubricant you need?</p>
                        <Link
                            href="/contact-us"
                            className="rounded-full bg-[#B94813] px-6 py-3 text-sm font-extrabold text-white!"
                        >
                            Get in touch
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}