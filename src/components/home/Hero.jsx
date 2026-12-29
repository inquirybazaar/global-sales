
"use client";

import React from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const slides = [
    {
        desktop: "/hero.webp",
        mobile: "/images/hero-mobile-1.webp",
        alt: "Global Sales Lubricants",
    },
    {
        desktop: "/hero-2.webp",
        mobile: "/images/hero-mobile-2.webp",
        alt: "Industrial Lubricants",
    },
];

export default function Hero() {
    return (
        <section className="w-full overflow-hidden">
            <Swiper
                modules={[Autoplay, Pagination, EffectFade]}
                effect="fade"
                fadeEffect={{ crossFade: true }}
                slidesPerView={1}
                loop
                speed={1000}
                autoplay={{
                    delay: 4500,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                }}
                pagination={{
                    clickable: true,
                }}
                className="heroSwiper w-full"
            >
                {slides.map((slide, index) => (
                    <SwiperSlide key={index}>
                        <div className="relative h-[600px] w-full overflow-hidden sm:h-[650px] lg:h-[750px]">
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
                    </SwiperSlide>
                ))}
            </Swiper>

            <style jsx global>{`
        .heroSwiper .swiper-pagination {
          bottom: 22px !important;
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
