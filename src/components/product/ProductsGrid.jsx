
"use client";

import { useMemo, useState } from "react";
import { MessageCircle, X, ArrowUpRight, ShieldCheck, Gauge, Award } from "lucide-react";
import { brands } from "@/utils/data";
import { FaWhatsapp } from "react-icons/fa";

const WHATSAPP_NUMBER = "919999999999"; // Replace with your WhatsApp number

const STATIC_SPECS = [
    { icon: ShieldCheck, label: "Quality Assured", value: "Premium Grade" },
    { icon: Gauge, label: "Performance", value: "High Efficiency" },
    { icon: Award, label: "Application", value: "Industrial Use" },
];

const CATEGORY_ALIASES = {
    gear: ["industrial gear oil"],
    turbine: ["turbine oil"],
    hydraulic: ["hydraulic & circulating oil", "hydraulic and circulating oil"],
    antiwear: ["anti-wear hydraulic oil", "anti wear hydraulic oil"],
    compressor: ["compressor oil"],
    toolway: ["tool way oil", "toolway oil"],
    cutting: ["cutting oil"],
    greases: ["greases", "grease"],
    automotive: ["automotive grease"],
};

const normalizeCategory = (value = "") =>
    value.toLowerCase().replace(/[^a-z0-9]/g, "");

export default function ProductsGrid({
    selectedBrand = "All",
    selectedCategory = "all",
    resetFilters,
}) {
    const [selectedProduct, setSelectedProduct] = useState(null);

    const products = useMemo(() => {
        return brands.flatMap((brand) =>
            (brand.categories || []).flatMap((category) =>
                (category.products || []).map((product) => ({
                    ...product,
                    brand: brand.name,
                    brandImage: brand.image,
                    category: category.name,
                    categoryImage: category.image,
                }))
            )
        );
    }, []);

    const filteredProducts = useMemo(() => {
        return products.filter((product) => {
            const brandMatch =
                selectedBrand === "All" ||
                product.brand === selectedBrand;

            const categoryMatch =
                selectedCategory === "all" ||
                (CATEGORY_ALIASES[selectedCategory] || []).some(
                    (name) =>
                        normalizeCategory(name) ===
                        normalizeCategory(product.category)
                );

            return brandMatch && categoryMatch;
        });
    }, [products, selectedBrand, selectedCategory]);

    const getProductImage = (product) => product.image || product.categoryImage || product.brandImage || "/products/6.webp";

    const getWhatsAppLink = (product) => {
        const message = `Hello, I am interested in ${product.name} from ${product.brand}. Please share more details.`;
        return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    };

    return (
        <section className="relative overflow-hidden bg-[#FDFCFA] py-5">
            <div className="mx-auto max-w-[1450px] px-4 sm:px-6 lg:px-10">
                {/* Product Count */}
                <div className="mb-6 flex items-center justify-between border-b border-[#153D43]/10 pb-4">
                    <p className="text-sm font-bold text-[#153D43]">
                        All Products
                    </p>
                    <span className="text-xs font-semibold text-[#78827A]">
                        {filteredProducts.length} Products
                    </span>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
                    {filteredProducts.map((product, index) => (

                        <article
                            key={`${product.brand}-${product.category}-${product.name}-${index}`}
                            className="group relative isolate aspect-[4/4] min-w-0 overflow-hidden rounded-2xl bg-[#153D43] shadow-md transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
                        >
                            {/* Full Background Product Image */}
                            {getProductImage(product) ? (
                                <img
                                    src={getProductImage(product)}
                                    alt={product.name}
                                    loading="lazy"
                                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            ) : (
                                <div className="absolute inset-0 flex items-center justify-center bg-[#E9EEE7]">
                                    <span className="text-xs font-semibold text-[#153D43]">
                                        Product Image
                                    </span>
                                </div>
                            )}

                            {/* Dark Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-black/10 to-black/5" />

                            {/* Brand Label */}
                            <div className="absolute left-3 top-3">
                                <span className="rounded-full bg-white/90 px-2.5 py-1 text-[8px] font-bold uppercase tracking-wider text-[#153D43] backdrop-blur-sm sm:text-[9px]">
                                    {product.brand}
                                </span>
                            </div>

                            {/* Bottom Content */}
                            <div className="absolute inset-x-0 bottom-0 p-3 text-white sm:p-4">
                                {/* Product Name */}
                                <div className="mb-1 flex items-center gap-1">
                                    <h3 className="line-clamp-2 text-sm font-extrabold leading-tight sm:text-base">
                                        {product.name}
                                    </h3>
                                    <span className="shrink-0 text-[#8BC66A]">
                                        <ShieldCheck size={14} />
                                    </span>
                                </div>

                                {/* Three Stats */}
                                <div className="my-2 grid grid-cols-3 border-y border-white/25 py-1">
                                    <div className="border-r border-white/20 pr-1">
                                        <p className="text-xs font-extrabold sm:text-sm">4.1★</p>
                                        <p className="text-[8px] text-white/95 sm:text-[9px]">
                                            Quality
                                        </p>
                                    </div>

                                    <div className="border-r border-white/20 px-2">
                                        <p className="text-xs font-extrabold sm:text-sm">100%</p>
                                        <p className="text-[8px] text-white/95 sm:text-[9px]">
                                            Performance
                                        </p>
                                    </div>

                                    <div className="pl-2">
                                        <p className="text-xs font-extrabold sm:text-sm">Pro</p>
                                        <p className="text-[8px] text-white/95 sm:text-[9px]">
                                            Grade
                                        </p>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setSelectedProduct(product)}
                                        className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full bg-white px-2 text-[9px] font-bold text-[#153D43] transition-all hover:bg-[#8BC66A] sm:text-[10px]"
                                    >
                                        <span>View Product</span>
                                        <ArrowUpRight size={13} />
                                    </button>

                                    <a
                                        href={getWhatsAppLink(product)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`WhatsApp enquiry for ${product.name}`}
                                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white backdrop-blur-md transition-all hover:border-[#25D366] hover:bg-[#25D366]"
                                    >
                                        <FaWhatsapp size={17} />
                                    </a>
                                </div>
                            </div>
                        </article>

                    ))}
                </div>

                {filteredProducts.length === 0 && (
                    <div className="py-16 text-center">
                        <h3 className="text-lg font-extrabold text-[#153D43]">
                            No Products Found
                        </h3>

                        <p className="mt-2 text-sm text-[#78827A]">
                            No products match the selected brand and category.
                        </p>

                        <button
                            type="button"
                            onClick={() => {
                                onClick = { resetFilters }
                            }}
                            className="mt-5 rounded-full bg-[#076B15] px-6 py-3 text-xs font-bold text-white"
                        >
                            Reset Filters
                        </button>
                    </div>
                )}
            </div>

            {/* Product View Popup */}
            {selectedProduct && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-[#102B2B]/70 p-4 backdrop-blur-sm"
                    onClick={() => setSelectedProduct(null)}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-label={selectedProduct.name}
                        className="relative w-full max-w-[750px] overflow-hidden rounded-3xl bg-[#FDFCFA] shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            onClick={() => setSelectedProduct(null)}
                            aria-label="Close product details"
                            className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#153D43] shadow-md hover:bg-[#153D43] hover:text-white"
                        >
                            <X size={18} />
                        </button>

                        <div className="grid sm:grid-cols-2">
                            <div className="flex min-h-[240px] items-center justify-center bg-[#F1F4ED] p-8 sm:min-h-[380px]">
                                {getProductImage(selectedProduct) && (
                                    <img
                                        src={getProductImage(selectedProduct)}
                                        alt={selectedProduct.name}
                                        className="max-h-[300px] w-full object-contain"
                                    />
                                )}
                            </div>

                            <div className="flex flex-col justify-center p-6 sm:p-9">
                                <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#076B15]">
                                    {selectedProduct.brand}
                                </span>

                                <h3 className="mt-3 text-2xl font-extrabold text-[#153D43]">
                                    {selectedProduct.name}
                                </h3>

                                <p className="mt-3 text-xs leading-6 text-[#78827A]">
                                    {selectedProduct.category}
                                </p>

                                <div className="my-6 space-y-3 border-y border-[#153D43]/10 py-5">
                                    {STATIC_SPECS.map((spec) => {
                                        const Icon = spec.icon;
                                        return (
                                            <div key={spec.label} className="flex items-center gap-3">
                                                <Icon size={17} className="text-[#076B15]" />
                                                <div>
                                                    <p className="text-[10px] text-[#78827A]">
                                                        {spec.label}
                                                    </p>
                                                    <p className="text-xs font-bold text-[#153D43]">
                                                        {spec.value}
                                                    </p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                <a
                                    href={getWhatsAppLink(selectedProduct)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-2 rounded-full bg-[#076B15] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#153D43]"
                                >
                                    <MessageCircle size={17} />
                                    Enquire on WhatsApp
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
