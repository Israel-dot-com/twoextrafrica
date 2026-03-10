import React from "react";
import Image from "next/image";
import Link from "next/link";

const products = [
    {
        name: "Ruby Blazer",
        category: "Lux Blazer",
        price: "$129",
        originalPrice: "$149",
        image1: "/ruby1.png",
        image2: "/ruby2.png",
        link: "#",
    },
    {
        name: "Opal Blazer",
        category: "Lux Blazer",
        price: "$129",
        originalPrice: "$149",
        image1: "/green1.png",
        image2: "/green2.png",
        link: "#",
    },
    {
        name: "Emerald Blazer",
        category: "Lux Blazer",
        price: "$129",
        originalPrice: "$149",
        image1: "/green3.png",
        image2: "/green4.png",
        link: "#",
    },
];

export default function Product() {
    return (
        <section className="w-full bg-white text-black py-20 md:py-32 px-5 sm:px-6 lg:px-8 font-sans">
            <div className="max-w-[1400px] mx-auto">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 md:pb-12 border-b border-gray-200 mb-12 md:mb-16">
                    <div>
                        <h3 className="text-[11px] md:text-[12px] font-medium tracking-[0.2em] text-[#444] uppercase mb-4">
                            New Collection
                        </h3>
                        <h2 className="font-serif text-[42px] md:text-[54px] lg:text-[60px] leading-none uppercase text-black tracking-tight">
                            Royal Isiagu
                        </h2>
                    </div>
                    <div className="mt-8 md:mt-0">
                        <Link
                            href="#"
                            className="inline-flex items-center justify-center border border-black px-8 py-3.5 text-[13px] md:text-[14px] font-medium hover:bg-black hover:text-white transition-colors duration-300 uppercase tracking-widest bg-transparent text-black"
                        >
                            See All Products
                        </Link>
                    </div>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 lg:gap-10">
                    {products.map((product, index) => (
                        <div key={index} className="group cursor-pointer flex flex-col">
                            {/* Image Container */}
                            <div className="relative aspect-[4/5] bg-gray-100 overflow-hidden mb-5">
                                {/* Secondary Image (Revealed on hover) */}
                                <Image
                                    src={product.image2}
                                    alt={`${product.name} alternate view`}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    className="object-cover object-center absolute inset-0 z-0"
                                />
                                {/* Primary Image (Fades out on hover) */}
                                <Image
                                    src={product.image1}
                                    alt={product.name}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    className="object-cover object-center absolute inset-0 z-10 transition-opacity duration-700 ease-in-out group-hover:opacity-0"
                                />

                                {/* Optional Corner Focus Brackets on hover matching screenshot reference */}
                                <div className="absolute inset-5 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none hidden md:block">
                                    <div className="absolute top-0 left-0 w-5 h-5 border-t-[1.5px] border-l-[1.5px] border-white/90"></div>
                                    <div className="absolute top-0 right-0 w-5 h-5 border-t-[1.5px] border-r-[1.5px] border-white/90"></div>
                                    <div className="absolute bottom-0 left-0 w-5 h-5 border-b-[1.5px] border-l-[1.5px] border-white/90"></div>
                                    <div className="absolute bottom-0 right-0 w-5 h-5 border-b-[1.5px] border-r-[1.5px] border-white/90"></div>
                                </div>
                            </div>

                            {/* Text Info Container */}
                            <div className="flex justify-between items-start px-0.5">
                                <div className="flex flex-col">
                                    <h4 className="text-[19px] lg:text-[21px] font-medium leading-tight tracking-tight">
                                        {product.name}
                                    </h4>
                                    <p className="text-gray-500 text-[15px] lg:text-[16px] font-normal leading-tight mt-1.5 opacity-90">
                                        {product.category}
                                    </p>
                                </div>
                                <div className="flex flex-col items-end">
                                    <p className="text-[19px] lg:text-[21px] font-medium leading-tight">
                                        {product.price}
                                    </p>
                                    <p className="text-[#a0a0a0] text-[15px] lg:text-[16px] line-through leading-tight mt-1.5 font-light">
                                        {product.originalPrice}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
