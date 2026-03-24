"use client";

import React, { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Image from 'next/image';
import { products, categoryPricing } from '../page';
import { useParams, notFound } from 'next/navigation';
import { generateWhatsAppLink } from '../../lib/whatsapp';

export default function ProductDetailPage() {
    const params = useParams();
    const routeSlug = params?.name as string;

    const product = products.find((p) => p.slug === routeSlug);
    const [activeImage, setActiveImage] = useState(0);

    if (!product) {
        return notFound();
    }

    return (
        <div className="min-h-screen bg-white text-black font-sans flex flex-col">
            <Navbar />

            <main className="flex-grow w-full max-w-[1400px] mx-auto px-5 md:px-12 py-8 mt-20 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">

                    {/* Left Column: Images */}
                    <div className="flex flex-col space-y-4 ">
                        <div className="relative aspect-[4/5] bg-gray-50 overflow-hidden w-full">
                            <Image
                                src={product.images[activeImage]}
                                alt={product.name}
                                fill
                                sizes="(max-width: 768px) 100vw, 50vw"
                                className="object-cover object-center"
                                priority
                            />
                        </div>

                        {/* Thumbnails */}
                        <div className="flex space-x-4 overflow-x-auto pb-2">
                            {product.images.map((img, index) => (
                                <button
                                    key={index}
                                    onClick={() => setActiveImage(index)}
                                    className={`relative w-20 h-24 flex-shrink-0 border-2 transition-all ${activeImage === index ? 'border-black' : 'border-transparent hover:border-gray-300'
                                        }`}
                                >
                                    <Image
                                        src={img}
                                        alt={`${product.name} view ${index + 1}`}
                                        fill
                                        sizes="80px"
                                        className="object-cover object-center"
                                    />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: Product Info */}
                    <div className="flex flex-col pt-4 md:pt-[5%] lg:max-w-xl">
                        <h1 className="text-[28px] lg:text-[34px] font-medium leading-tight mb-3 tracking-tight">
                            {product.name}
                        </h1>

                        <div className="flex flex-wrap items-baseline gap-3 mb-4">
                            <span className="text-[22px] lg:text-[24px] font-medium leading-none">
                                {categoryPricing[product.category] ?? "Price on request"}
                            </span>
                        </div>

                        {/* Stars */}
                        <div className="flex items-center gap-2 mb-10 pb-10 border-b border-gray-100 text-[#FFD700]">
                            <div className="flex">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <svg key={star} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
                                        <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                                    </svg>
                                ))}
                            </div>
                            <span className="text-gray-500 text-[14px] font-light">(14)</span>
                        </div>

                        {/* Features */}
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-4 mb-10 text-[14px] text-black">
                            <div className="flex items-center gap-2.5 font-light">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                                Safe Payment
                            </div>
                            <div className="flex items-center gap-2.5 font-light">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                                </svg>
                                Free Shipping
                            </div>
                            <div className="flex items-center gap-2.5 font-light col-span-2 md:col-span-1">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                </svg>
                                Delivery in 2-5 days
                            </div>
                        </div>

                        {/* CTA */}
                        <a 
                            href={generateWhatsAppLink(product.name)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block text-center w-full bg-[#111] text-white py-4 text-[13px] tracking-[0.1em] font-medium uppercase hover:bg-black transition-colors mb-12"
                        >
                            Order Now
                        </a>

                        {/* Accordions */}
                        <div className="space-y-0">
                            <details className="group py-5 border-t border-gray-200" open>
                                <summary className="flex cursor-pointer list-none items-center justify-between font-medium text-[13px] tracking-[0.15em] uppercase text-black">
                                    <span>Description</span>
                                    <span className="transition group-open:rotate-180 text-gray-400 font-light">
                                        <svg fill="none" height="20" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="20"><path d="M6 9l6 6 6-6"></path></svg>
                                    </span>
                                </summary>
                                <div className="text-gray-600 mt-4 text-[14.5px] font-light leading-relaxed">
                                    The {product.name} is crafted from carefully selected premium fabric and finished with precise, clean stitching — tailored to your measurements.
                                </div>
                            </details>

                            <details className="group py-5 border-t border-gray-200 border-b">
                                <summary className="flex cursor-pointer list-none items-center justify-between font-medium text-[13px] tracking-[0.15em] uppercase text-black">
                                    <span>Materials & Care</span>
                                    <span className="transition group-open:rotate-180 text-gray-400 font-light">
                                        <svg fill="none" height="20" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="20"><path d="M6 9l6 6 6-6"></path></svg>
                                    </span>
                                </summary>
                                <div className="text-gray-600 mt-4 text-[14.5px] font-light leading-relaxed">
                                    Premium fabric care recommended. Hand wash cold or dry clean. Do not bleach. Lay flat to dry.
                                </div>
                            </details>

                            <details className="group py-5 border-b border-gray-200">
                                <summary className="flex cursor-pointer list-none items-center justify-between font-medium text-[13px] tracking-[0.15em] uppercase text-black">
                                    <span>Shipping Information</span>
                                    <span className="transition group-open:rotate-180 text-gray-400 font-light">
                                        <svg fill="none" height="20" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="20"><path d="M6 9l6 6 6-6"></path></svg>
                                    </span>
                                </summary>
                                <div className="text-gray-600 mt-4 text-[14.5px] font-light leading-relaxed">
                                    Nationwide delivery available. Expedited options available. Contact us to discuss delivery for your order.
                                </div>
                            </details>

                            <details className="group py-5 border-b border-gray-200">
                                <summary className="flex cursor-pointer list-none items-center justify-between font-medium text-[13px] tracking-[0.15em] uppercase text-black">
                                    <span>Size Chart</span>
                                    <span className="transition group-open:rotate-180 text-gray-400 font-light">
                                        <svg fill="none" height="20" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="20"><path d="M6 9l6 6 6-6"></path></svg>
                                    </span>
                                </summary>
                                <div className="text-gray-600 mt-4 text-[14.5px] font-light leading-relaxed">
                                    All pieces are made to measure. We will confirm your measurements before production begins.
                                </div>
                            </details>
                        </div>

                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
