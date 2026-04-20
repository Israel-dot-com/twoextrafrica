"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();
    const isHome = pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            // Half of the viewport height (~half the hero height)
            if (window.scrollY > window.innerHeight / 2) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMobileMenuOpen]);

    // Determine navbar styling based on scroll and route
    const navStyles = isScrolled || !isHome
        ? "bg-white text-black shadow-md border-b border-gray-100"
        : "bg-transparent text-white border-b border-transparent";

    const navLinks = [
        { name: "Shop", href: "/shop" },
        { name: "Mens", href: "/shop" },
        { name: "Our Story", href: "/#story" },
        { name: "Contact", href: "/contact" },
    ];

    return (
        <header className="fixed top-0 left-0 right-0 z-50 flex flex-col w-full font-sans">
            {/* Top Banner */}
            <div
                className={`w-full bg-[#111] text-white text-[9px] sm:text-[11px] font-medium tracking-[0.2em] flex items-center justify-center transition-all duration-300 overflow-hidden ${isScrolled ? "max-h-0 opacity-0" : "max-h-12 py-2.5 opacity-100"
                    }`}
            >
                LAUNCH PARTY! 20% OFF WITH CODE TWOLAUNCH
            </div>

            {/* Main Navbar */}
            <nav
                className={`w-full transition-all duration-300 ${navStyles}`}
            >
                <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link
                            href="/"
                            className="font-serif text-[28px] tracking-widest uppercase mt-1"
                        >
                            TwoExtra
                        </Link>
                    </div>

                    {/* Desktop Links */}
                    <div className="hidden md:flex space-x-10 items-center justify-center absolute left-1/2 transform -translate-x-1/2">
                        {navLinks.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="text-[15px] font-normal hover:opacity-70 transition-opacity"
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>

                    {/* Right Icons: Search & Mobile Menu */}
                    <div className="flex items-center space-x-4">
                        {/* Search */}
                        <button
                            className="p-1 hover:opacity-70 transition-opacity"
                            aria-label="Search"
                        >
                            <svg
                                width="22"
                                height="22"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.25"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <circle cx="11" cy="11" r="8" />
                                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                        </button>

                        {/* Divider for mobile */}
                        <div className="md:hidden w-[1px] h-6 bg-current opacity-30 mx-1"></div>

                        {/* Mobile Menu Icon (2 lines) */}
                        <button
                            className="md:hidden p-1 hover:opacity-70 transition-opacity"
                            aria-label="Menu"
                            onClick={() => setIsMobileMenuOpen(true)}
                        >
                            <svg
                                width="28"
                                height="28"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.25"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <line x1="3" y1="10" x2="21" y2="10" />
                                <line x1="3" y1="15" x2="21" y2="15" />
                            </svg>
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <div
                className={`fixed inset-0 z-[100] bg-white text-black transition-transform duration-500 ease-in-out md:hidden flex flex-col ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"}`}
            >
                {/* Header in mobile menu */}
                <div className="h-20 px-5 flex items-center justify-between border-b border-gray-100">
                    <Link
                        href="/"
                        className="font-serif text-[28px] tracking-widest uppercase mt-1"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        TwoExtra
                    </Link>
                    <button
                        className="p-1 hover:opacity-70 transition-opacity"
                        aria-label="Close Menu"
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        <svg
                            width="28"
                            height="28"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.25"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                </div>

                {/* Mobile Links */}
                <div className="flex flex-col px-5 py-8 space-y-8 overflow-y-auto">
                    {navLinks.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="text-2xl font-serif tracking-wide uppercase border-b border-gray-100 pb-4 hover:opacity-70 transition-opacity"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>
            </div>
        </header>
    );
}
