"use client";

import { useState } from "react";
import { useParams, redirect } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight, ChevronRight, ChevronLeft, ChevronDown, Download, ShieldCheck,
  Settings, Thermometer, Clock3, Layers, Package, ChartNoAxesColumnIncreasing,
  Star, Box, PhoneCall,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { brands } from "@/utils/data";

const WHATSAPP_NUMBER = "917982497500";
const FALLBACK_IMAGE = "/products/6.webp";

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

const allProducts = brands.flatMap((brand) =>
  brand.categories.flatMap((category) =>
    category.products.map((product) => ({
      ...product,
      brand: brand.name,
      brandImage: brand.image,
      category: category.name,
      categoryImage: category.image,
    }))
  )
);

const pickImage = (item) =>
  item.image || item.categoryImage || item.brandImage || FALLBACK_IMAGE;

const inputClass =
  "h-12 min-w-0 rounded-lg border border-[#153D43]/10 bg-[#F8FAF7] px-4 text-xs text-[#153D43] outline-none transition placeholder:text-[#849087] focus:border-[#076B15]";

function Heading({ title, note }) {
  return (
    <>
      <h2 className="text-2xl font-extrabold text-[#153D43]">{title}</h2>
      {note && <p className="mt-2 text-sm text-[#78827A]">{note}</p>}
    </>
  );
}

function SpecTable({ rows }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#153D43]/10 bg-white">
      {rows.map(([label, value]) => (
        <div key={label} className="grid grid-cols-2 border-b border-[#153D43]/10 text-xs last:border-b-0 sm:text-sm">
          <span className="bg-[#F1F5EF] px-4 py-3 font-bold text-[#153D43]">{label}</span>
          <span className="px-4 py-3 text-[#53645B]">{value}</span>
        </div>
      ))}
    </div>
  );
}

export default function ProductDetail() {
  const { slug } = useParams();
  const [activeTab, setActiveTab] = useState("overview");
  const [activeImage, setActiveImage] = useState(0);
  const [picked, setPicked] = useState(null);

  const product = allProducts.find(
    (item) => item.slug === slug || item.variants.some((v) => v.slug === slug)
  );

  if (!product) redirect("/");

  const variant =
    product.variants.find((v) => v.slug === picked) ||
    product.variants.find((v) => v.slug === slug) ||
    product.variants[0];

  const relatedProducts = allProducts
    .filter((i) => i.brand === product.brand && i.slug !== product.slug)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, 4);

  const images = product.images?.length ? product.images : [pickImage(product)];
  const step = (by) =>
    setActiveImage((current) => (current + by + images.length) % images.length);

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hello, I am interested in ${variant.name} from ${product.brand}. Please share product details and quotation.`
  )}`;

  const specifications = [
    ["Brand", product.brand],
    ["Product", variant.name],
    ["Category", product.category],
    [product.gradeLabel, variant.grade],
    ["Oil Type", product.oilType],
    ["Pack Size", product.packSize],
  ];

  const tabContent = {
    overview: (
      <div className="grid gap-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-12">
        <div>
          <span className="text-[10px] font-extrabold tracking-[2px] text-[#076B15]">PRODUCT INFORMATION</span>
          <h2 className="mt-2 text-2xl font-extrabold text-[#153D43] sm:text-3xl">Product Overview</h2>
          <div className="mb-4 mt-2 h-1 w-14 rounded-full bg-[#8BC66A]" />
          <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-2 lg:gap-10">
            <p className="max-w-2xl text-sm leading-7 text-[#59665E]">{product.description}</p>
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
        <SpecTable rows={specifications} />
      </div>
    ),
    specifications: (
      <div>
        <Heading title="Technical Specifications" note="Product specification details." />
        <div className="mt-6"><SpecTable rows={specifications} /></div>
      </div>
    ),
    applications: (
      <div>
        <Heading title="Product Applications" note="Application information for this product." />
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {product.applications.map((item) => (
            <div key={item} className="flex items-center gap-3 rounded-xl border border-[#153D43]/10 bg-white p-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF2E5] text-[#076B15]">
                <Settings size={19} />
              </span>
              <span className="text-sm font-bold text-[#153D43]">{item}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    features: (
      <div>
        <Heading title="Features & Benefits" />
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {product.features.map((item) => (
            <div key={item} className="flex items-start gap-3 rounded-xl border border-[#153D43]/10 bg-white p-5">
              <ShieldCheck size={20} className="shrink-0 text-[#076B15]" />
              <span className="text-sm font-semibold leading-6 text-[#53645B]">{item}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    packs: (
      <div>
        <Heading title="Available Pack Sizes" note="Contact our team to confirm available packaging options." />
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {product.packSizes.map((pack) => (
            <div key={pack} className="rounded-2xl border border-[#153D43]/10 bg-white p-6 text-center">
              <Package size={27} className="mx-auto text-[#076B15]" />
              <p className="mt-3 text-sm font-extrabold text-[#153D43]">{pack}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  };

  const arrowClass =
    "flex h-8 w-8 items-center justify-center rounded-full border border-[#153D43]/10 bg-white text-[#153D43] shadow-sm";

  return (
    <main className="overflow-clip bg-[#f3f2f1]">
      {/* BANNER */}
      <section className="relative flex min-h-[145px] items-center overflow-hidden bg-[#062D27] sm:min-h-[250px]">
        <div className="absolute inset-0 bg-[url('/product-banner.webp')] bg-cover bg-center opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#062D27] via-[#062D27]/20 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-[1450px] px-5 pt-22 pb-5 sm:px-8 lg:px-12">
          <div className="mb-5 flex flex-wrap items-center gap-2 text-[10px] font-medium text-white/75 sm:text-xs">
            <Link href="/" className="hover:text-[#8BC66A]">Home</Link>
            <ChevronRight size={12} />
            <Link href="/our-products" className="hover:text-[#8BC66A]">Products</Link>
            <ChevronRight size={12} />
            <span>{product.category}</span>
            <ChevronRight size={12} />
            <span className="font-bold text-white">{product.name}</span>
          </div>
          <p className="text-3xl font-extrabold text-white sm:text-4xl">
            Product <span className="text-[#8BC66A]">Details</span>
          </p>
        </div>
      </section>

      {/* PRODUCT */}
      <section className="relative mx-auto max-w-[1450px] px-4 py-8 sm:px-8 sm:py-12 lg:px-12">
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-12">
          <div className="grid grid-cols-[54px_1fr] items-center gap-3 sm:grid-cols-[70px_1fr] sm:gap-5">
            <div className="flex flex-col items-center gap-3">
              <button type="button" onClick={() => step(-1)} className={arrowClass} aria-label="Previous product image">
                <ChevronLeft size={17} />
              </button>
              {images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={`flex h-[58px] w-[54px] items-center justify-center overflow-hidden rounded-xl border bg-white p-1 transition sm:h-[76px] sm:w-[70px] ${activeImage === index ? "border-[#076B15] ring-2 ring-[#8BC66A]/30" : "border-[#153D43]/10"}`}
                >
                  <img src={image} alt={`${product.name} view ${index + 1}`} className="h-full w-full object-contain" />
                </button>
              ))}
              <button type="button" onClick={() => step(1)} className={arrowClass} aria-label="Next product image">
                <ChevronDown size={17} />
              </button>
            </div>

            <motion.div layout className="group relative flex min-h-[330px] items-center justify-center overflow-hidden rounded-3xl bg-[#F0F3ED] p-5 sm:min-h-[470px] sm:p-10">
              <div className="absolute left-1/2 top-1/2 h-[75%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#DCEAD7]" />
              <div className="absolute left-1/2 top-1/2 h-[55%] w-[55%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#8BC66A]/40" />
              <AnimatePresence mode="wait">
                <motion.img
                  key={images[activeImage]}
                  src={images[activeImage]}
                  alt={variant.name}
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

          <div>
            <div className="mb-4 flex items-center gap-1">
              <img src={product.brandImage} alt={product.brand} className="h-11 max-w-[145px] object-contain" />
              <span className="text-lg font-extrabold text-[#075A35]">{product.brand}</span>
            </div>
            <span className="inline-flex rounded-full bg-[#E6F0D9] px-4 py-2 text-[10px] font-bold text-[#315C25] sm:text-xs">
              {product.category}
            </span>
            <h1 className="mt-2 text-3xl font-black leading-tight text-[#111C1A] sm:text-4xl lg:text-5xl">{product.name}</h1>
            <h2 className="mt-2 text-base font-semibold text-[#3D4943] sm:text-lg">{product.oilType}</h2>
            <p className="mt-2 text-sm leading-6 text-[#59665E]">{product.description}</p>

            {/* VARIANTS */}
            <div className="mt-5">
              <p className="mb-2 text-xs font-bold text-[#153D43]">Select Variant</p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v) => (
                  <button
                    key={v.slug}
                    type="button"
                    onClick={() => setPicked(v.slug)}
                    aria-pressed={v.slug === variant.slug}
                    className={`rounded-lg border px-1 sm:px-4 py-2 text-[12px]! sm:text-xs! font-bold transition ${v.slug === variant.slug ? "border-[#076B15] bg-[#076B15] text-white" : "border-[#153D43]/20 bg-white text-[#153D43] hover:border-[#076B15]"}`}
                  >
                    {v.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
              {benefits.map(({ icon: Icon, title, subtitle }) => (
                <div key={title} className="flex min-h-[100px] flex-col items-center justify-center rounded-xl border border-[#153D43]/10 bg-[#F6F8F3] px-2 py-4 text-center transition hover:border-[#8BC66A] hover:bg-[#EDF5E8]">
                  <Icon size={27} strokeWidth={1.8} className="mb-2 text-[#076B15]" />
                  <span className="text-[10px] font-extrabold text-[#153D43]">{title}</span>
                  <span className="mt-0.5 text-[9px] text-[#59665E]">{subtitle}</span>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <a href={`tel:+${WHATSAPP_NUMBER}`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#076B15] px-5 text-xs font-bold text-white! shadow-lg shadow-[#076B15]/15 transition hover:-translate-y-1 hover:bg-[#064D11]">
                <PhoneCall size={16} /> Get a Quote
              </a>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border-2 border-[#076B15] px-4 text-xs font-bold text-[#076B15]! transition hover:bg-[#076B15] hover:text-white!">
                <FaWhatsapp size={20} /> Enquire on WhatsApp
              </a>

              <a href={product.tds || whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex flex-1 min-h-12 items-center justify-center gap-2 rounded-xl border border-[#153D43]/20 bg-white px-4 text-xs font-bold text-[#153D43] transition hover:border-[#076B15] hover:text-[#076B15]">
                <Download size={16} /> {product.tds ? "Download TDS" : "Request TDS"}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* TABS */}
      <section className="mx-auto max-w-[1450px] px-4 pb-2 sm:px-8 lg:px-12">
        <div className="sticky top-0 z-30 overflow-x-auto rounded-2xl border border-[#153D43]/10 bg-white/95 p-1.5 shadow-[0_8px_25px_rgba(21,61,67,0.06)] backdrop-blur-lg">
          <div className="flex min-w-max items-center justify-between gap-1">
            {tabs.map(({ id, name, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2 rounded-xl px-4 py-3 text-[10px] font-bold transition-all sm:px-6 sm:text-xs ${activeTab === id ? "bg-[#076B15] text-white shadow-md" : "text-[#53645B] hover:bg-[#F1F5EF] hover:text-[#076B15]"}`}
              >
                <Icon size={15} /> {name}
              </button>
            ))}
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
              className="rounded-2xl bg-white p-4"
            >
              {tabContent[activeTab]}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* RELATED */}
      <section className="bg-[#EDF5EC] py-10 sm:py-12">
        <div className="mx-auto max-w-[1450px] px-4 sm:px-8 lg:px-12">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <span className="text-[10px] font-extrabold tracking-[2px] text-[#076B15]">YOU MAY ALSO LIKE</span>
              <h2 className="mt-2 text-2xl font-extrabold text-[#153D43] sm:text-3xl">
                Related <span className="text-[#076B15]">Products</span>
              </h2>
            </div>
            <Link href="/our-products" className="flex shrink-0 items-center gap-2 text-xs font-bold text-[#076B15]">
              View All Products <ArrowRight size={15} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <Link key={item.slug} href={`/products/${item.slug}`} className="group overflow-hidden rounded-2xl border border-[#153D43]/10 bg-white p-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#8BC66A] hover:shadow-xl sm:p-5">
                <div className="flex h-32 items-center justify-center rounded-xl bg-[#F5F7F2] p-3 sm:h-40">
                  <img src={pickImage(item)} alt={item.name} className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110" />
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <img src={item.brandImage} alt="" className="h-6 w-6 object-contain" />
                  <span className="text-[10px] font-bold text-[#075A35]">{item.brand}</span>
                </div>
                <h3 className="mt-2 text-xs font-extrabold text-[#153D43] sm:text-sm">{item.name}</h3>
                <p className="mt-1 text-[10px] text-[#78827A]">
                  {item.variants.length} {item.variants.length > 1 ? "variants" : "variant"}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ENQUIRY */}
      <section className="bg-white px-4 pb-4 pt-8 sm:px-8 lg:px-12">
        <div className="mx-auto mb-4 max-w-[1450px]">
          <span className="mb-2 inline-flex items-center gap-2 text-[10px] font-extrabold tracking-[2.5px] text-[#076B15]">
            <span className="h-[2px] w-7 bg-[#8BC66A]" /> WE’RE HERE TO HELP
          </span>
          <h3 className="text-2xl font-extrabold tracking-tight text-[#153D43] sm:text-3xl lg:text-4xl">
            Get In <span className="text-[#076B15]">Touch With Us.</span>
          </h3>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            const text = `Enquiry for ${variant.name} (${product.brand})\nName: ${f.get("name")}\nPhone: ${f.get("phone")}\nEmail: ${f.get("email")}\nMessage: ${f.get("message")}`;
            window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
          }}
          className="mx-auto grid max-w-[1450px] grid-cols-1 gap-3 rounded-2xl border border-[#153D43]/10 bg-white p-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.2fr_1.5fr_auto] lg:items-center lg:p-5"
        >
          <input name="name" type="text" placeholder="Your Name" required className={inputClass} />
          <input name="phone" type="tel" placeholder="Phone Number" required className={inputClass} />
          <input name="email" type="email" placeholder="Email Address" required className={inputClass} />
          <input name="message" type="text" placeholder="Your Message" required className={inputClass} />
          <button type="submit" className="flex h-12 items-center justify-center gap-2 rounded-lg bg-[#076B15] px-6 text-xs font-bold text-white transition-all hover:bg-[#153D43]">
            Send on WhatsApp <ArrowRight size={15} />
          </button>
        </form>
      </section>
    </main>
  );
}