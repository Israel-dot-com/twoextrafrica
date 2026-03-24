import React from "react";
import Image from "next/image";
import Link from "next/link";
import frizzle from "../assets/frizzle.png";

export default function Story() {
    return (
        <section id="story" className=" relative w-full h-[70vh] md:h-[90vh] min-h-[500px] flex items-center justify-center font-sans overflow-hidden">
            {/* Background Image */}
            <Image
                src="/image copy 3.png"
                alt="Brand Story"
                fill
                sizes="100vw"
                className="object-cover object-center z-0"
                priority
            />

            {/* Frizzle Overlay */}
            <div
                className="absolute inset-0 pointer-events-none mix-blend-soft-light z-[5] opacity-40"
                style={{
                    backgroundImage: `url(${frizzle.src})`,
                    backgroundRepeat: 'repeat',
                }}
            />

            {/* Very Subtle Dark Overlay for better text readability */}
            <div className="absolute inset-0 bg-black/10 z-10"></div>

            {/* Content */}
            <div className="relative z-20 flex flex-col items-center justify-center text-center px-5 max-w-[900px]">
                <h2 className="font-serif text-[40px] sm:text-[48px] md:text-[56px] lg:text-[64px] leading-[1.1] text-white uppercase tracking-tight mb-8 md:mb-12">
                    Embrace Independence <br className="hidden sm:block" />
                    and Redefine <br className="hidden sm:block" />
                    Your Fashion
                </h2>

                <Link
                    href="#"
                    className="inline-flex items-center justify-center border border-white/80 px-8 py-3.5 text-[12px] md:text-[13px] font-medium text-white hover:bg-white hover:text-black transition-colors duration-300 uppercase tracking-widest bg-transparent"
                >
                    Our Story
                </Link>
            </div>
        </section>
    );
}
