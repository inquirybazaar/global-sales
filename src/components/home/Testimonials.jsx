
"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

import {
    Quote,
    ArrowUpRight,
    ChevronLeft,
    ChevronRight,
    Star,
    MessageCircle,
} from "lucide-react";

const REVIEWS = [
    {
        name: "Client Name",
        role: "Industrial Customer",
        location: "New Delhi",
        review:
            "Working with Global Sales has been a smooth experience. Their product understanding, professional approach and responsive communication make business coordination easy.",
    },
    {
        name: "Client Name",
        role: "Business Partner",
        location: "India",
        review:
            "We appreciate their attention to our requirements and their assistance in finding suitable lubricant products. The team has been helpful throughout the process.",
    },
    {
        name: "Client Name",
        role: "Manufacturing Client",
        location: "India",
        review:
            "A professional team with good product knowledge and clear communication. Our enquiries have been handled efficiently and with care.",
    },
    {
        name: "Client Name",
        role: "Industrial Buyer",
        location: "India",
        review:
            "The team understands industrial product requirements and provides useful guidance when selecting lubrication solutions for our applications.",
    },
    {
        name: "Client Name",
        role: "Trade Customer",
        location: "India",
        review:
            "A helpful business partner with a customer-focused approach. We value their coordination, product assistance and professional service.",
    },
];

export default function Testimonials() {
    const prevRef = useRef(null);
    const nextRef = useRef(null);

    return (
        <section className="relative overflow-hidden bg-[#EEF3EC] py-10 sm:py-12 lg:py-15">

            {/* Soft background decoration */}
            <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#076B15]/10 blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#B94813]/10 blur-[100px]" />

            <div className="relative mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-12">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mb-9"
                >
                    <span className="text-[10px] font-extrabold tracking-[2.5px] text-[#076B15]">
                        WHAT OUR CLIENTS SAY
                    </span>

                    <h2 className="mt-3 text-4xl font-extrabold tracking-[-1.5px] text-[#153D43] sm:text-5xl md:text-6xl">
                        Trusted Relationships.
                        <span className="block text-[#076B15]">
                            Real Experiences.
                        </span>
                    </h2>
                </motion.div>

                {/* Main content */}
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
                    {/* LEFT IMAGE AND CTA */}
                    <motion.div
                        initial={{ opacity: 0, x: -25 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="flex flex-col gap-4 lg:col-span-4"
                    >
                        {/* Image */}
                        <div className="group relative h-full overflow-hidden rounded-[22px] bg-[#D9DED8]">
                            <img
                                src="/how-3.webp"
                                alt="Global Sales client relationship"
                                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-[#102B30]/60 via-transparent to-transparent" />

                            <div className="absolute left-5 top-5 rounded-full border border-white/40 bg-white/20 px-4 py-2 backdrop-blur-md">
                                <span className="text-[9px] font-bold tracking-[1.8px] text-white">
                                    BUILT ON TRUST
                                </span>
                            </div>

                            <div className="absolute bottom-5 left-5 right-5">
                                <span className="text-[10px] font-bold tracking-[2px] text-[#C5E2A8]">
                                    GLOBAL SALES
                                </span>
                                <h3 className="mt-2 max-w-xs text-2xl font-bold leading-tight text-white sm:text-3xl">
                                    Relationships That Drive Business Forward.
                                </h3>
                            </div>
                        </div>
                    </motion.div>

                    {/* RIGHT REVIEW SLIDER */}
                    <motion.div
                        initial={{ opacity: 0, x: 25 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="relative flex min-w-0 flex-col lg:col-span-8"
                    >
                        {/* Slider top controls */}
                        <div className="mb-4 flex items-center justify-between">
                            <div>
                                <span className="text-[10px] font-extrabold tracking-[2px] text-[#076B15]">
                                    CLIENT STORIES
                                </span>
                                <h3 className="mt-1 text-xl font-bold text-[#153D43]">
                                    Words of Appreciation
                                </h3>
                            </div>

                            <div className="flex gap-2">
                                <button
                                    ref={prevRef}
                                    aria-label="Previous review"
                                    className="testimonial-prev grid h-10 w-10 place-items-center rounded-full border border-[#153D43]/20 bg-white text-[#153D43] transition hover:bg-[#0E4A63] hover:text-white"
                                >
                                    <ChevronLeft size={19} />
                                </button>

                                <button
                                    ref={nextRef}
                                    aria-label="Next review"
                                    className="testimonial-next grid h-10 w-10 place-items-center rounded-full border border-[#153D43]/20 bg-white text-[#153D43] transition hover:bg-[#0E4A63] hover:text-white"
                                >
                                    <ChevronRight size={19} />
                                </button>
                            </div>
                        </div>

                        <Swiper
                            modules={[Autoplay, Navigation]}
                            slidesPerView={1}
                            spaceBetween={15}
                            loop
                            speed={800}
                            autoplay={{
                                delay: 4000,
                                disableOnInteraction: false,
                                pauseOnMouseEnter: true,
                            }}
                            navigation={{
                                prevEl: prevRef.current,
                                nextEl: nextRef.current,
                            }}
                            onBeforeInit={(swiper) => {
                                swiper.params.navigation.prevEl = prevRef.current;
                                swiper.params.navigation.nextEl = nextRef.current;
                            }}
                            breakpoints={{
                                640: {
                                    slidesPerView: 1,
                                    spaceBetween: 16,
                                },
                                1024: {
                                    slidesPerView: 2,
                                    spaceBetween: 16,
                                },
                            }}
                            className="!w-full !pb-2"
                        >
                            {REVIEWS.map((review, index) => (
                                <SwiperSlide key={index} className="!h-auto">
                                    <article className="relative flex h-full min-h-[360px] flex-col overflow-hidden rounded-[22px] bg-[#004522] p-5 text-white sm:min-h-[400px] sm:p-6 lg:min-h-[490px] lg:p-7">

                                        {/* Decorative leaf-like circles */}
                                        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/[0.06]" />
                                        <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full border border-white/[0.06]" />

                                        {/* Quote */}
                                        <Quote
                                            size={43}
                                            fill="currentColor"
                                            strokeWidth={1}
                                            className="relative z-10 text-white"
                                        />

                                        {/* Review text */}
                                        <p className="relative z-10 mt-5 flex-1 text-sm leading-7 text-white/90 sm:text-[15px]">
                                            {review.review}
                                        </p>

                                        {/* Rating */}
                                        <div className="relative z-10 mt-7 flex items-center gap-1">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <Star
                                                    key={star}
                                                    size={16}
                                                    fill="#F28B38"
                                                    stroke="#F28B38"
                                                />
                                            ))}
                                        </div>

                                        {/* Reviewer details */}
                                        <div className="relative z-10 mt-5 flex items-center gap-3 border-t border-white/15 pt-5">
                                            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#C5E2A8] text-sm font-extrabold text-[#153D43]">
                                                {review.name.charAt(0)}
                                            </div>

                                            <div className="min-w-0">
                                                <h4 className="text-sm font-bold text-white">
                                                    {review.name}
                                                </h4>
                                                <p className="mt-1 text-[10px] text-white/60">
                                                    {review.role} · {review.location}
                                                </p>
                                            </div>

                                            <span className="ml-auto text-[10px] font-bold text-[#C5E2A8]">
                                                0{index + 1}/05
                                            </span>
                                        </div>
                                    </article>
                                </SwiperSlide>
                            ))}
                        </Swiper>

                        {/* Bottom slider note */}
                        <div className="mt-1 flex items-center justify-between">
                            <p className="text-[10px] text-[#7D8981]">
                                Experiences shared by our valued customers.
                            </p>

                            <span className="text-[10px] font-bold tracking-wider text-[#0E4A63]">
                                CLIENT FEEDBACK
                            </span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
