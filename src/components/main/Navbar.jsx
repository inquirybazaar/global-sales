
"use client";

import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { usePathname } from "next/navigation";
import Link from "next/link";
import EnquiryPopup from "./EnquiryPopup";

const LINKS = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about-us" },
    { label: "Products", href: "/our-products" },
    { label: "Our Articles", href: "/our-articles" },
    { label: "Contact Us", href: "/contact-us" },
];

function Slope({ flip = false, scrolled }) {
    return (
        <svg
            viewBox="0 0 88 74"
            preserveAspectRatio="none"
            aria-hidden="true"
            className={`hidden h-[74px] w-[88px] shrink-0 transition-colors duration-300 lg:block ${flip ? "-scale-x-100" : ""
                } ${scrolled ? "text-white" : "text-[#FDFCFA]"}`}
        >
            <path
                fill="currentColor"
                d="M0 0H88C67 0 57 9 50 24L38 50C31 65 21 74 0 74Z"
            />
        </svg>
    );
}

function ArrowIcon() {
    return (
        <svg
            viewBox="0 0 24 24"
            className="h-[19px] w-[19px]"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M5 19 19 5M8 5h11v11" />
        </svg>
    );
}

export default function Navbar({ links = LINKS, logoSrc = "/logo.jpeg", contactHref = "/contact-us", }) {
    const [open, setOpen] = useState(false);
    const [openPopup, setOpenPopup] = useState(false);
    const pathname = usePathname();
    if (pathname.startsWith("/admin")) {
        return null; // Don't render the navbar on admin or dashboard pages
    }
    const [scrolled, setScrolled] = useState(false);
    const isWhiteTextPage = [
        "/",
        "/about-us",
        "/contact-us",
        "/our-products",
    ].includes(pathname) || (
            pathname !== "/" &&
            pathname.split("/").filter(Boolean).length === 1
        );

    const navTextColor = isWhiteTextPage && !scrolled
        ? "text-white!"
        : "text-[#0A3447]!";

    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === "Escape") setOpen(false);
        };

        window.addEventListener("keydown", handleEscape);

        return () => window.removeEventListener("keydown", handleEscape);
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 30);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled
                ? "mb-0 bg-white shadow-[0_4px_20px_rgba(0,0,0,0.06)]"
                : "-mb-[68px] bg-transparent lg:-mb-[74px]"
                }`}
        >
            <nav
                className={`flex h-[68px] w-full items-start justify-between transition-all duration-300 lg:h-[74px] ${scrolled ? "bg-white" : "bg-transparent"
                    }`}
            >
                {/* LEFT LOGO PANEL */}
                <div className="relative z-20 flex shrink-0">
                    <div className="flex h-[68px] items-center rounded-bl-[25px] gap-2 bg-[#FDFCFA] px-4 shadow-[-1px_-1px_0_#FDFCFA] sm:px-6 lg:h-[74px] lg:rounded-bl-[30px] lg:pl-7 lg:pr-2 xl:pl-9">
                        <a href="/" aria-label="Global Sales home">
                            <img
                                src={logoSrc}
                                alt="Global Sales"
                                className="h-[48px] w-auto object-contain lg:h-[56px]"
                            />
                        </a>

                        <span className="flex flex-col whitespace-nowrap">
                            <span className="text-base uppercase leading-none tracking-[0.01em] text-[#B94813] lg:text-[21px]">
                                <span className="font-extrabold">Global</span>
                                <span className="font-normal">Sales</span>
                            </span>
                        </span>
                    </div>

                    <Slope scrolled={scrolled} />
                </div>

                <div className="lg:hidden flex bg-white h-[68px] w-full"></div>

                {/* CENTER NAVIGATION */}
                <div className="hidden h-[65px] flex-1 flex-col items-center justify-center lg:flex">
                    <ul className="flex items-center justify-center gap-7 xl:gap-[42px]">

                        {links.map((link, index) => (
                            <li key={link.label}>

                                <a
                                    href={link.href}
                                    className={`relative whitespace-nowrap text-[13px] font-medium transition-colors duration-300 hover:text-[#B94813] xl:text-[14px] ${index === 0 && !isWhiteTextPage
                                        ? "text-[#B94813]!"
                                        : navTextColor
                                        }`}
                                >
                                    {link.label}

                                    {index === 0 && (
                                        <span className="absolute -bottom-[7px] left-0 h-[2px] w-full rounded-full bg-[#B94813]" />
                                    )}
                                </a>

                            </li>
                        ))}

                    </ul>
                </div>

                {/* RIGHT CONTACT PANEL */}
                <div className="relative z-20 flex shrink-0">

                    <Slope flip scrolled={scrolled} />

                    <div className="flex h-[68px] items-center gap-2 rounded-br-[25px] bg-[#FDFCFA] pl-2 pr-3 lg:h-[74px] lg:rounded-br-[30px] lg:pl-1 lg:pr-5 xl:gap-[10px] xl:pr-7">

                        {/* DESKTOP CONTACT */}
                        <button onClick={() => setOpenPopup(true)}
                            className="hidden h-[43px] items-center justify-center rounded-full bg-orange-600 px-4 text-[15px] font-bold text-white! transition-all duration-300 hover:bg-orange-700 xl:px-8 lg:flex"
                        >
                            Bulk Inquiry
                        </button>

                        {/* ARROW CIRCLE */}
                        <a
                            href={contactHref}
                            aria-label="Go to contact"
                            className="hidden h-[43px] w-[43px] items-center justify-center rounded-full bg-[#12b628] text-white! transition-all duration-300 hover:bg-[#0c9839] lg:flex"
                        >
                            <FaWhatsapp size={22} />
                        </a>

                        {/* MOBILE MENU */}
                        <button
                            type="button"
                            onClick={() => setOpen(!open)}
                            aria-label={open ? "Close menu" : "Open menu"}
                            aria-expanded={open}
                            className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[#076B15] text-white! transition-colors hover:bg-[#B94813] lg:hidden"
                        >
                            {open ? (
                                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="m6 6 12 12M18 6 6 18" />
                                </svg>
                            ) : (
                                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M4 8h16M4 16h16" />
                                </svg>
                            )}
                        </button>

                    </div>

                </div>
            </nav>

            {/* MOBILE DROPDOWN */}
            {open && (
                <div className="absolute left-3 right-3 top-[76px] overflow-hidden rounded-[22px] border border-[#0E4A63]/10 bg-[#FDFCFA] p-4 shadow-xl lg:hidden">

                    <ul className="space-y-1">

                        {links.map((link) => (
                            <li key={link.label}>
                                <a
                                    href={link.href}
                                    onClick={() => setOpen(false)}
                                    className="block rounded-xl px-4 py-3 text-[14px] font-medium text-[#0E4A63] transition-colors hover:bg-[#0E4A63]/5 hover:text-[#B94813]"
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}

                    </ul>

                    <a
                        href={contactHref}
                        onClick={() => setOpen(false)}
                        className="mt-3 flex h-12 items-center justify-center gap-3 rounded-full bg-[#076B15] text-sm font-medium text-white hover:bg-[#B94813]"
                    >
                        Contact Us
                        <ArrowIcon />
                    </a>

                </div>
            )}

            <EnquiryPopup isOpen={openPopup} closePopup={() => setOpenPopup(false)} />
        </header>
    );
}
