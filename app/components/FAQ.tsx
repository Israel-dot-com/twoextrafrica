"use client";

import React, { useState } from "react";

const faqData = [
    {
        question: "How to place an order in an online store?",
        answer: "You can place an order by adding items to your cart and proceeding to checkout.",
    },
    {
        question: "How much does the delivery cost?",
        answer: "Delivery cost varies based on your location and the shipping method chosen.",
    },
    {
        question: "What are the delivery methods?",
        answer: "We offer standard, expedited, and overnight shipping options.",
    },
    {
        question: "How do I find out the availability of goods in the store?",
        answer: "Product availability is shown on each product page. If an item is out of stock, you can sign up for notifications.",
    },
    {
        question: "How to exchange or return the goods?",
        answer: "You can return or exchange goods within 30 days of purchase by contacting our support team.",
    },
];

const featuresData = [
    {
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                <path d="M3.27 6.96L12 12.01l8.73-5.05" />
                <path d="M12 22.08V12" />
                <path d="M7.5 4.21l9 5.19" />
            </svg>
        ),
        title: "Free Shipping",
        description: "Get Free shipping On all orders over $100",
    },
    {
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="M9 12l2 2 4-4" />
            </svg>
        ),
        title: "Secure Checkout",
        description: "We make sure everything is safe for you",
    },
    {
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 12c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5z" />
                <path d="M12 17a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
                <path d="M14 2.2a9 9 0 0 0-8.5 14.5" />
                <path d="M5.5 16.5A9 9 0 0 1 14 2.2" />
                <path d="M5.5 16.5A9 9 0 0 0 14 21.8" />
                <path d="M10 2.5v2" />
                <path d="M14 2.5v2" />
            </svg>
        ),
        // Using a custom SVG for the hand holding coin since standard feather icons don't have exact match
        customIcon: (
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.2.6-1.5 1.5M11 22v-2" />
                <circle cx="15" cy="9" r="3" />
                <path d="M12.5 16.5a4 4 0 0 0 5-5" />
                <path d="M9 12H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h5l3.5-3.5" />
                <path d="M19 14h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-6.5" />
            </svg>
        ),
        title: "Money Back Guarantee",
        description: "Not satisfied? Just return it to us",
    },
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="w-full bg-white text-black py-20 md:py-32 font-sans font-medium">
            <div className="max-w-[800px] mx-auto px-5 sm:px-6 lg:px-8 mb-24 md:mb-32">
                <h2 className="text-center font-serif text-[42px] md:text-[50px] tracking-wide mb-14 md:mb-16">
                    FAQ
                </h2>

                <div className="flex flex-col border-t border-gray-100/80">
                    {faqData.map((faq, index) => (
                        <div
                            key={index}
                            className="border-b border-gray-100/80"
                        >
                            <button
                                onClick={() => toggleFAQ(index)}
                                className="w-full flex justify-between items-center py-6 md:py-8 text-left hover:opacity-70 transition-opacity"
                            >
                                <span className="text-[17px] md:text-[18px] font-medium pr-8 tracking-wide">
                                    {faq.question}
                                </span>
                                <span className="flex-shrink-0 text-gray-800">
                                    {openIndex === index ? (
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                                            <line x1="5" y1="12" x2="19" y2="12"></line>
                                        </svg>
                                    ) : (
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
                                            <line x1="12" y1="5" x2="12" y2="19"></line>
                                            <line x1="5" y1="12" x2="19" y2="12"></line>
                                        </svg>
                                    )}
                                </span>
                            </button>
                            <div
                                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? "max-h-40 opacity-100 pb-8" : "max-h-0 opacity-0"
                                    }`}
                            >
                                <p className="text-[15px] text-gray-500 font-normal leading-relaxed max-w-[95%]">
                                    {faq.answer}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Features Section */}
            <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {featuresData.map((feature, index) => (
                        <div
                            key={index}
                            className="bg-[#F8F8F8] flex flex-col items-center justify-center text-center py-16 px-6 aspect-square md:aspect-auto md:h-[320px]"
                        >
                            <div className="mb-6 opacity-80">
                                {feature.customIcon || feature.icon}
                            </div>
                            <h3 className="text-[18px] md:text-[20px] font-medium mb-3">
                                {feature.title}
                            </h3>
                            <p className="text-[14px] md:text-[15px] text-gray-600 font-normal">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
