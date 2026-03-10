"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

export default function Overlay() {
    const [isVisible, setIsVisible] = useState(false);
    const [isClosed, setIsClosed] = useState(false);

    useEffect(() => {
        // Show overlay after 6 seconds
        const timer = setTimeout(() => {
            if (!isClosed) {
                setIsVisible(true);
            }
        }, 6000);

        return () => clearTimeout(timer);
    }, [isClosed]);

    if (!isVisible || isClosed) return null;

    return (
        <>
            {/* Optional backdrop if needed, though screenshot shows it just appearing bottom right without dimming the whole background. 
          Actually, the background seems a bit dimmed in the second screenshot. Let's add that. */}
            <div className="fixed inset-0 bg-black/40 z-[90] transition-opacity duration-500"></div>

            {/* Modal */}
            <div className="fixed bottom-0 right-0 md:bottom-8 md:right-8 z-[100] w-full md:w-[650px] h-auto md:h-[400px] bg-white shadow-2xl flex flex-row animate-in slide-in-from-bottom-8 md:slide-in-from-bottom-12 fade-in duration-700 font-sans">

                {/* Left Image Section */}
                <div className="hidden md:block relative w-[45%] h-full bg-gray-100">
                    <Image
                        // Reusing one of the existing blazers as a placeholder 
                        src="/image3.png"
                        alt="Newsletter Model"
                        fill
                        className="object-cover object-center"
                    />
                </div>

                {/* Right Content Section */}
                <div className="relative w-full md:w-[55%] p-8 md:p-10 flex flex-col justify-center">

                    {/* Close Button */}
                    <button
                        onClick={() => setIsClosed(true)}
                        className="absolute top-6 right-6 text-gray-400 hover:text-black transition-colors"
                        aria-label="Close"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>

                    <p className="text-[11px] md:text-[12px] font-medium tracking-[0.2em] text-gray-500 uppercase mb-6 md:mb-8">
                        First Timer?
                    </p>

                    <h2 className="font-serif text-[28px] md:text-[32px] lg:text-[34px] leading-[1.2] uppercase text-black tracking-tight mb-8">
                        Sign up and get 20% off <br /> your first order
                    </h2>

                    <div className="flex w-full items-center border border-gray-200 bg-white h-[50px] mb-4 group focus-within:border-black transition-colors">
                        <input
                            type="email"
                            placeholder="Your Email"
                            className="bg-transparent text-black px-4 py-2 w-full outline-none placeholder-gray-400 text-[15px]"
                        />
                        <button className="h-full px-5 text-black hover:opacity-70 transition-opacity flex items-center justify-center border-l border-transparent">
                            {/* Added a subtle arrow for the submit action */}
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 12h14"></path>
                                <path d="M12 5l7 7-7 7"></path>
                            </svg>
                        </button>
                    </div>

                    <p className="text-[13px] text-gray-500 leading-[1.6]">
                        Subscribe to our newsletter and be the first to hear about our new arrivals, special promotions and online exclusives.
                    </p>

                </div>
            </div>
        </>
    );
}
