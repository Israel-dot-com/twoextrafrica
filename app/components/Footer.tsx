import React from "react";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-[#111111] text-white pt-16 font-sans overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row justify-between mb-16 lg:mb-24 gap-y-16 lg:gap-x-12">
                    {/* Links Section */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-12 lg:gap-x-24 w-full lg:w-3/5">
                        {/* Shop Column */}
                        <div className="col-span-1">
                            <h3 className="text-[13px] text-gray-400 font-medium mb-6 uppercase tracking-wider">
                                Shop
                            </h3>
                            <ul className="space-y-4">
                                {[
                                    "Catalog",
                                    "Suits",
                                    "Two Piece",
                                    "Uncategorized",
                                    "Agbada",
                                    "Isiagu",
                                ].map((item) => (
                                    <li key={item}>
                                        <Link
                                            href="#"
                                            className="text-[15px] text-gray-200 hover:text-white transition-colors"
                                        >
                                            {item}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Navigation Column */}
                        <div className="col-span-1">
                            <h3 className="text-[13px] text-gray-400 font-medium mb-6 uppercase tracking-wider">
                                Navigation
                            </h3>
                            <ul className="space-y-4">
                                {[
                                    "Home",
                                    "Our Story",
                                    "Blog",
                                    "Contact",
                                    "Privacy Policy",
                                    "404",
                                ].map((item) => (
                                    <li key={item}>
                                        <Link
                                            href="/"
                                            className="text-[15px] text-gray-200 hover:text-white transition-colors"
                                        >
                                            {item}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Social Column */}
                        <div className="col-span-2 sm:col-span-1">
                            <h3 className="text-[13px] text-gray-400 font-medium mb-6 uppercase tracking-wider">
                                Social
                            </h3>
                            <ul className="space-y-4">
                                {[
                                    "X (Twitter)",
                                    "Instagram",
                                    "TikTok",
                                    "YouTube",
                                    "Facebook",
                                ].map((item) => (
                                    <li key={item}>
                                        <Link
                                            href="https://www.instagram.com/twoextrafrica/"
                                            className="text-[15px] text-gray-200 hover:text-white transition-colors"
                                        >
                                            {item}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Subscribe Section */}
                    <div className="w-full lg:w-[380px] xl:w-[420px] flex-shrink-0">
                        <h3 className="text-[13px] text-gray-400 font-medium mb-6 uppercase tracking-wider">
                            Subscribe to Newsletter
                        </h3>
                        <div className="flex w-full items-center border border-gray-600 bg-transparent h-[52px]">
                            <input
                                type="email"
                                placeholder="Your Email"
                                className="bg-transparent text-white px-4 py-2 w-full outline-none placeholder-gray-400 text-[15px]"
                            />
                            <button className="bg-white text-black px-6 h-full text-[14px] mb-[1px] font-medium tracking-wide hover:bg-gray-200 transition-colors whitespace-nowrap">
                                SUBSCRIBE
                            </button>
                        </div>
                    </div>
                </div>

                {/* Copyright Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center text-[13px] text-gray-300 mb-4 space-y-4 md:space-y-0 relative z-10 w-full px-1">
                    <p>Copyright 2025, TwoExtra</p>
                </div>
            </div>

            {/* Huge Text Section */}
            {/* <div className="w-full flex justify-center mt-6 md:mt-10 lg:mt-16 overflow-hidden">
                <div className="font-serif text-[28vw] md:text-[25vw] lg:text-[26vw] leading-[0.7] tracking-tighter uppercase text-[#F3F3F3] w-full text-center mb-[-5%] sm:mb-[-4%] md:mb-[-3%] select-none">
                    BATAVIA
                </div>
            </div> */}
        </footer>
    );
}
