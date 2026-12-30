
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
    X,
    ArrowUpRight,
    Send,
    User,
    Phone,
    Mail,
    Package,
    MessageSquare,
    CheckCircle2,
} from "lucide-react";

export default function EnquiryPopup({ closePopup, isOpen }) {
    const [submitted, setSubmitted] = useState(false);
    const handleSubmit = (e) => {
        e.preventDefault();

        // Connect your API or backend here.
        setSubmitted(true);
    };

    return (
        <>
            {/* Popup */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#061b16]/70 px-4 py-4 backdrop-blur-md"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closePopup}
                    >
                        <motion.div
                            onClick={(e) => e.stopPropagation()}
                            initial={{ opacity: 0, y: 40, scale: 0.94 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 25, scale: 0.96 }}
                            transition={{ duration: 0.35, ease: "easeOut" }}
                            className="relative my-auto grid w-full max-w-4xl overflow-hidden rounded-[28px] bg-white shadow-2xl md:grid-cols-[0.85fr_1.15fr]"
                        >
                            {/* Left Side */}
                            <div className="relative hidden overflow-hidden bg-[#0E4A3B] p-6 text-white md:flex md:flex-col md:justify-between">
                                <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
                                <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full border border-white/10" />
                                <div className="absolute bottom-10 right-8 h-40 w-40 rounded-full bg-[#8BC66A]/10 blur-3xl" />

                                <div className="relative z-10">
                                    <span className="mb-7 inline-flex rounded-full border border-white/20 px-4 py-2 text-[10px] font-bold tracking-[2px] text-[#B9E99B]">
                                        LET'S CONNECT
                                    </span>

                                    <h2 className="text-4xl font-bold leading-tight">
                                        Let's Find The
                                        <span className="block text-[#A7DF7D]">
                                            Right Solution.
                                        </span>
                                    </h2>

                                    <p className="mt-5 text-sm leading-7 text-white/65">
                                        Tell us about your industrial lubrication requirements.
                                        Our team will help you find a suitable solution.
                                    </p>
                                </div>

                                <div className="relative z-10 mt-12 space-y-5">
                                    {[
                                        "Industrial Lubricants",
                                        "Automotive Lubricants",
                                        "Reliable Product Support",
                                    ].map((item, i) => (
                                        <div key={item} className="flex items-center gap-3">
                                            <span className="grid h-7 w-7 place-items-center rounded-full bg-[#8BC66A]/15 text-[#A7DF7D]">
                                                <CheckCircle2 size={15} />
                                            </span>
                                            <span className="text-xs font-medium text-white/80">
                                                {item}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <div className="relative z-10 mt-12 border-t border-white/15 pt-5">
                                    <p className="text-[10px] tracking-[2px] text-white/40">
                                        YOUR INDUSTRIAL LUBRICATION PARTNER
                                    </p>
                                </div>
                            </div>

                            {/* Right Side */}
                            <div className="relative p-4 sm:p-5 md:p-6">
                                <button
                                    onClick={closePopup}
                                    aria-label="Close enquiry form"
                                    className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full bg-gray-100 text-gray-600 transition hover:bg-red-50 hover:text-red-500"
                                >
                                    <X size={18} />
                                </button>

                                {!submitted ? (
                                    <>
                                        <div className="mb-7 pr-9 text-center">
                                            <span className="text-[10px] font-extrabold tracking-[2.5px] text-[#076B15]">
                                                PRODUCT ENQUIRY
                                            </span>
                                            <h3 className="text-3xl font-extrabold tracking-tight text-[#153D43]">
                                                Get In Touch
                                                <span className="text-[#076B15]">.</span>
                                            </h3>
                                        </div>

                                        <form onSubmit={handleSubmit} className="space-y-4">
                                            <div className="grid gap-4 sm:grid-cols-2">
                                                <div>
                                                    <label className="mb-2 block text-xs font-bold text-[#153D43]">
                                                        Full Name *
                                                    </label>
                                                    <div className="relative">
                                                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={17} />
                                                        <input
                                                            required
                                                            type="text"
                                                            placeholder="Your name"
                                                            className="w-full rounded-xl border border-gray-200 bg-[#F8FAF8] py-3.5 pl-11 pr-3 text-sm outline-none transition focus:border-[#076B15] focus:bg-white"
                                                        />
                                                    </div>
                                                </div>

                                                <div>
                                                    <label className="mb-2 block text-xs font-bold text-[#153D43]">
                                                        Phone Number *
                                                    </label>
                                                    <div className="relative">
                                                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={17} />
                                                        <input
                                                            required
                                                            type="tel"
                                                            placeholder="+91 00000 00000"
                                                            className="w-full rounded-xl border border-gray-200 bg-[#F8FAF8] py-3.5 pl-11 pr-3 text-sm outline-none transition focus:border-[#076B15] focus:bg-white"
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-xs font-bold text-[#153D43]">
                                                    Email Address *
                                                </label>
                                                <div className="relative">
                                                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={17} />
                                                    <input
                                                        required
                                                        type="email"
                                                        placeholder="your@email.com"
                                                        className="w-full rounded-xl border border-gray-200 bg-[#F8FAF8] py-3.5 pl-11 pr-3 text-sm outline-none transition focus:border-[#076B15] focus:bg-white"
                                                    />
                                                </div>
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-xs font-bold text-[#153D43]">
                                                    Product Interested In
                                                </label>
                                                <div className="relative">
                                                    <Package className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={17} />
                                                    <select
                                                        defaultValue=""
                                                        className="w-full appearance-none rounded-xl border border-gray-200 bg-[#F8FAF8] py-3.5 pl-11 pr-4 text-sm text-gray-500 outline-none transition focus:border-[#076B15] focus:bg-white"
                                                    >
                                                        <option value="" disabled>Select a product</option>
                                                        <option>Industrial Gear Oil</option>
                                                        <option>Hydraulic Oil</option>
                                                        <option>Compressor Oil</option>
                                                        <option>Turbine Oil</option>
                                                        <option>Automotive Lubricants</option>
                                                        <option>Other</option>
                                                    </select>
                                                </div>
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-xs font-bold text-[#153D43]">
                                                    Your Message
                                                </label>
                                                <div className="relative">
                                                    <MessageSquare className="absolute left-3.5 top-4 text-gray-400" size={17} />
                                                    <textarea
                                                        rows={3}
                                                        placeholder="Tell us about your requirements..."
                                                        className="w-full resize-none rounded-xl border border-gray-200 bg-[#F8FAF8] py-3.5 pl-11 pr-3 text-sm outline-none transition focus:border-[#076B15] focus:bg-white"
                                                    />
                                                </div>
                                            </div>

                                            <button
                                                type="submit"
                                                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#076B15] py-4 text-sm font-bold text-white shadow-lg shadow-green-900/10 transition hover:bg-[#0E4A63]"
                                            >
                                                Submit Enquiry
                                                <Send size={16} className="transition-transform group-hover:translate-x-1" />
                                            </button>

                                            <p className="text-center text-[10px] text-gray-400">
                                                Your information will only be used to respond to your enquiry.
                                            </p>
                                        </form>
                                    </>
                                ) : (
                                    <div className="flex min-h-[440px] flex-col items-center justify-center text-center">
                                        <div className="mb-5 grid h-20 w-20 place-items-center rounded-full bg-green-50 text-[#076B15]">
                                            <CheckCircle2 size={42} />
                                        </div>
                                        <h3 className="text-3xl font-extrabold text-[#153D43]">
                                            Thank You!
                                        </h3>
                                        <p className="mt-3 max-w-xs text-sm leading-7 text-gray-500">
                                            Your enquiry has been received. Our team will get in touch with you.
                                        </p>
                                        <button
                                            onClick={closePopup}
                                            className="mt-7 rounded-xl bg-[#076B15] px-8 py-3 text-sm font-bold text-white hover:bg-[#0E4A63]"
                                        >
                                            Close Window
                                        </button>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
