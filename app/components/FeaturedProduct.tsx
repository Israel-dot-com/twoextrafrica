"use client";

import React, { useState } from "react";
import Image from "next/image";
import frizzle from "../assets/frizzle.png";

const images = [
    "/floral1.png",
    "/floral2.png",
    "/floral3.png",
    "/floral4.png",
];

export default function FeaturedProduct() {
    const [activeImage, setActiveImage] = useState(0);

    return (
        <section className="w-full bg-white text-black py-16 md:py-24 font-sans">
            <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8">

                <div className="flex flex-col md:flex-row md:items-stretch gap-x-12 lg:gap-x-20">

                    {/* Left: Image Viewer */}
                    <div className="w-full md:w-1/2 relative bg-gray-100 mb-10 md:mb-0">
                        {/* Main Active Image */}
                        <div className="relative w-full aspect-[4/5] md:aspect-[3/4] lg:aspect-[4/5] overflow-hidden">
                            <Image
                                src={images[activeImage]}
                                alt="Floral White Dress"
                                fill
                                sizes="(max-width: 768px) 100vw, 50vw"
                                className="object-cover object-center transition-opacity duration-300"
                                priority
                            />

                            {/* Frizzle Overlay for Main Image */}
                            <div
                                className="absolute inset-0 pointer-events-none mix-blend-soft-light z-0 opacity-15"
                                style={{
                                    backgroundImage: `url(${frizzle.src})`,
                                    backgroundRepeat: 'repeat',
                                }}
                            />

                            {/* Overlay Thumbnails on bottom left */}
                            <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 flex space-x-2 z-10">
                                {images.map((img, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setActiveImage(idx)}
                                        className={`relative w-[60px] h-[75px] md:w-[70px] md:h-[85px] overflow-hidden transition-all duration-300 ${activeImage === idx
                                            ? "border-[1.5px] border-white z-20"
                                            : "opacity-70 hover:opacity-100"
                                            }`}
                                    >
                                        <Image
                                            src={img}
                                            alt={`Thumbnail ${idx + 1}`}
                                            fill
                                            sizes="80px"
                                            className="object-cover object-center z-0"
                                        />

                                        {/* Frizzle Overlay for Thumbnails */}
                                        <div
                                            className="absolute inset-0 pointer-events-none mix-blend-soft-light z-10 opacity-10"
                                            style={{
                                                backgroundImage: `url(${frizzle.src})`,
                                                backgroundRepeat: 'repeat',
                                                backgroundPosition: 'center',
                                            }}
                                        />

                                        {/* Dark overlay for inactive to match reference */}
                                        {activeImage !== idx && (
                                            <div className="absolute inset-0 bg-black/20 z-20"></div>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right: Product Details */}
                    <div className="w-full md:w-1/2 flex flex-col pt-0 md:pt-4 lg:pt-8 pr-0 lg:pr-12">

                        {/* Header: ONE PIECE & SEE ALL */}
                        <div className="flex justify-between items-center pb-6 border-b border-gray-200">
                            <h2 className="font-serif text-[26px] md:text-[28px] lg:text-[32px] uppercase tracking-wide">
                                One Piece
                            </h2>
                            <button className="border border-black px-6 py-2 md:px-8 md:py-2.5 text-[13px] md:text-[14px] uppercase font-medium hover:bg-black hover:text-white transition-colors">
                                See All
                            </button>
                        </div>

                        {/* Product Title & Price */}
                        <div className="pt-8 pb-8 border-b border-gray-100">
                            <h1 className="text-[24px] md:text-[26px] font-medium leading-tight mb-3">
                                Floral White Dress
                            </h1>
                            <div className="flex items-baseline gap-3 mb-4">
                                <span className="text-[26px] md:text-[28px] font-bold tracking-tight">
                                    $129
                                </span>
                                <span className="text-[17px] md:text-[18px] text-gray-400 line-through font-light">
                                    $149
                                </span>
                            </div>

                            {/* Stars & Reviews */}
                            <div className="flex items-center gap-2 text-yellow-400">
                                <div className="flex">
                                    {[...Array(5)].map((_, i) => (
                                        <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                                        </svg>
                                    ))}
                                </div>
                                <span className="text-gray-500 text-[14px] font-medium ml-1">
                                    (12)
                                </span>
                            </div>
                        </div>

                        {/* Features (Safe Payment, etc) */}
                        <div className="py-8 grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 text-[15px] text-gray-800">
                            <div className="flex items-center gap-3">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-80">
                                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                                    <line x1="3" y1="6" x2="21" y2="6"></line>
                                    <path d="M16 10a4 4 0 0 1-8 0"></path>
                                </svg>
                                <span className="font-medium opacity-90">Safe Payment</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-80">
                                    <rect x="1" y="3" width="15" height="13"></rect>
                                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                                    <circle cx="5.5" cy="18.5" r="2.5"></circle>
                                    <circle cx="18.5" cy="18.5" r="2.5"></circle>
                                </svg>
                                <span className="font-medium opacity-90">Free Shipping</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-80">
                                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                                    <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                                    <line x1="12" y1="22.08" x2="12" y2="12"></line>
                                </svg>
                                <span className="font-medium opacity-90">Delivery in 2-5 days</span>
                            </div>
                        </div>

                        {/* Order Now Button */}
                        <button className="w-full bg-[#111] hover:bg-black text-white py-[18px] text-[14px] uppercase tracking-[0.05em] font-medium transition-colors duration-300 mt-2">
                            Order Now
                        </button>

                        {/* Description Text */}
                        <div className="mt-12">
                            <h3 className="text-[14px] uppercase tracking-[0.15em] font-bold text-black mb-5">
                                Description
                            </h3>
                            <p className="text-[15px] text-gray-600 leading-[1.7] opacity-90 font-medium max-w-[95%]">
                                This Floral Fantasy dress features a flowy, lightweight polyester blend that&apos;s wrinkle-resistant and perfect for adding a vibrant touch to any occasion.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
