
"use client";

import { useMemo, useState } from "react";
import { useParams, redirect } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Phone,
  MessageCircle,
  Download,
  ShieldCheck,
  Settings,
  Thermometer,
  Clock3,
  Layers,
  Tag,
  Droplet,
  FlaskConical,
  Package,
  ChartNoAxesColumnIncreasing,
  Star,
  Box,
  PhoneCall,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { brands } from "@/utils/data";

const WHATSAPP_NUMBER = "917982497500";

const tabs = [
  { id: "overview", name: "Overview", icon: Box },
  { id: "specifications", name: "Technical Specifications", icon: ChartNoAxesColumnIncreasing },
  { id: "applications", name: "Applications", icon: Layers },
  { id: "features", name: "Features & Benefits", icon: Star },
  { id: "packs", name: "Available Packs", icon: Package },
];

const benefits = [
  { icon: Settings, title: "High Load", subtitle: "Carrying Capacity" },
  { icon: ShieldCheck, title: "Excellent", subtitle: "Wear Protection" },
  { icon: Thermometer, title: "Thermal", subtitle: "Stability" },
  { icon: Clock3, title: "Longer", subtitle: "Equipment Life" },
];

const slugify = (value = "") =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params?.slug;

  const [activeTab, setActiveTab] = useState("overview");
  const [activeImage, setActiveImage] = useState(0);

  const allProducts = useMemo(
    () =>
      brands.flatMap((brand) =>
        (brand.categories || []).flatMap((category) =>
          (category.products || []).map((product) => ({
            ...product,
            brand: brand.name,
            brandImage: brand.image,
            category: category.name,
            categoryImage: category.image,
          }))
        )
      ),
    []
  );

  const product = allProducts.find(
    (item) => item.slug === slug
  );

  const relatedProducts = product
    ? allProducts
      .filter(
        (item) =>
          item.brand === product.brand &&
          item.category === product.category &&
          item.name !== product.name
      )
      .slice(0, 8)
    : [];

  if (!product) {
    redirect("/");
  }

  const productImage =
    product.image ||
    product.categoryImage ||
    product.brandImage ||
    "/products/6.webp";

  const gallery = [
    product.image,
    ...(Array.isArray(product.gallery) ? product.gallery : []),
  ].filter((image, index, array) => image && array.indexOf(image) === index);

  const images = gallery.length ? gallery : [productImage];

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello, I am interested in ${product.name} from ${product.brand}. Please share product details and quotation.`
  )}`;

  const specifications = [
    ["Brand", product.brand],
    ["Product", product.name],
    ["Category", product.category],
    ["Viscosity Grade", product.viscosity || "Please enquire"],
    ["Oil Type", product.oilType || "Industrial Lubricant"],
    ["Pack Size", product.packSize || "Available on request"],
  ];

  const overview = product.description ||
    `${product.name} is part of the ${product.brand} ${product.category} range. Contact our team for detailed product information, technical specifications and suitable applications.`;

  const applicationItems = product.applications || [
    "Industrial machinery",
    "Heavy-duty equipment",
    "Industrial operating systems",
    "General lubrication applications",
  ];

  const featureItems = product.features || [
    "Reliable lubrication performance",
    "Designed for industrial applications",
    "Helps protect equipment components",
    "Suitable product support and guidance",
  ];

  const tabContent = {
    overview: (
      <div className="grid gap-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-12">
        <div>
          <span className="text-[10px] font-extrabold tracking-[2px] text-[#076B15]">
            PRODUCT INFORMATION
          </span>
          <h2 className="mt-2 text-2xl font-extrabold text-[#153D43] sm:text-3xl">
            Product Overview
          </h2>
          <div className="mb-4 mt-2 h-1 w-14 rounded-full bg-[#8BC66A]" />

          <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-2 lg:gap-10">
            {/* Overview Text */}
            <p className="max-w-2xl text-sm leading-7 text-[#59665E]">
              {overview}
            </p>

            {/* Industrial Image */}
            <div className="group relative h-[100px] overflow-hidden rounded-2xl sm:h-[170px]">
              <img
                src="/product-overview.webp"
                alt="Industrial gears with golden lubricating oil"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#153D43]/30 to-transparent" />
            </div>
          </div>

        </div>

        <div className="overflow-hidden rounded-2xl border border-[#153D43]/10 bg-white">
          {specifications.map(([label, value], index) => (
            <div
              key={label}
              className={`grid grid-cols-2 text-xs sm:text-sm ${index !== specifications.length - 1
                ? "border-b border-[#153D43]/10"
                : ""
                }`}
            >
              <span className="bg-[#F1F5EF] px-4 py-3 font-bold text-[#153D43]">
                {label}
              </span>
              <span className="px-4 py-3 text-[#53645B]">
                {value}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),

    specifications: (
      <div>
        <h2 className="text-2xl font-extrabold text-[#153D43]">
          Technical Specifications
        </h2>
        <p className="mt-2 text-sm text-[#78827A]">
          Product specification details.
        </p>
        <div className="mt-6 overflow-hidden rounded-2xl border border-[#153D43]/10 bg-white">
          {specifications.map(([label, value], index) => (
            <div
              key={label}
              className={`grid grid-cols-2 text-xs sm:text-sm ${index !== specifications.length - 1
                ? "border-b border-[#153D43]/10"
                : ""
                }`}
            >
              <span className="bg-[#F1F5EF] px-4 py-4 font-bold text-[#153D43]">
                {label}
              </span>
              <span className="px-4 py-4 text-[#53645B]">
                {value}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),

    applications: (
      <div>
        <h2 className="text-2xl font-extrabold text-[#153D43]">
          Product Applications
        </h2>
        <p className="mt-2 text-sm text-[#78827A]">
          Application information for this product.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {applicationItems.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-3 rounded-xl border border-[#153D43]/10 bg-white p-5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF2E5] text-[#076B15]">
                <Settings size={19} />
              </span>
              <span className="text-sm font-bold text-[#153D43]">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),

    features: (
      <div>
        <h2 className="text-2xl font-extrabold text-[#153D43]">
          Features & Benefits
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {featureItems.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-3 rounded-xl border border-[#153D43]/10 bg-white p-5"
            >
              <ShieldCheck
                size={20}
                className="shrink-0 text-[#076B15]"
              />
              <span className="text-sm font-semibold leading-6 text-[#53645B]">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),

    packs: (
      <div>
        <h2 className="text-2xl font-extrabold text-[#153D43]">
          Available Pack Sizes
        </h2>
        <p className="mt-2 text-sm text-[#78827A]">
          Contact our team to confirm available packaging options.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {(product.packSizes || ["Available on request"]).map(
            (pack, index) => (
              <div
                key={index}
                className="rounded-2xl border border-[#153D43]/10 bg-white p-6 text-center"
              >
                <Package
                  size={27}
                  className="mx-auto text-[#076B15]"
                />
                <p className="mt-3 text-sm font-extrabold text-[#153D43]">
                  {pack}
                </p>
              </div>
            )
          )}
        </div>
      </div>
    ),
  };

  return (
    <main className="overflow-hidden bg-[#f3f2f1]">
      {/* PRODUCT BANNER */}
      <section className="relative flex min-h-[145px] items-center overflow-hidden bg-[#062D27] sm:min-h-[250px]">
        <div className="absolute inset-0 bg-[url('/product-banner.webp')] bg-cover bg-center opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#062D27] via-[#062D27]/20 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-[1450px] px-5 pt-20 sm:px-8 lg:px-12">
          <div className="mb-5 flex flex-wrap items-center gap-2 text-[10px] font-medium text-white/75 sm:text-xs">
            <Link href="/" className="hover:text-[#8BC66A]">Home</Link>
            <ChevronRight size={12} />
            <Link href="/our-products" className="hover:text-[#8BC66A]">Products</Link>
            <ChevronRight size={12} />
            <span>{product.category}</span>
            <ChevronRight size={12} />
            <span className="font-bold text-white">{product.name}</span>
          </div>

          <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
            Product <span className="text-[#8BC66A]">Details</span>
          </h1>
        </div>
      </section>

      {/* MAIN PRODUCT AREA */}
      <section className="relative mx-auto max-w-[1450px] px-4 py-8 sm:px-8 sm:py-12 lg:px-12">
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-12">

          {/* PRODUCT GALLERY */}
          <div className="grid grid-cols-[54px_1fr] items-center gap-3 sm:grid-cols-[70px_1fr] sm:gap-5">

            <div className="flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setActiveImage((current) =>
                    (current - 1 + images.length) % images.length
                  )
                }
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#153D43]/10 bg-white text-[#153D43] shadow-sm"
                aria-label="Previous product image"
              >
                <ChevronLeft size={17} />
              </button>

              {images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={`flex h-[58px] w-[54px] items-center justify-center overflow-hidden rounded-xl border bg-white p-1 transition sm:h-[76px] sm:w-[70px] ${activeImage === index
                    ? "border-[#076B15] ring-2 ring-[#8BC66A]/30"
                    : "border-[#153D43]/10"
                    }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} view ${index + 1}`}
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}

              <button
                type="button"
                onClick={() =>
                  setActiveImage((current) =>
                    (current + 1) % images.length
                  )
                }
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#153D43]/10 bg-white text-[#153D43] shadow-sm"
                aria-label="Next product image"
              >
                <ChevronDown size={17} />
              </button>
            </div>

            <motion.div
              layout
              className="group relative flex min-h-[330px] items-center justify-center overflow-hidden rounded-3xl bg-[#F0F3ED] p-5 sm:min-h-[470px] sm:p-10"
            >
              <div className="absolute left-1/2 top-1/2 h-[75%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#DCEAD7]" />
              <div className="absolute left-1/2 top-1/2 h-[55%] w-[55%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#8BC66A]/40" />

              <AnimatePresence mode="wait">
                <motion.img
                  key={images[activeImage]}
                  src={images[activeImage]}
                  alt={product.name}
                  initial={{ opacity: 0, scale: 0.88, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -10 }}
                  transition={{ duration: 0.45 }}
                  className="relative z-10 max-h-[390px] w-full object-contain drop-shadow-[0_25px_25px_rgba(0,0,0,0.15)]"
                />
              </AnimatePresence>

              <div className="absolute bottom-4 right-4 rounded-full bg-white/90 px-3 py-2 text-[9px] font-bold text-[#153D43] shadow-sm">
                {activeImage + 1} / {images.length}
              </div>
            </motion.div>
          </div>

          {/* PRODUCT INFORMATION */}
          <div>
            <div className="mb-4 flex items-center gap-1">
              {product.brandImage && (
                <img
                  src={product.brandImage}
                  alt={product.brand}
                  className="h-11 max-w-[145px] object-contain"
                />
              )}
              <span className="text-lg font-extrabold text-[#075A35]">
                {product.brand}
              </span>
            </div>

            <span className="inline-flex rounded-full bg-[#E6F0D9] px-4 py-2 text-[10px] font-bold text-[#315C25] sm:text-xs">
              {product.category}
            </span>

            <h2 className="mt-2 text-3xl font-black leading-tight text-[#111C1A] sm:text-4xl lg:text-5xl">
              {product.name}
            </h2>

            <h3 className="mt-2 text-base font-semibold text-[#3D4943] sm:text-lg">
              High-Performance {product.category}
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#59665E]">
              {overview}
            </p>

            {/* BENEFITS */}
            <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={benefit.title}
                    className="flex min-h-[100px] flex-col items-center justify-center rounded-xl border border-[#153D43]/10 bg-[#F6F8F3] px-2 py-4 text-center transition hover:border-[#8BC66A] hover:bg-[#EDF5E8]"
                  >
                    <Icon
                      size={27}
                      strokeWidth={1.8}
                      className="mb-2 text-[#076B15]"
                    />
                    <span className="text-[10px] font-extrabold text-[#153D43]">
                      {benefit.title}
                    </span>
                    <span className="mt-0.5 text-[9px] text-[#59665E]">
                      {benefit.subtitle}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* CTA BUTTONS */}
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={`tel:${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#076B15] px-5 text-xs font-bold text-white! shadow-lg shadow-[#076B15]/15 transition hover:-translate-y-1 hover:bg-[#064D11]"
              >
                <PhoneCall size={16} />
                Get a Quote
              </a>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-[#076B15] px-4 text-xs font-bold text-[#076B15]! transition hover:bg-[#076B15] hover:text-white!"
              >
                <FaWhatsapp size={20} />
                Enquire on WhatsApp
              </a>

              <a
                href={product.tds || "#"}
                target={product.tds ? "_blank" : undefined}
                rel="noopener noreferrer"
                onClick={(event) => {
                  if (!product.tds) {
                    event.preventDefault();
                    window.location.href = whatsappLink;
                  }
                }}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#153D43]/20 bg-white px-4 text-xs font-bold text-[#153D43] transition hover:border-[#076B15] hover:text-[#076B15]"
              >
                <Download size={16} />
                Download TDS
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT TABS */}
      <section className="mx-auto max-w-[1450px] px-4 pb-2 sm:px-8 lg:px-12">
        <div className="sticky top-0 z-30 overflow-x-auto rounded-2xl border border-[#153D43]/10 bg-white/95 p-1.5 shadow-[0_8px_25px_rgba(21,61,67,0.06)] backdrop-blur-lg">
          <div className="flex min-w-max items-center justify-between gap-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 rounded-xl px-4 py-3 text-[10px] font-bold transition-all sm:px-6 sm:text-xs ${active
                    ? "bg-[#076B15] text-white shadow-md"
                    : "text-[#53645B] hover:bg-[#F1F5EF] hover:text-[#076B15]"
                    }`}
                >
                  <Icon size={15} />
                  {tab.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="min-h-[260px] py-9 sm:py-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="bg-white p-4 rounded-2xl"
            >
              {tabContent[activeTab]}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* RELATED PRODUCTS */}
      {relatedProducts.length > 0 && (
        <section className="relative overflow-hidden bg-[#EDF5EC] py-10 sm:py-12">
          <div className="mx-auto max-w-[1450px] px-4 sm:px-8 lg:px-12">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <span className="text-[10px] font-extrabold tracking-[2px] text-[#076B15]">
                  YOU MAY ALSO LIKE
                </span>
                <h2 className="mt-2 text-2xl font-extrabold text-[#153D43] sm:text-3xl">
                  Related <span className="text-[#076B15]">Products</span>
                </h2>
              </div>

              <Link
                href="/our-products"
                className="flex shrink-0 items-center gap-2 text-xs font-bold text-[#076B15]"
              >
                View All Products
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
              {relatedProducts.slice(0, 4).map((item) => (
                <Link
                  key={`${item.brand}-${item.name}`}
                  href={`/products/${slugify(item.name)}`}
                  className="group overflow-hidden rounded-2xl border border-[#153D43]/10 bg-white p-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#8BC66A] hover:shadow-xl sm:p-5"
                >
                  <div className="flex h-32 items-center justify-center rounded-xl bg-[#F5F7F2] p-3 sm:h-40">
                    <img
                      src={
                        item.image ||
                        item.categoryImage ||
                        item.brandImage ||
                        "/products/6.webp"
                      }
                      alt={item.name}
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  <div className="mt-4 flex items-center gap-2">
                    {item.brandImage && (
                      <img
                        src={item.brandImage}
                        alt=""
                        className="h-6 w-6 object-contain"
                      />
                    )}
                    <span className="text-[10px] font-bold text-[#075A35]">
                      {item.brand}
                    </span>
                  </div>

                  <h3 className="mt-2 text-xs font-extrabold text-[#153D43] sm:text-sm">
                    {item.name}
                  </h3>

                  <p className="mt-1 text-[10px] text-[#78827A]">
                    {item.category}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-white px-4 pt-8 pb-4 sm:px-8 lg:px-12">

        <div className="mx-auto mb-4 max-w-[1450px]">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="mb-2 inline-flex items-center gap-2 text-[10px] font-extrabold tracking-[2.5px] text-[#076B15]">
                <span className="h-[2px] w-7 bg-[#8BC66A]" />
                WE'RE HERE TO HELP
              </span>

              <h3 className="text-2xl font-extrabold tracking-tight text-[#153D43] sm:text-3xl lg:text-4xl">
                Get In <span className="text-[#076B15]">Touch With Us.</span>
              </h3>
            </div>

            <span className="hidden items-center gap-2 pb-1 text-xs font-semibold text-[#076B15] sm:flex">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#8BC66A]" />
              Quick Product Enquiry
            </span>
          </div>
        </div>

        <div className="mx-auto max-w-[1450px]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              // Connect your form submission API here
            }}
            className="grid grid-cols-1 gap-3 rounded-2xl border border-[#153D43]/10 bg-white p-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.2fr_1.5fr_auto] lg:items-center lg:p-5"
          >
            <input
              type="text"
              placeholder="Your Name"
              required
              className="h-12 min-w-0 rounded-lg border border-[#153D43]/10 bg-[#F8FAF7] px-4 text-xs text-[#153D43] outline-none transition placeholder:text-[#849087] focus:border-[#076B15]"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              required
              className="h-12 min-w-0 rounded-lg border border-[#153D43]/10 bg-[#F8FAF7] px-4 text-xs text-[#153D43] outline-none transition placeholder:text-[#849087] focus:border-[#076B15]"
            />

            <input
              type="email"
              placeholder="Email Address"
              required
              className="h-12 min-w-0 rounded-lg border border-[#153D43]/10 bg-[#F8FAF7] px-4 text-xs text-[#153D43] outline-none transition placeholder:text-[#849087] focus:border-[#076B15]"
            />

            <input
              type="text"
              placeholder="Your Message"
              required
              className="h-12 min-w-0 rounded-lg border border-[#153D43]/10 bg-[#F8FAF7] px-4 text-xs text-[#153D43] outline-none transition placeholder:text-[#849087] focus:border-[#076B15]"
            />

            <button
              type="submit"
              className="flex h-12 items-center justify-center gap-2 rounded-lg bg-[#076B15] px-6 text-xs font-bold text-white transition-all hover:bg-[#153D43]"
            >
              Send Enquiry
              <ArrowRight size={15} />
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
