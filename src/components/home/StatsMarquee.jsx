"use client";

import React, { useEffect, useRef, useState } from "react";
import {
    animate,
    motion,
    useAnimationFrame,
    useInView,
    useMotionValue,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
    useVelocity,
} from "framer-motion";
import { Award, Factory, Package, Smile, Tags } from "lucide-react";

const stats = [
    { icon: Award, value: 15, suffix: "+", label: "Years of Experience" },
    { icon: Tags, value: 7, suffix: "+", label: "Brands" },
    { icon: Package, value: 350, suffix: "+", label: "Products" },
    { icon: Smile, value: 100, suffix: "%", label: "Customer Satisfaction" },
    { icon: Factory, value: 350, suffix: "+", label: "Industry Applications" },
];

const wrap = (min, max, v) => {
    const range = max - min;
    return ((((v - min) % range) + range) % range) + min;
};

/* A row that drifts on its own and speeds up when the page scrolls */
function ScrollMarquee({ children, baseSpeed }) {
    const reduceMotion = useReducedMotion();
    const baseX = useMotionValue(0);
    const { scrollY } = useScroll();
    const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
    const boost = useTransform(velocity, [-1000, 0, 1000], [-5, 0, 5], { clamp: false });
    const direction = useRef(1);
    const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

    useAnimationFrame((_, delta) => {
        if (reduceMotion) return;
        const b = boost.get();
        // Scrolling up reverses the direction
        if (b < 0) direction.current = -1;
        else if (b > 0) direction.current = 1;
        const step = direction.current * baseSpeed * (delta / 1000) * (1 + Math.abs(b));
        baseX.set(baseX.get() + step);
    });

    return (
        <div className="overflow-hidden">
            <motion.div style={{ x }} className="flex w-max motion-reduce:w-full">
                {[0, 1, 2, 3, 4, 5].map((copy) => (
                    <div
                        key={copy}
                        aria-hidden={copy > 0}
                        className={`flex shrink-0 items-center ${copy > 0
                            ? "motion-reduce:hidden"
                            : "motion-reduce:w-full motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center"
                            }`}
                    >
                        {children}
                    </div>
                ))}
            </motion.div>
        </div>
    );
}

/* Counts from 0 to the number once the strip is on screen */
function CountUp({ value, start }) {
    const [number, setNumber] = useState(0);

    useEffect(() => {
        if (!start) return;
        const controls = animate(0, value, {
            duration: 1,
            ease: "easeOut",
            onUpdate: (v) => setNumber(Math.round(v)),
        });
        return () => controls.stop();
    }, [start, value]);

    return <span className="tabular-nums">{number}</span>;
}

export default function StatsMarquee() {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, amount: 0.5 });

    return (
        <motion.section
            ref={ref}
            aria-label="Company highlights"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="w-full overflow-hidden bg-[#0f2440] py-2.5 text-white"
        >
            <ScrollMarquee baseSpeed={-1.2}>
                {stats.map(({ icon: Icon, value, suffix, label }) => (
                    <div key={label} className="flex justify-center items-center gap-3 whitespace-nowrap px-6 text-sm">
                        <Icon aria-hidden="true" className="h-6 w-6 text-[#e96916]" />
                        {value && (
                            <strong className="text-base items-center font-bold">
                                <CountUp value={value} start={inView} />
                                {suffix}
                            </strong>
                        )}
                        <span className="font-medium tracking-wider mt-0.5 uppercase">{label}</span>
                        <span aria-hidden="true" className="ml-10 h-2 w-2 rounded-full bg-white/40" />
                    </div>
                ))}
            </ScrollMarquee>
        </motion.section>
    );
}