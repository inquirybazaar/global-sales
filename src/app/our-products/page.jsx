
"use client";

import { useState } from "react";
import BrandOrbit from "@/components/product/BrandOrbit";
import CategoryFilter from "@/components/product/CategoryFilter";
import ProductsGrid from "@/components/product/ProductsGrid";
import ProductsHero from "@/components/product/ProductsHero";

export default function Page() {
    const [selectedBrand, setSelectedBrand] = useState("All");
    const [selectedCategory, setSelectedCategory] = useState("all");
    const resetFilters = () => {
        setSelectedBrand("All");
        setSelectedCategory("all");
    };
    return (
        <>
            <ProductsHero />

            <BrandOrbit
                selectedBrand={selectedBrand}
                onSelect={setSelectedBrand}
            />

            <CategoryFilter
                selectedCategory={selectedCategory}
                onSelect={setSelectedCategory}
            />

            <ProductsGrid
                selectedBrand={selectedBrand}
                selectedCategory={selectedCategory}
                resetFilters={resetFilters}
            />
        </>
    );
}
