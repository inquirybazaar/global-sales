"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Put your video at: public/videos/industries.mp4
const VIDEO_SRC = "/videos/industries.mp4";

// SETTINGS
const SCROLL_HEIGHT = "500vh"; // bigger = slower video
const SMOOTHNESS = 8; // smaller = softer, bigger = follows scroll more closely
const TEXT_POSITION = "top-1/2 -translate-y-1/2 left-5 sm:left-10 lg:left-20";

// "start" = the second in the video where that vehicle appears
const items = [
    { start: 0, name: "Cars", product: "Engine oils, transmission fluids and coolants", link: "/our-products" },
    { start: 5, name: "Trucks", product: "Heavy duty diesel engine oils, gear oils and greases", link: "/our-products" },
    { start: 10, name: "Factory machines", product: "Hydraulic oils, cutting fluids and compressor oils", link: "/our-products" },
    { start: 15, name: "Ships", product: "Marine engine oils and marine greases", link: "/our-products" },
    { start: 20, name: "Tractors", product: "Tractor transmission oils, hydraulic oils and greases", link: "/our-products" },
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
            let progress = 0;
            let time = 0;

            // Phones won't show new frames until the video has played once
            const prime = () => {
                video.muted = true;
                video.play().then(() => video.pause()).catch(() => { });
            };
            prime();
            window.addEventListener("touchstart", prime, { once: true });

            // Tracks scrolling; CSS sticky keeps the video on screen
            ScrollTrigger.create({
                trigger: sectionRef.current,
                start: "top top",
                end: "bottom bottom",
                onUpdate: (self) => {
                    progress = self.progress;
                    gsap.set(barRef.current, { scaleX: progress });
                },
            });

            // Runs every frame and eases the video towards the scroll position
            const render = (_, delta) => {
                if (video.readyState < 1 || !Number.isFinite(video.duration)) return;

                const target = progress * (video.duration - 0.05);
                time += (target - time) * (1 - Math.exp((-SMOOTHNESS * delta) / 1000));

                if (!video.seeking && Math.abs(video.currentTime - time) > 0.03) {
                    video.currentTime = time;
                }

                // React skips the update when the number has not changed
                setActive(items.reduce((found, item, i) => (time >= item.start ? i : found), 0));
            };
            gsap.ticker.add(render);

            return () => {
                gsap.ticker.remove(render);
                window.removeEventListener("touchstart", prime);
            };
        },
        { scope: sectionRef }
    );

    const item = items[active];
    const isLast = active === items.length - 1;

    return (
        <section
            ref={sectionRef}
            style={{ height: SCROLL_HEIGHT }}
            className="relative w-full bg-[#0f2440]"
        >
            <div className="sticky top-0 h-screen w-full overflow-hidden">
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

                <div className="pointer-events-none absolute inset-0 bg-black/10" />

                {failed && (
                    <p role="alert" className="absolute inset-x-0 bottom-14 z-10 text-center text-sm text-white">
                        Unable to load video. Please check the video path.
                    </p>
                )}

                <div className={`absolute z-10 max-w-md text-white ${TEXT_POSITION}`}>
                    <h2 className="text-3xl font-semibold sm:text-5xl">Built for every machine</h2>

                    <motion.div
                        key={item.name}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="mt-6"
                    >
                        <h3 className="text-2xl font-semibold text-[#e96916]">{item.name}</h3>
                        <p className="mt-2 text-base leading-relaxed lg:text-lg">{item.product}</p>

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
                        style={{ transform: "scaleX(0)" }}
                        className="h-full origin-left bg-[#e96916]"
                    />
                </div>
            </div>
        </section>
    );
}