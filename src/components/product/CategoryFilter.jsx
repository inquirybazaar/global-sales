
"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

const CATEGORIES = [
    {
        id: "gear",
        name: "Industrial Gear Oil",
        description: "Reliable lubrication for industrial gear systems.",
    },
    {
        id: "turbine",
        name: "Turbine Oil",
        description: "Performance lubrication for turbine applications.",
    },
    {
        id: "hydraulic",
        name: "Hydraulic & Circulating Oil",
        description: "Dependable protection for hydraulic systems.",
    },
    {
        id: "antiwear",
        name: "Anti-Wear Hydraulic Oil",
        description: "Designed for demanding hydraulic equipment.",
    },
    {
        id: "compressor",
        name: "Compressor Oil",
        description: "Lubrication for industrial compressor systems.",
    },
    {
        id: "toolway",
        name: "Tool Way Oil",
        description: "Smooth lubrication for machine tool ways.",
    },
    {
        id: "cutting",
        name: "Cutting Oil",
        description: "Lubrication for metalworking operations.",
    },
    {
        id: "greases",
        name: "Greases",
        description: "Lubricating greases for industrial applications.",
    },
    {
        id: "automotive",
        name: "Automotive Grease",
        description: "Grease solutions for automotive components.",
    },
];

export default function CategoryFilter({
    onSelect,
    selectedCategory = "all",
}) {
    const activeCategory = CATEGORIES.find(
        (item) => item.id === selectedCategory
    );

    const handleSelect = (id) => {
        onSelect?.(id);
    };

    return (
        <section
            id="category-filter"
            className="relative z-30 bg-[#FDFCFA] px-4 py-5 sm:px-8"
        >
            <div className="mx-auto max-w-[1450px]">

                <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                    <div>
                        <span className="text-[9px] font-extrabold tracking-[2px] text-[#076B15]">
                            EXPLORE BY CATEGORY
                        </span>

                        <h2 className="text-2xl font-extrabold tracking-tight text-[#153D43] sm:text-3xl">
                            Find The Right{" "}
                            <span className="text-[#076B15]">
                                Lubricant.
                            </span>
                        </h2>
                    </div>

                    <span className="text-[10px] font-medium text-[#849087]">
                        {CATEGORIES.length} Product Categories
                    </span>
                </div>

                <div className="rounded-2xl border border-[#153D43]/10 bg-[#F2F4ED] p-2">
                    <div className="scrollbar-hide flex items-center gap-2 overflow-x-auto">

                        {/* All Categories */}
                        <motion.button
                            type="button"
                            whileTap={{ scale: 0.96 }}
                            onClick={() => handleSelect("all")}
                            className={`flex shrink-0 items-center gap-2 rounded-xl px-3 py-3 text-[10px] font-bold transition-all sm:px-4 sm:text-xs ${selectedCategory === "all"
                                    ? "bg-[#076B15] text-white shadow-md"
                                    : "text-[#53645B] hover:bg-white hover:text-[#076B15]"
                                }`}
                        >
                            All Categories
                            {selectedCategory === "all" && (
                                <ChevronRight size={13} />
                            )}
                        </motion.button>

                        {CATEGORIES.map((category) => {
                            const isActive =
                                selectedCategory === category.id;

                            return (
                                <motion.button
                                    key={category.id}
                                    type="button"
                                    onClick={() => handleSelect(category.id)}
                                    whileTap={{ scale: 0.96 }}
                                    className={`flex shrink-0 items-center gap-2 rounded-xl px-3 py-3 text-[10px] font-bold transition-all sm:px-4 sm:text-xs ${isActive
                                            ? "bg-[#076B15] text-white shadow-md"
                                            : "text-[#53645B] hover:bg-white hover:text-[#076B15]"
                                        }`}
                                >
                                    <span
                                        className={`h-2 w-2 shrink-0 rounded-full ${isActive
                                                ? "bg-[#C5E2A8]"
                                                : "bg-[#8BC66A]"
                                            }`}
                                    />

                                    {category.name}

                                    {isActive && (
                                        <ChevronRight size={13} />
                                    )}
                                </motion.button>
                            );
                        })}
                    </div>
                </div>

                <motion.div
                    key={selectedCategory}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-4 flex flex-wrap items-center justify-between gap-3"
                >
                    <p className="text-xs text-[#78827A]">
                        {activeCategory?.description ||
                            "Browse our complete range of industrial and automotive lubricants."}
                    </p>

                    <span className="text-[9px] font-bold uppercase tracking-[1px] text-[#076B15]">
                        Selected: {activeCategory?.name || "All Categories"}
                    </span>
                </motion.div>
            </div>
        </section>
    );
}
