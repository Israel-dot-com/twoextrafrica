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

// Category → starting price mapping
export const categoryPricing: Record<string, string> = {
    Kaftan: "From ₦160,000",
    Suits: "From ₦200,000",
    Agbada: "From ₦250,000",
    "Two Piece": "From ₦120,000",
    Heritage: "From ₦270,000",
    Jalabia: "From ₦160,000",
    Uncategorized: "Price on request",
};

export const products = [
    { id: 0,  name: "Blue Jalabia",              slug: "blue-jalabia",              category: "Jalabia",      description: "A flowing silhouette in rich blue, finished with hand-stitched detailing.",                              image: img0,  images: [img0,  img0,  img0]  },
    { id: 1,  name: "Casual Two Piece",           slug: "casual-two-piece",          category: "Two Piece",    description: "Relaxed elegance — premium breathable fabric cut for ease and refinement.",                           image: img1,  images: [img1,  img1,  img1]  },
    { id: 2,  name: "Ruby Jalabia",               slug: "ruby-jalabia",              category: "Jalabia",      description: "Deep ruby tones meet precise seam work for a commanding presence.",                                   image: img2,  images: [img2,  img2,  img2]  },
    { id: 3,  name: "Silk Jalabia",               slug: "silk-jalabia",              category: "Jalabia",      description: "Draped in premium silk-blend fabric with a clean, measured finish.",                                 image: img3,  images: [img3,  img3,  img3]  },
    { id: 4,  name: "Navy Kaftan",                slug: "navy-kaftan",               category: "Kaftan",       description: "Classic navy in a refined kaftan cut — structured, breathable, and precise.",                       image: img4,  images: [img4,  img4,  img4]  },
    { id: 5,  name: "Green Kaftan",               slug: "green-kaftan",              category: "Kaftan",       description: "Crafted from premium breathable fabric with a clean, elevated finish.",                              image: img5,  images: [img5,  img5,  img5]  },
    { id: 6,  name: "Bronze Kaftan",              slug: "bronze-kaftan",             category: "Kaftan",       description: "Rich bronze tones paired with sharp, minimal tailoring.",                                            image: img6,  images: [img6,  img6,  img6]  },
    { id: 7,  name: "Ivory Kaftan",               slug: "ivory-kaftan",              category: "Kaftan",       description: "Understated luxury — crisp ivory with impeccably clean seams.",                                      image: img7,  images: [img7,  img7,  img7]  },
    { id: 8,  name: "Dark Green Kaftan",          slug: "dark-green-kaftan",         category: "Kaftan",       description: "Deep forest tones tailored with structured elegance and refined stitching.",                         image: img8,  images: [img8,  img8,  img8]  },
    { id: 9,  name: "South South Wrapper",        slug: "south-south-wrapper",       category: "Heritage",     description: "A tribute to culture — woven from select heritage fabrics with expert finishing.",                    image: img9,  images: [img9,  img9,  img9]  },
    { id: 10, name: "White Heritage",             slug: "white-heritage",            category: "Heritage",     description: "Pure white craftsmanship. Tailored with precision and cultural depth.",                               image: img10, images: [img10, img10, img10] },
    { id: 11, name: "Green Heritage",             slug: "green-heritage",            category: "Heritage",     description: "Traditional fabric, modern precision — a statement of refined heritage.",                            image: img11, images: [img11, img11, img11] },
    { id: 12, name: "Ruby Heritage",              slug: "ruby-heritage",             category: "Heritage",     description: "Vibrant ruby woven into a heritage piece of quiet authority.",                                       image: img12, images: [img12, img12, img12] },
    { id: 13, name: "Isiagu White",               slug: "isiagu-white",              category: "Heritage",     description: "Classic Isiagu in white — clean, bold, and precisely tailored.",                                    image: img13, images: [img13, img13, img13] },
    { id: 14, name: "Isiagu Red",                 slug: "isiagu-red",                category: "Heritage",     description: "The boldness of red Isiagu, shaped with structured elegance.",                                       image: img14, images: [img14, img14, img14] },
    { id: 15, name: "Isiagu Black",               slug: "isiagu-black",              category: "Heritage",     description: "Understated power. Deep black Isiagu with immaculate seam work.",                                    image: img15, images: [img15, img15, img15] },
    { id: 16, name: "White Agbada",               slug: "white-agbada",              category: "Heritage",     description: "Flowing white Agbada, draped in heritage fabric and finished with ceremony.",                        image: img16, images: [img16, img16, img16] },
    { id: 17, name: "Emerald Agbada",             slug: "emerald-agbada",            category: "Heritage",     description: "An emerald sweep of premium fabric — tailored for presence and occasion.",                          image: img17, images: [img17, img17, img17] },
    { id: 18, name: "Green Suit",                 slug: "green-suit",                category: "Suits",        description: "Tailored with precision stitching and a structured, modern silhouette.",                             image: img18, images: [img18, img18, img18] },
    { id: 19, name: "Ivory Aso Oke",              slug: "ivory-aso-oke",             category: "Two Piece",    description: "Ivory Aso Oke in a two-piece cut — cultural fabric meets refined tailoring.",                        image: img19, images: [img19, img19, img19] },
    { id: 20, name: "Ivory Shirt",                slug: "ivory-shirt",               category: "Two Piece",    description: "A clean ivory set in premium fabric, cut with clean lines and expert finish.",                        image: img20, images: [img20, img20, img20] },
    { id: 21, name: "Brown Corduroy Two Piece",   slug: "brown-corduroy-two-piece",  category: "Two Piece",    description: "Rich corduroy texture in warm brown — crafted for depth and quiet confidence.",                       image: img21, images: [img21, img21, img21] },
    { id: 22, name: "Red Blazer",                 slug: "red-blazer",                category: "Suits",        description: "Sharp and decisive — a bold red blazer with a perfectly structured lapel.",                          image: img22, images: [img22, img22, img22] },
    { id: 23, name: "Black Suit",                 slug: "black-suit",                category: "Suits",        description: "A timeless black suit, cut with architectural precision and refined finish.",                        image: img23, images: [img23, img23, img23] },
    { id: 24, name: "Emerald Crest",              slug: "emerald-crest",             category: "Suits",        description: "Distinct emerald suiting fabric, shaped into a silhouette of measured authority.",                   image: img24, images: [img24, img24, img24] },
];

const categories = ["All", "Suits", "Two Piece", "Jalabia", "Kaftan", "Heritage"];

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

                {/* Refined Shop Header Copy */}
                <p className="text-center text-[15px] md:text-[16px] text-gray-500 font-light leading-relaxed max-w-[640px] mx-auto mb-12 md:mb-16">
                    Each piece is crafted from carefully selected premium fabrics and finished with precise, clean stitching.
                    Pricing varies based on design, fabric, and customisation.
                </p>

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
                    {filteredProducts.map((product) => {
                        const price = categoryPricing[product.category] ?? "Price on request";
                        return (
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
                                        <p className="text-gray-400 text-[13px] lg:text-[14px] font-light leading-tight mt-1.5 tracking-wide">
                                            Premium fabric&nbsp;&bull;&nbsp;Expert tailoring
                                        </p>
                                    </div>
                                    <div className="flex flex-col items-end shrink-0 ml-4">
                                        <p className="text-[15px] lg:text-[16px] font-medium leading-tight text-right">
                                            {price}
                                        </p>
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>

            </main>

            <Footer />
        </div>
    );
}
