import React from "react";
import Link from "next/link";

export default function Hero() {
    return (
        <div className="relative w-full h-[100dvh] min-h-[600px] flex items-end pb-12 sm:pb-16 lg:pb-[88px] overflow-hidden font-sans">
            {/* Background Video */}
            <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover z-0"
                src="/stock.mp4"
            ></video>

            {/* Overlay to subtly darken background for better text readability */}
            <div className="absolute inset-0 bg-black/25 z-10"></div>

            {/* Content Container */}
            <div className="relative z-20 w-full max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-y-10 lg:gap-y-0">

                    {/* Left Column (Heading) */}
                    <div className="w-full lg:w-3/5 text-white">
                        <p className="text-[11px] sm:text-[12px] uppercase tracking-[0.25em] mb-4 sm:mb-6 font-medium opacity-90">
                            EST..2020
                        </p>
                        <h1 className="font-serif text-[44px] sm:text-[56px] md:text-[68px] lg:text-[76px] xl:text-[84px] leading-[1.02] tracking-normal uppercase">
                            Style that commands <br className="hidden sm:block" />
                            the room
                        </h1>
                    </div>

                    {/* Right Column (Description and Button) */}
                    <div className="w-full lg:w-[320px] xl:w-[360px] flex flex-col gap-6 lg:mb-2 text-white">
                        <p className="text-[15px] sm:text-[16px] leading-[1.6] opacity-95">
                            Every piece begins with the finest fabric selection — then shaped with precise, clean tailoring into garments built for presence and longevity.
                        </p>

                        <Link
                            href="/shop"
                            className="group flex items-center justify-between bg-white text-black px-6 py-4 sm:py-[18px] w-full hover:bg-gray-100 transition-colors"
                        >
                            <span className="text-[13px] font-medium tracking-[0.1em] uppercase">Shop Now</span>
                            <svg
                                className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                    </div>

                </div>
            </div>
        </div>
    );
}
