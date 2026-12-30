
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
    Phone,
    Mail,
    MapPin,
    Clock3,
    ArrowUpRight,
    Send,
} from "lucide-react";

const CONTACTS = [
    {
        icon: Phone,
        title: "Call Us",
        value: "+91 79824 97500",
        description: "Speak with our team for product enquiries.",
        href: "tel:+917982497500",
    },
    {
        icon: Mail,
        title: "Email Us",
        value: "globalsalesindia8@gmail.com",
        description: "Send us your questions and requirements.",
        href: "mailto:globalsalesindia8@gmail.com",
    },
    {
        icon: MapPin,
        title: "Visit Us",
        value: "Khasra no. 50/15, min 0-14 and 50/6 Pehlad pur banger, New Delhi, Delhi - 110042, India",
        description: "Connect with our team at our business location.",
        href: "#location",
    },
];

export default function ContactContent() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
    });

    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Connect this form to your backend or email service.
        console.log("Contact form:", formData);
        setSubmitted(true);
    };

    return (
        <section className="relative overflow-hidden bg-[#FDFCFA] py-10 sm:py-12 lg:py-15">
            <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">

                {/* TOP CONTACT CARDS */}
                <div className="grid gap-4 md:grid-cols-3">
                    {CONTACTS.map((item, index) => {
                        const Icon = item.icon;

                        return (
                            <motion.a
                                key={item.title}
                                href={item.href}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.12 }}
                                className={`group relative min-h-[165px] overflow-hidden rounded-[18px] border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${index === 1
                                    ? "border-[#076B15] bg-[#076B15] text-white!"
                                    : "border-[#153D43]/10 bg-[#F1F2E9] text-[#153D43]"
                                    }`}
                            >
                                <div
                                    className={`mb-5 grid h-10 w-10 place-items-center rounded-full ${index === 1
                                        ? "bg-white/15 text-white!"
                                        : "bg-[#076B15] text-white!"
                                        }`}
                                >
                                    <Icon size={19} />
                                </div>

                                <h3 className="text-sm font-extrabold">
                                    {item.title}
                                </h3>

                                <p className="mt-2 text-sm font-bold">
                                    {item.value}
                                </p>

                                <p
                                    className={`mt-2 text-[10px] leading-5 ${index === 1 ? "text-white/70!" : "text-[#788078]!"
                                        }`}
                                >
                                    {item.description}
                                </p>

                                <ArrowUpRight
                                    size={17}
                                    className="absolute right-5 top-6 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                                />
                            </motion.a>
                        );
                    })}
                </div>

                {/* LOWER CONTACT AREA */}
                <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1fr_0.95fr] lg:gap-16">
                    {/* LEFT: WORKING HOURS + MAP */}
                    <motion.div
                        initial={{ opacity: 0, x: -25 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <span className="text-[10px] font-extrabold tracking-[2px] text-[#076B15]">
                            WE'RE HERE TO HELP
                        </span>

                        <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-[#153D43] sm:text-4xl">
                            Let's Start a
                            <span className="text-[#076B15]"> Conversation!</span>
                        </h2>

                        <p className="mt-2 max-w-lg text-sm leading-6 text-[#758078]">
                            Whether you have a product enquiry, need assistance
                            or want to discuss your business requirements,
                            get in touch with our team.
                        </p>

                        {/* Working hours */}
                        <div className="mt-5 rounded-2xl border border-[#153D43]/10 bg-[#F3F4ED] p-5 sm:p-6">
                            <div className="flex items-center gap-3">
                                <div className="grid h-10 w-10 place-items-center rounded-full bg-[#076B15] text-white">
                                    <Clock3 size={18} />
                                </div>

                                <div>
                                    <h3 className="text-sm font-extrabold text-[#153D43]">
                                        Our Working Time
                                    </h3>
                                    <p className="mt-1 text-[10px] text-[#7B857C]">
                                        We're available to assist you.
                                    </p>
                                </div>
                            </div>

                            <div className="mt-5 space-y-3 border-t border-[#153D43]/10 pt-4 text-xs">
                                <div className="flex justify-between gap-4">
                                    <span className="text-[#65736A]">Monday – Saturday</span>
                                    <span className="font-bold text-[#153D43]">
                                        [Business hours]
                                    </span>
                                </div>

                                <div className="flex justify-between gap-4">
                                    <span className="text-[#65736A]">Sunday</span>
                                    <span className="font-bold text-[#B94813]">
                                        Closed
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Location map */}
                        <div id="location" className="mt-5">
                            <h3 className="mb-2 flex items-center gap-2 text-lg font-extrabold text-[#153D43]">
                                <MapPin size={19} className="text-[#076B15]" />
                                Our Location
                            </h3>

                            <div className="h-[240px] overflow-hidden rounded-2xl border border-[#153D43]/10 bg-[#E8ECE5] sm:h-[290px]">
                                <iframe
                                    title="Global Sales location map"
                                    src="https://www.google.com/maps?q=Khasra+no.+50%2F15,+min+0-14+and+50%2F6+Pehlad+pur+banger,+New+Delhi,+Delhi+-+110042,+India&output=embed"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    allowFullScreen
                                />
                            </div>
                        </div>
                    </motion.div>

                    {/* RIGHT: CONTACT FORM */}
                    <motion.div
                        initial={{ opacity: 0, x: 25 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="rounded-[22px] border border-[#153D43]/10 bg-white p-6 shadow-[0_15px_50px_rgba(21,61,67,0.07)] sm:p-5 lg:p-6"
                    >
                        <div className="text-[10px] font-extrabold text-center tracking-[2px] text-[#076B15]">
                            CONTACT OUR TEAM
                        </div>

                        <h2 className="mt-1 text-3xl font-extrabold text-center text-[#153D43]">
                            Get In Touch!
                        </h2>

                        <form onSubmit={handleSubmit} className="mt-5 space-y-5">

                            {/* Name */}
                            <div>
                                <label
                                    htmlFor="contact-name"
                                    className="mb-2 block text-xs font-bold text-[#153D43]"
                                >
                                    Name
                                </label>

                                <input
                                    id="contact-name"
                                    name="name"
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your name"
                                    className="h-12 w-full rounded-full border border-[#153D43]/10 bg-[#F5F5EF] px-5 text-xs text-[#153D43] outline-none transition focus:border-[#076B15] focus:bg-white"
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label
                                    htmlFor="contact-email"
                                    className="mb-2 block text-xs font-bold text-[#153D43]"
                                >
                                    Email Address
                                </label>

                                <input
                                    id="contact-email"
                                    name="email"
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    className="h-12 w-full rounded-full border border-[#153D43]/10 bg-[#F5F5EF] px-5 text-xs text-[#153D43] outline-none transition focus:border-[#076B15] focus:bg-white"
                                />
                            </div>

                            {/* Phone */}
                            <div>
                                <label
                                    htmlFor="contact-phone"
                                    className="mb-2 block text-xs font-bold text-[#153D43]"
                                >
                                    Phone Number
                                </label>

                                <input
                                    id="contact-phone"
                                    name="phone"
                                    type="tel"
                                    required
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="Enter your phone number"
                                    className="h-12 w-full rounded-full border border-[#153D43]/10 bg-[#F5F5EF] px-5 text-xs text-[#153D43] outline-none transition focus:border-[#076B15] focus:bg-white"
                                />
                            </div>

                            {/* Message */}
                            <div>
                                <label
                                    htmlFor="contact-message"
                                    className="mb-2 block text-xs font-bold text-[#153D43]"
                                >
                                    Message
                                </label>

                                <textarea
                                    id="contact-message"
                                    name="message"
                                    required
                                    rows={5}
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Write your message..."
                                    className="w-full resize-none rounded-2xl border border-[#153D43]/10 bg-[#F5F5EF] px-5 py-4 text-xs text-[#153D43] outline-none transition focus:border-[#076B15] focus:bg-white"
                                />
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                className="group inline-flex items-center gap-3 rounded-full bg-[#076B15] py-3 pl-6 pr-3 text-xs font-bold text-white transition hover:bg-[#0E4A63]"
                            >
                                Send Message

                                <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#076B15] transition-transform group-hover:translate-x-1">
                                    <Send size={14} />
                                </span>
                            </button>

                            {submitted && (
                                <p className="text-xs font-medium text-[#076B15]">
                                    Your form was submitted in the browser. Connect a backend
                                    or email service to send the enquiry.
                                </p>
                            )}

                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
