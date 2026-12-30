"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Space_Grotesk } from "next/font/google";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const headingFont = Space_Grotesk({ subsets: ["latin"], weight: "500" });

// Change these to your own text and link
const BUTTON_TEXT = "Learn more";
const BUTTON_LINK = "/about-us";
const TYPE_SPEED = 60; // milliseconds per letter

const slides = [
    {
        desktop: "/hero-banner.webp",
        mobile: "/images/hero-mobile-1.webp",
        alt: "Global Sales Lubricants",
        heading: ["Global Sales", "Lubricants"],
        description:
            "Quality lubricants for engines, fleets and industry, supplied wherever your business runs.",
    },
    {
        desktop: "/hero-banner2.webp",
        mobile: "/images/hero-mobile-1.webp",
        alt: "Lubricant solutions for your business",
        heading: ["Lubricant", "Solutions"],
        description: "Find the right lubricant for your business.",
    },
];

function TypedHeading({ lines }) {
    const total = lines.join("").length;
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setCount(total);
            return;
        }
        const timer = setInterval(() => {
            setCount((c) => {
                if (c >= total) {
                    clearInterval(timer);
                    return c;
                }
                return c + 1;
            });
        }, TYPE_SPEED);
        return () => clearInterval(timer);
    }, [total]);

    let start = 0;

    return (
        <h1
            aria-label={lines.join(" ")}
            className={`${headingFont.className} text-[44px] uppercase leading-[1.02] text-white sm:text-7xl lg:text-8xl`}
        >
            {lines.map((line, i) => {
                const typed = Math.max(0, Math.min(line.length, count - start));
                const isLast = i === lines.length - 1;
                const hasCursor =
                    count >= start && (count < start + line.length || isLast);
                start += line.length;

                return (
                    <span key={line} aria-hidden="true" className="block">
                        {line.slice(0, typed)}
                        {hasCursor && (
                            <span className="relative">
                                <span className="heroCursor absolute left-1 top-[0.1em] h-[0.8em] w-[3px] bg-[#e96916]" />
                            </span>
                        )}
                        {/* Hidden letters keep the layout from jumping */}
                        <span className="invisible">{line.slice(typed)}</span>
                    </span>
                );
            })}
        </h1>
    );
}

export default function Hero() {
    const hasMany = slides.length > 1;
    const [active, setActive] = useState(0);
    const sectionRef = useRef(null);
    const reduceMotion = useReducedMotion();

    // Scroll animation: 0 = hero at top, 1 = hero scrolled away
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end start"],
    });
    const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });

    const imageY = useTransform(progress, [0, 1], [0, reduceMotion ? 0 : 180]);
    const imageScale = useTransform(progress, [0, 1], [1, reduceMotion ? 1 : 1.15]);
    const textY = useTransform(progress, [0, 1], [0, reduceMotion ? 0 : -120]);
    const textOpacity = useTransform(progress, [0, 0.7], [1, reduceMotion ? 1 : 0]);

    return (
        <section ref={sectionRef} className="relative w-full overflow-hidden bg-black">
            <Swiper
                modules={[Autoplay, Pagination, EffectFade]}
                effect="fade"
                fadeEffect={{ crossFade: true }}
                slidesPerView={1}
                loop={hasMany}
                speed={1000}
                onSlideChange={(swiper) => setActive(swiper.realIndex)}
                autoplay={
                    hasMany && {
                        delay: 6000,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }
                }
                // pagination={hasMany && { clickable: true }}
                className="heroSwiper w-full"
            >
                {slides.map((slide, index) => (
                    <SwiperSlide key={slide.desktop}>
                        <div className="relative h-[600px] w-full overflow-hidden sm:h-[650px] lg:h-[700px]">
                            <motion.div
                                style={{ y: imageY, scale: imageScale }}
                                className="absolute inset-0"
                            >
                                {/* Adding the class again replays the intro */}
                                <div
                                    className={`absolute inset-0 ${active === index ? "heroImage" : ""}`}
                                >
                                    <picture className="absolute inset-0">
                                        <source
                                            media="(max-width: 767px)"
                                            srcSet={slide.mobile}
                                        />
                                        <Image
                                            src={slide.desktop}
                                            alt={slide.alt}
                                            fill
                                            unoptimized
                                            priority={index === 0}
                                            sizes="100vw"
                                            className="object-cover"
                                        />
                                    </picture>
                                </div>
                            </motion.div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* Dark fade on the left so the text stays readable */}
            <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-black/60 via-black/25 to-transparent" />

            <motion.div
                style={{ y: textY, opacity: textOpacity }}
                className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-end px-5 py-10 sm:px-10 lg:px-20"
            >
                {/* A new key restarts the text animation on each slide */}
                <div key={active}>
                    <TypedHeading lines={slides[active].heading} />
                    <p className="heroReveal mt-8 max-w-xs text-base leading-relaxed text-white lg:max-w-sm lg:text-lg">
                        {slides[active].description}
                    </p>
                    <div className="heroReveal heroRevealLate mt-7">
                        <Link
                            href={BUTTON_LINK}
                            className="pointer-events-auto inline-block rounded-md bg-[#e96916] px-7 py-3 text-sm font-semibold uppercase text-white transition-colors hover:bg-white hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
                        >
                            {BUTTON_TEXT}
                        </Link>
                    </div>
                </div>
            </motion.div>

            <style jsx global>{`
        .heroImage {
          animation: heroZoom 1.4s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @keyframes heroZoom {
          from { transform: scale(1.25); filter: blur(12px); }
          to { transform: scale(1); filter: blur(0); }
        }

        .heroCursor {
          animation: heroBlink 0.8s steps(1) infinite;
        }
        @keyframes heroBlink {
          50% { opacity: 0; }
        }

        .heroReveal {
          animation: heroReveal 0.8s ease-out 0.8s both;
        }
        .heroRevealLate {
          animation-delay: 1s;
        }
        @keyframes heroReveal {
          from { opacity: 0; transform: translateY(20px); filter: blur(10px); }
          to { opacity: 1; transform: translateY(0); filter: blur(0); }
        }

        @media (prefers-reduced-motion: reduce) {
          .heroImage, .heroCursor, .heroReveal {
            animation: none;
          }
        }

        .heroSwiper .swiper-pagination {
          top: 22px !important;
          bottom: auto !important;
        }

        .heroSwiper .swiper-pagination-bullet {
          width: 9px;
          height: 9px;
          background: #087fa5;
          opacity: 0.45;
          transition: all 0.3s ease;
        }

        .heroSwiper .swiper-pagination-bullet-active {
          width: 30px;
          border-radius: 20px;
          opacity: 1;
          background: #e96916;
        }
      `}</style>
        </section>
    );
}