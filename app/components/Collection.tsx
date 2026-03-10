import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import frizzle from "../assets/frizzle.png";

const collections = [
    {
        title: "SUITS",
        image: "/suit.png",
        link: "#",
    },
    {
        title: "TWO PIECE",
        image: "/twopiece.png",
        link: "#",
    },
    {
        title: "CASUALS",
        image: "/casual.png",
        link: "#",
    }
];

export default function Collection() {
    return (
        <section className="w-full flex flex-col lg:flex-row h-auto lg:h-[85vh]">
            {collections.map((item, idx) => (
                <Link
                    href={item.link}
                    key={idx}
                    className="relative w-full lg:w-1/3 h-[55vh] lg:h-full group overflow-hidden block"
                >
                    {/* Background Image */}
                    <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover object-center transition-transform duration-1000 group-hover:scale-105"
                        sizes="(max-width: 1024px) 100vw, 33vw"
                    />

                    {/* Frizzle Overlay */}
                    <div
                        className="absolute inset-0 pointer-events-none mix-blend-soft-light z-[5] opacity-30"
                        style={{
                            backgroundImage: `url(${frizzle.src})`,
                            backgroundRepeat: 'repeat',
                        }}
                    />

                    {/* Dark Overlay - always slight overlay, darker on hover */}
                    <div className="absolute inset-0 bg-black/20 transition-colors duration-500 group-hover:bg-black/40" />

                    {/* Centered Title */}
                    <div className="absolute inset-0 flex items-center justify-center p-4 z-10 pointer-events-none">
                        <h2 className="text-white text-[20px] md:text-[22px] font-sans tracking-[0.05em] font-medium transition-transform duration-500 lg:group-hover:-translate-y-3">
                            {item.title}
                        </h2>
                    </div>

                    {/* Hover Elements: Borders and Link (Visible always on mobile, hover on desktop) */}
                    <div className="absolute inset-5 md:inset-8 opacity-100 lg:opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end items-center pb-2 z-20 pointer-events-none">

                        {/* Corner Brackets */}
                        <div className="absolute inset-0">
                            {/* Top Left */}
                            <div className="absolute top-0 left-0 w-5 h-5 md:w-8 md:h-8 border-t border-l border-white/90" />
                            {/* Top Right */}
                            <div className="absolute top-0 right-0 w-5 h-5 md:w-8 md:h-8 border-t border-r border-white/90" />
                            {/* Bottom Left */}
                            <div className="absolute bottom-0 left-0 w-5 h-5 md:w-8 md:h-8 border-b border-l border-white/90" />
                            {/* Bottom Right */}
                            <div className="absolute bottom-0 right-0 w-5 h-5 md:w-8 md:h-8 border-b border-r border-white/90" />
                        </div>

                        {/* SEE COLLECTIONS text */}
                        <span className="text-white text-[12px] md:text-[13px] tracking-[0.15em] font-medium uppercase flex items-center gap-2 mb-2 md:mb-6">
                            SEE COLLECTIONS
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17l9.2-9.2M17 17V7H7" /></svg>
                        </span>
                    </div>
                </Link>
            ))}
        </section>
    )
}
