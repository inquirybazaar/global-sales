"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const VIDEO_SRC = "/videos/industries-optimized.mp4";

// SETTINGS
const SCROLL_HEIGHT = "500vh";
const VIDEO_START = 0;
const VIDEO_END = 25;

// Lower value = smoother/slower response
const SMOOTHNESS = 0.12;

const TEXT_POSITION = "top-1/2 left-5 sm:left-10 lg:left-20";

const items = [
    {
        start: 0,
        name: "Cars",
        product: "Engine oils, transmission fluids and coolants",
        link: "/our-products",
    },
    {
        start: 5,
        name: "Trucks",
        product: "Heavy duty diesel engine oils, gear oils and greases",
        link: "/our-products",
    },
    {
        start: 10,
        name: "Factory machines",
        product: "Hydraulic oils, cutting fluids and compressor oils",
        link: "/our-products",
    },
    {
        start: 15,
        name: "Ships",
        product: "Marine engine oils and marine greases",
        link: "/our-products",
    },
    {
        start: 20,
        name: "Tractors",
        product: "Tractor transmission oils, hydraulic oils and greases",
        link: "/our-products",
    },
];

export default function IndustryScroll() {
    const sectionRef = useRef(null);
    const videoRef = useRef(null);
    const barRef = useRef(null);

    const [active, setActive] = useState(0);
    const [failed, setFailed] = useState(false);

    useGSAP(
        () => {
            const video = videoRef.current;
            const section = sectionRef.current;
            const bar = barRef.current;

            if (!video || !section) return;

            let trigger;
            let targetTime = 0;
            let currentTime = 0;
            let lastSeekTime = 0;
            let activeIndex = 0;
            let duration = 0;
            let ready = false;

            const setActiveItem = (time) => {
                const index = items.reduce(
                    (found, item, i) =>
                        time >= item.start ? i : found,
                    0
                );

                if (index !== activeIndex) {
                    activeIndex = index;
                    setActive(index);
                }
            };

            // Initialize video
            video.pause();
            video.muted = true;
            video.playsInline = true;

            const initialize = () => {
                duration = video.duration;

                if (!Number.isFinite(duration) || duration <= 0) return;

                const end = Math.min(VIDEO_END, duration);

                currentTime = Math.min(VIDEO_START, end);
                targetTime = currentTime;

                video.currentTime = currentTime;

                ready = true;

                trigger?.kill();

                trigger = ScrollTrigger.create({
                    trigger: section,
                    start: "top top",
                    end: "bottom bottom",

                    scrub: false,

                    onUpdate: (self) => {
                        targetTime =
                            VIDEO_START +
                            self.progress *
                            (end - VIDEO_START);

                        if (bar) {
                            gsap.set(bar, {
                                scaleX: self.progress,
                            });
                        }
                    },
                });

                ScrollTrigger.refresh();
            };

            // Smooth video rendering
            const render = () => {
                if (!ready || video.readyState < 2) return;

                const difference = targetTime - currentTime;

                // Smoothly interpolate video position
                currentTime += difference * SMOOTHNESS;

                // Snap when almost at target
                if (Math.abs(difference) < 0.015) {
                    currentTime = targetTime;
                }

                // Avoid seeking while browser is already processing a seek
                if (
                    !video.seeking &&
                    Math.abs(video.currentTime - currentTime) > 0.12
                ) {
                    const now = performance.now();

                    // Limit seeking frequency to avoid overloading decoder
                    if (now - lastSeekTime > 80) {
                        lastSeekTime = now;

                        video.currentTime = Math.max(
                            0,
                            Math.min(currentTime, duration - 0.01)
                        );
                    }
                }

                setActiveItem(currentTime);
            };

            const ticker = () => {
                render();
            };

            const onMetadata = () => {
                initialize();
            };

            if (video.readyState >= 1) {
                initialize();
            } else {
                video.addEventListener(
                    "loadedmetadata",
                    onMetadata
                );
            }

            gsap.ticker.add(ticker);

            return () => {
                gsap.ticker.remove(ticker);

                trigger?.kill();

                video.removeEventListener(
                    "loadedmetadata",
                    onMetadata
                );

                video.pause();
            };
        },
        {
            scope: sectionRef,
        }
    );

    const item = items[active];
    const isLast = active === items.length - 1;

    return (
        <section
            ref={sectionRef}
            style={{
                height: SCROLL_HEIGHT,
            }}
            className="relative w-full bg-[#0f2440]"
        >
            <div className="sticky top-0 h-screen w-full overflow-hidden">

                {/* Background video */}
                <video
                    ref={videoRef}
                    src={VIDEO_SRC}
                    muted
                    playsInline
                    preload="auto"
                    aria-hidden="true"
                    onError={() => setFailed(true)}
                    className="absolute inset-0 h-full w-full object-contain lg:object-cover"
                />

                {/* Overlay */}
                <div className="pointer-events-none absolute inset-0 bg-black/10" />

                {/* Video error */}
                {failed && (
                    <p
                        role="alert"
                        className="absolute inset-x-0 bottom-14 z-20 text-center text-sm text-white"
                    >
                        Unable to load video. Please check the video path.
                    </p>
                )}

                {/* Content */}
                <div
                    className={`absolute z-10 max-w-md text-white ${TEXT_POSITION}`}
                >
                    <h2 className="text-3xl font-semibold sm:text-5xl">
                        Built for every machine
                    </h2>

                    <motion.div
                        key={item.name}
                        initial={{
                            opacity: 0,
                            y: 20,
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                        }}
                        transition={{
                            duration: 0.4,
                        }}
                        className="mt-6"
                    >
                        <h3 className="text-2xl font-semibold text-[#e96916]">
                            {item.name}
                        </h3>

                        <p className="mt-2 text-base leading-relaxed lg:text-lg">
                            {item.product}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-3">
                            <Link
                                href={item.link}
                                className="rounded-md bg-[#e96916] px-6 py-3 text-sm font-semibold uppercase"
                            >
                                View products
                            </Link>

                            {isLast && (
                                <Link
                                    href="/contact"
                                    className="rounded-md border border-white px-6 py-3 text-sm font-semibold uppercase"
                                >
                                    Request a quote
                                </Link>
                            )}
                        </div>
                    </motion.div>
                </div>

                {/* Progress bar */}
                <div className="absolute inset-x-5 bottom-8 z-10 h-1 bg-white/20 sm:inset-x-10 lg:inset-x-20">
                    <div
                        ref={barRef}
                        style={{
                            transform: "scaleX(0)",
                        }}
                        className="h-full origin-left bg-[#e96916]"
                    />
                </div>
            </div>
        </section>
    );
}