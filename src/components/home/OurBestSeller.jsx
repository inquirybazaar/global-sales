"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y } from "swiper/modules";
import "swiper/css";

const products = [
    { name: "Gulf Lubricant", model: "HD 100", brand: "Gulf", slug: "gulf", image: "/products/1.webp", tint: "#FBE3D2", accent: "#F47735", series: "HD", grades: [100, 150, 220, 320, 460, 680] },
    { name: "Parthan", model: "EP 100", brand: "HPCL", slug: "hpcl", image: "/products/2.webp", tint: "#DCE9E9", accent: "#0E4A63", series: "EP", grades: [100, 150, 220, 320, 460, 680] },
    { name: "Servomesh", model: "SP 100", brand: "Indian Oil", slug: "indian-oil", image: "/products/3.webp", tint: "#E7EEDC", accent: "#076B15", series: "SP", grades: [100, 150, 220, 320, 460, 680] },
    { name: "Alpha", model: "SP 100", brand: "Castrol", slug: "castrol", image: "/products/4.webp", tint: "#F8DEDF", accent: "#F04450", series: "SP", grades: [100, 150, 220, 320, 460, 680] },
    { name: "Appreslube", model: "100", brand: "Veedol", slug: "veedol", image: "/products/5.webp", tint: "#F6E8CC", accent: "#C88413", series: "", grades: [100, 160, 220, 320, 460, 680] },
    { name: "Protomac", model: "SP 100", brand: "Balmer Lawrie", slug: "balmer-lawrie", image: "/products/6.webp", tint: "#E2E8ED", accent: "#526272", series: "SP", grades: [100, 150, 220, 320, 460, 680] },
];

const arrowClass =
    "grid h-12 w-12 place-items-center rounded-full border border-[#153D43]/25 transition-colors hover:bg-[#153D43] hover:text-white";

// Open card text fades up one block at a time
const list = {
    hidden: {},
    show: { transition: { delayChildren: 0.25, staggerChildren: 0.09 } },
    exit: { opacity: 0, transition: { duration: 0.15 } },
};
const item = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const GAP = 12;
const DURATION = 700; // keep in step with duration-700 below

export default function BestSeller() {
    const [active, setActive] = useState(0);
    const swiper = useRef(null);

    // Move the track while the cards resize, using their final widths
    useEffect(() => {
        const s = swiper.current;
        if (!s) return;
        const closed = window.innerWidth >= 768 ? 220 : 190;
        const opened = window.innerWidth >= 640 ? 600 : s.width * 0.88;
        const total = (products.length - 1) * (closed + GAP) + opened;
        const x = Math.min(active * (closed + GAP), Math.max(0, total - s.width));
        s.translateTo(-x, DURATION, false, false);

        const timer = setTimeout(() => {
            s.update();
            s.slideTo(active, 0);
        }, DURATION + 30);
        return () => clearTimeout(timer);
    }, [active]);

    const step = (by) => setActive((i) => (i + by + products.length) % products.length);

    return (
        <MotionConfig reducedMotion="user">
            <section aria-labelledby="bestseller-heading" className="bg-white py-12 text-[#153D43] md:py-16">
                <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
                    <div className="mb-8 flex items-end justify-between gap-4">
                        <h2 id="bestseller-heading" className="text-3xl font-extrabold leading-tight md:text-5xl">
                            Best-selling lubricants
                        </h2>
                        <div className="flex gap-2">
                            <button type="button" aria-label="Previous product" onClick={() => step(-1)} className={arrowClass}>
                                <ArrowLeft size={20} aria-hidden="true" />
                            </button>
                            <button type="button" aria-label="Next product" onClick={() => step(1)} className={arrowClass}>
                                <ArrowRight size={20} aria-hidden="true" />
                            </button>
                        </div>
                    </div>

                    <Swiper
                        modules={[A11y]}
                        onSwiper={(instance) => (swiper.current = instance)}
                        slidesPerView="auto"
                        spaceBetween={GAP}
                        speed={DURATION}
                        style={{ "--swiper-wrapper-transition-timing-function": "cubic-bezier(0.65, 0, 0.35, 1)" }}
                    >
                        {products.map((p, i) => {
                            const open = i === active;
                            return (
                                <SwiperSlide
                                    key={p.slug}
                                    className={`transition-[width] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] motion-reduce:transition-none ${open ? "!w-[88%] sm:!w-[600px]" : "!w-[190px] md:!w-[220px]"
                                        }`}
                                >
                                    <article className="relative h-[580px] overflow-hidden rounded-3xl sm:h-[520px]" style={{ backgroundColor: p.tint }}>
                                        {!open && (
                                            <button
                                                type="button"
                                                onClick={() => setActive(i)}
                                                aria-label={`Show details of ${p.name} ${p.model}`}
                                                className="absolute inset-0 z-10 cursor-pointer"
                                            />
                                        )}

                                        <div className="p-6">
                                            <div className={open ? "w-[60%] sm:w-full" : ""}>
                                                <p className="text-base font-semibold text-[#4A5854]">{p.brand}</p>
                                                <h3 className={`mt-1 font-extrabold leading-tight transition-[font-size] duration-700 ${open ? "text-3xl md:text-4xl" : "text-2xl"}`}>
                                                    {p.name}
                                                </h3>
                                                <p className={`font-bold transition-[font-size] duration-700 ${open ? "text-2xl" : "text-lg"}`}>{p.model}</p>
                                                <span className="mt-3 block h-1.5 w-12 rounded-full" style={{ backgroundColor: p.accent }} />
                                            </div>

                                            <AnimatePresence>
                                                {open && (
                                                    <motion.div variants={list} initial="hidden" animate="show" exit="exit" className="absolute bottom-6 left-6 right-6 sm:right-auto sm:w-[302px]">
                                                        <motion.p variants={item} className="text-sm leading-6 text-[#35443F]">
                                                            {p.brand} {p.name} is an industrial gear oil for lubricating industrial gear systems.
                                                        </motion.p>

                                                        <motion.div variants={item} className="mt-4">
                                                            <p className="text-sm font-semibold text-[#4A5854]">Available grades</p>
                                                            <ul className="mt-1.5 flex flex-wrap gap-1.5">
                                                                {p.grades.map((g) => (
                                                                    <li key={g} className="rounded-full bg-white px-3 py-1 text-xs font-bold">
                                                                        {p.series} {g}
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </motion.div>

                                                        <motion.div variants={item} className="mt-5">
                                                            <Link
                                                                href={`/our-products/${p.slug}/industrial-gear-oil`}
                                                                className="inline-flex items-center gap-2 rounded-full bg-[#153D43] px-6 py-3 text-sm font-bold text-white! hover:bg-[#0E4A63]"
                                                            >
                                                                View product <ArrowUpRight size={16} aria-hidden="true" />
                                                            </Link>
                                                        </motion.div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>

                                        {/* Two copies cross-fade, so the drum never jumps */}
                                        <motion.img
                                            initial={false}
                                            animate={{ opacity: open ? 0 : 1, scale: open ? 0.92 : 1 }}
                                            transition={{ duration: 0.5, delay: open ? 0 : 0.3, ease: "easeOut" }}
                                            src={p.image}
                                            alt={open ? "" : `${p.brand} ${p.name} drum`}
                                            className="pointer-events-none absolute bottom-4 left-[18px] h-[270px] w-[160px] object-cover object-bottom drop-shadow-xl md:w-[184px]"
                                        />
                                        <motion.img
                                            initial={false}
                                            animate={{ opacity: open ? 1 : 0, x: open ? 0 : 40, scale: open ? 1 : 0.94 }}
                                            transition={{ duration: 0.7, delay: open ? 0.2 : 0, ease: [0.22, 1, 0.36, 1] }}
                                            src={p.image}
                                            alt={open ? `${p.brand} ${p.name} drum` : ""}
                                            className="pointer-events-none absolute right-3 top-4 h-40 w-[36%] object-cover object-bottom drop-shadow-xl sm:bottom-4 sm:top-auto sm:h-[75%] sm:w-[240px]"
                                        />
                                    </article>
                                </SwiperSlide>
                            );
                        })}
                    </Swiper>
                </div>
            </section>
        </MotionConfig>
    );
}