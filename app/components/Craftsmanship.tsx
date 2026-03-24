import React from "react";
import Link from "next/link";

const pricingGuide = [
    { label: "Kaftans",            price: "₦160,000" },
    { label: "Suits",              price: "₦200,000" },
    { label: "Agbadas",            price: "₦250,000" },
    { label: "Two-piece sets",     price: "₦120,000" },
    { label: "Heritage pieces",    price: "₦270,000" },
    { label: "Jalabias",           price: "₦160,000" },
];

export default function Craftsmanship() {
    return (
        <section className="w-full bg-white text-black py-20 md:py-32 px-5 sm:px-6 lg:px-8 font-sans border-t border-gray-100">
            <div className="max-w-[1400px] mx-auto">

                <div className="flex flex-col lg:flex-row lg:gap-24 xl:gap-36">

                    {/* Left: Brand Statement */}
                    <div className="w-full lg:w-1/2 mb-16 lg:mb-0">
                        <p className="text-[11px] md:text-[12px] font-medium tracking-[0.2em] text-[#888] uppercase mb-6">
                            Our Craft
                        </p>
                        <h2 className="font-serif text-[34px] md:text-[42px] lg:text-[48px] leading-[1.1] uppercase tracking-tight mb-8 text-black">
                            Made with intention
                        </h2>
                        <p className="text-[15px] md:text-[16px] text-gray-600 leading-[1.75] font-light max-w-[520px] mb-8">
                            Crafted with intention using the finest fabrics, each garment is tailored
                            with precision and finished with clean, refined seams. Our pieces are made
                            to measure, with pricing that reflects the uniqueness of every design.
                        </p>
                        <Link
                            href="/shop"
                            className="inline-flex items-center gap-3 text-[13px] font-medium tracking-[0.1em] uppercase text-black border-b border-black pb-0.5 hover:opacity-60 transition-opacity"
                        >
                            Explore the collection
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                    </div>

                    {/* Right: Pricing Guide */}
                    <div className="w-full lg:w-1/2 lg:pt-[68px]">
                        <p className="text-[11px] md:text-[12px] font-medium tracking-[0.2em] text-[#888] uppercase mb-6">
                            Starting from
                        </p>
                        <div className="divide-y divide-gray-100">
                            {pricingGuide.map(({ label, price }) => (
                                <div key={label} className="flex justify-between items-baseline py-5">
                                    <span className="text-[16px] md:text-[17px] font-light text-black tracking-tight">
                                        {label}
                                    </span>
                                    <span className="text-[15px] md:text-[16px] font-medium text-black tabular-nums">
                                        {price}
                                    </span>
                                </div>
                            ))}
                        </div>
                        <p className="text-[13px] text-gray-400 font-light mt-6 leading-relaxed">
                            Final pricing depends on fabric selection, design complexity, and customisation.{" "}
                            <Link href="/contact" className="underline underline-offset-2 hover:text-black transition-colors">
                                Contact us for a quote.
                            </Link>
                        </p>
                    </div>

                </div>
            </div>
        </section>
    );
}
