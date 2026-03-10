"use client";

import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Image from 'next/image';
import Link from 'next/link';

// Import all images from app/assets/twoextra
import img0 from '@/app/assets/twoextra/image.png';
import img1 from '@/app/assets/twoextra/image1.png';
import img2 from '@/app/assets/twoextra/image2.png';
import img3 from '@/app/assets/twoextra/image3.png';
import img4 from '@/app/assets/twoextra/image4.png';
import img5 from '@/app/assets/twoextra/image5.png';
import img6 from '@/app/assets/twoextra/image copy 2.png';
import img7 from '@/app/assets/twoextra/image copy 3.png';
import img8 from '@/app/assets/twoextra/image copy 4.png';
import img9 from '@/app/assets/twoextra/image copy 5.png';
import img10 from '@/app/assets/twoextra/image copy 6.png';
import img11 from '@/app/assets/twoextra/image copy 7.png';
import img12 from '@/app/assets/twoextra/image copy 8.png';
import img13 from '@/app/assets/twoextra/image copy 9.png';
import img14 from '@/app/assets/twoextra/image copy 10.png';
import img15 from '@/app/assets/twoextra/image copy 11.png';
import img16 from '@/app/assets/twoextra/image copy 12.png';
import img17 from '@/app/assets/twoextra/image copy 13.png';
import img18 from '@/app/assets/twoextra/image copy 14.png';
import img19 from '@/app/assets/twoextra/image copy 15.png';
import img20 from '@/app/assets/twoextra/image copy 16.png';
import img21 from '@/app/assets/twoextra/image copy 17.png';
import img22 from '@/app/assets/twoextra/image copy 18.png';
import img23 from '@/app/assets/twoextra/image copy 19.png';
import img24 from '@/app/assets/twoextra/image copy 20.png';

export const products = [
    { id: 0, name: "Blue Jalabia", slug: "blue-jalabia", category: "Jalabia", price: "$129", originalPrice: "$149", image: img0, images: [img0, img0, img0] },
    { id: 1, name: "Casual Two Piece", slug: "casual-two-piece", category: "Uncategorized", price: "$129", originalPrice: "$149", image: img1, images: [img1, img1, img1] },
    { id: 2, name: "Ruby Jalabia", slug: "ruby-jalabia", category: "Jalabia", price: "$129", originalPrice: "$149", image: img2, images: [img2, img2, img2] },
    { id: 3, name: "Silk Jalabia", slug: "silk-jalabia", category: "Jalabia", price: "$129", originalPrice: "$149", image: img3, images: [img3, img3, img3] },
    { id: 4, name: "Navy Kaftan", slug: "navy-kaftan", category: "Kaftan", price: "$129", originalPrice: "$149", image: img4, images: [img4, img4, img4] },
    { id: 5, name: "Green Kaftan ", slug: "green-kaftan", category: "Kaftan", price: "$129", originalPrice: "$149", image: img5, images: [img5, img5, img5] },
    { id: 6, name: "Bronze Kaftan", slug: "bronze-kaftan", category: "Kaftan", price: "$129", originalPrice: "$149", image: img6, images: [img6, img6, img6] },
    { id: 7, name: "Ivory Kaftan", slug: "ivory-kaftan", category: "Kaftan", price: "$129", originalPrice: "$149", image: img7, images: [img7, img7, img7] },
    { id: 8, name: "Dark Green Kaftan", slug: "dark-green-kaftan", category: "Kaftan", price: "$129", originalPrice: "$149", image: img8, images: [img8, img8, img8] },
    { id: 9, name: "South South Wrapper", slug: "south-south-wrapper", category: "Heritage", price: "$129", originalPrice: "$149", image: img9, images: [img9, img9, img9] },
    { id: 10, name: "White Heritage", slug: "white-heritage", category: "Heritage", price: "$129", originalPrice: "$149", image: img10, images: [img10, img10, img10] },
    { id: 11, name: "Green Heritage", slug: "green-heritage", category: "Heritage", price: "$129", originalPrice: "$149", image: img11, images: [img11, img11, img11] },
    { id: 12, name: "Ruby Heritage", slug: "ruby-heritage", category: "Heritage", price: "$129", originalPrice: "$149", image: img12, images: [img12, img12, img12] },
    { id: 13, name: "Isiagu White", slug: "isiagu-white", category: "Heritage", price: "$129", originalPrice: "$149", image: img13, images: [img13, img13, img13] },
    { id: 14, name: "Isiagu Red", slug: "isiagu-red", category: "Heritage", price: "$129", originalPrice: "$149", image: img14, images: [img14, img14, img14] },
    { id: 15, name: "Isiagu Black", slug: "isiagu-black", category: "Heritage", price: "$129", originalPrice: "$149", image: img15, images: [img15, img15, img15] },
    { id: 16, name: "White Agbada", slug: "white-agbada", category: "Heritage", price: "$129", originalPrice: "$149", image: img16, images: [img16, img16, img16] },
    { id: 17, name: "Emerald Agbada", slug: "emerald-agbada", category: "Heritage", price: "$129", originalPrice: "$149", image: img17, images: [img17, img17, img17] },
    { id: 18, name: "Green Suit", slug: "green-suit", category: "Suits", price: "$129", originalPrice: "$149", image: img18, images: [img18, img18, img18] },
    { id: 19, name: "Ivory Aso Oke", slug: "ivory-aso-oke", category: "Two Piece", price: "$129", originalPrice: "$149", image: img19, images: [img19, img19, img19] },
    { id: 20, name: "Ivory Shirt", slug: "ivory-shirt", category: "Two Piece", price: "$129", originalPrice: "$149", image: img20, images: [img20, img20, img20] },
    { id: 21, name: "Brown Corduroy Two Piece", slug: "brown-corduroy-two-piece", category: "Two Piece", price: "$129", originalPrice: "$149", image: img21, images: [img21, img21, img21] },
    { id: 22, name: "Red Blazer", slug: "red-blazer", category: "Suits", price: "$129", originalPrice: "$149", image: img22, images: [img22, img22, img22] },
    { id: 23, name: "Black Suit", slug: "black-suit", category: "Suits", price: "$129", originalPrice: "$149", image: img23, images: [img23, img23, img23] },
    { id: 24, name: "Emerald Crest", slug: "emerald-crest", category: "Suits", price: "$129", originalPrice: "$149", image: img24, images: [img24, img24, img24] }
];

const categories = ["All", "Suits", "Two Piece", "Jalabia", "Kaftan", "Heritage", "Uncategorized"];

export default function ShopPage() {
    const [selectedCategory, setSelectedCategory] = useState("All");

    const filteredProducts = selectedCategory === "All"
        ? products
        : products.filter(p => p.category === selectedCategory);

    return (
        <div className="min-h-screen bg-white text-black font-sans">
            <Navbar />

            {/* Main Container */}
            <main className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8 py-10 md:py-16">

                {/* Page Title */}
                <h1 className="font-serif text-[50px] md:text-[60px] lg:text-[70px] leading-tight uppercase tracking-tight text-center md:text-left border-b border-gray-100 py-20 mb-8 md:mb-12">
                    SHOP
                </h1>

                {/* Filters */}
                <div className="flex flex-wrap items-center gap-4 md:gap-8 mb-12">
                    {categories.map((category, index) => (
                        <button
                            key={index}
                            onClick={() => setSelectedCategory(category)}
                            className={`text-[15px] md:text-[16px] tracking-wide whitespace-nowrap px-4 py-2 hover:opacity-70 transition-opacity ${category === selectedCategory ? "border border-black" : ""
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-12 gap-x-6 md:gap-x-10">
                    {filteredProducts.map((product) => (
                        <Link href={`/shop/${product.slug}`} key={product.id} className="group cursor-pointer flex flex-col">
                            {/* Image Container */}
                            <div className="relative aspect-[4/5] bg-gray-50 overflow-hidden mb-5">
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    className="object-cover object-center absolute inset-0 transition-transform duration-700 ease-in-out group-hover:scale-105"
                                    placeholder="blur"
                                />
                            </div>

                            {/* Text Info Container */}
                            <div className="flex justify-between items-start">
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
                        </Link>
                    ))}
                </div>

            </main>

            <Footer />
        </div>
    );
}
