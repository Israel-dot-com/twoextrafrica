"use client";

import React, { useState } from "react";

const trousersData = {
    label: "TROUSERS",
    unit: "Size in Inches",
    brand: "@_Twoextra_africa",
    headers: ["Size", "Waist", "Hip", "Thigh", "Inseam", "Full Length"],
    rows: [
        ["S", "30–32", "38", "22", "30", "40"],
        ["M", "33–34", "40", "23", "31", "41"],
        ["L", "35–36", "42", "24", "32", "42"],
        ["XL", "37–38", "44", "25", "33", "43"],
        ["XXL", "39–42", "46", "26", "34", "44"],
    ],
};

const shirtData = {
    label: "SHIRT",
    unit: "Size in Inches",
    brand: "@_Twoextra_africa",
    headers: ["Size", "Chest", "Shoulder", "Sleeve Length", "Shirt Length", "Neck"],
    rows: [
        ["S", "36–38", "17", "24", "28", "14.5–15"],
        ["M", "39–41", "18", "24.5", "29", "15.5"],
        ["L", "42–44", "19", "25", "30", "16–16.5"],
        ["XL", "45–47", "20", "25.5", "31", "17–17.5"],
        ["XXL", "48–50", "21", "26", "32", "18"],
    ],
};

function ChartTable({ data }: { data: typeof trousersData }) {
    return (
        <div className="flex-1 min-w-0">
            {/* Table header pill */}
            <div className="flex items-center justify-between mb-4">
                <span className="inline-block text-[11px] tracking-[0.18em] uppercase font-semibold text-white bg-black px-4 py-1.5">
                    {data.label}
                </span>
                <span className="text-[11px] tracking-[0.12em] uppercase text-gray-400 font-light">
                    {data.unit}
                </span>
            </div>

            {/* Table */}
            <div className="overflow-x-auto -mx-1">
                <table className="w-full text-left border-collapse text-[13px] md:text-[14px]">
                    <thead>
                        <tr className="border-b border-gray-200">
                            {data.headers.map((header) => (
                                <th
                                    key={header}
                                    className="px-3 py-3 font-medium uppercase tracking-[0.1em] text-[11px] text-gray-500 whitespace-nowrap"
                                >
                                    {header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {data.rows.map((row, idx) => (
                            <tr
                                key={idx}
                                className={`border-b border-gray-100 transition-colors ${
                                    idx % 2 === 0 ? "bg-[#F9F9F9]" : "bg-white"
                                } hover:bg-gray-100`}
                            >
                                {row.map((cell, cellIdx) => (
                                    <td
                                        key={cellIdx}
                                        className={`px-3 py-3.5 whitespace-nowrap ${
                                            cellIdx === 0
                                                ? "font-semibold text-black tracking-widest text-[12px] uppercase"
                                                : "text-gray-700 font-light"
                                        }`}
                                    >
                                        {cell}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Brand watermark */}
            <p className="mt-3 text-[11px] text-gray-300 tracking-widest text-right font-light select-none">
                {data.brand}
            </p>
        </div>
    );
}

interface SizeChartProps {
    /** When true, renders the chart in compact accordion mode (for product pages) */
    compact?: boolean;
}

export default function SizeChart({ compact = false }: SizeChartProps) {
    const [activeTab, setActiveTab] = useState<"trousers" | "shirt">("trousers");

    if (compact) {
        // Compact version: tab switcher inside accordion
        return (
            <div className="mt-2">
                {/* Tab switcher */}
                <div className="flex gap-0 mb-5 border border-gray-200 w-fit">
                    {(["trousers", "shirt"] as const).map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-5 py-2 text-[11px] uppercase tracking-[0.15em] font-medium transition-colors ${
                                activeTab === tab
                                    ? "bg-black text-white"
                                    : "bg-white text-gray-500 hover:bg-gray-50"
                            }`}
                        >
                            {tab === "trousers" ? "Trousers" : "Shirt"}
                        </button>
                    ))}
                </div>
                <ChartTable data={activeTab === "trousers" ? trousersData : shirtData} />
            </div>
        );
    }

    // Full section version for the home page
    return (
        <section className="w-full bg-white text-black py-20 md:py-28 font-sans">
            <div className="max-w-[1400px] mx-auto px-5 sm:px-6 lg:px-8">

                {/* Section heading */}
                <div className="mb-12 md:mb-16">
                    <p className="text-[11px] tracking-[0.25em] uppercase text-gray-400 font-light mb-3">
                        Fit Guide
                    </p>
                    <h2 className="font-serif text-[38px] md:text-[48px] lg:text-[56px] uppercase tracking-tight leading-none">
                        Size Chart
                    </h2>
                    <div className="w-12 h-px bg-black mt-5" />
                </div>

                {/* Tab switcher */}
                <div className="flex gap-0 mb-10 border border-gray-200 w-fit">
                    {(["trousers", "shirt"] as const).map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-8 py-3 text-[12px] uppercase tracking-[0.15em] font-medium transition-colors ${
                                activeTab === tab
                                    ? "bg-black text-white"
                                    : "bg-white text-gray-500 hover:bg-gray-50"
                            }`}
                        >
                            {tab === "trousers" ? "Trousers" : "Shirt"}
                        </button>
                    ))}
                </div>

                {/* Chart */}
                <div className="max-w-[900px]">
                    <ChartTable data={activeTab === "trousers" ? trousersData : shirtData} />
                </div>

                {/* Footnote */}
                <p className="mt-10 text-[13px] text-gray-400 font-light leading-relaxed max-w-[520px]">
                    All measurements are in inches. For a custom fit, contact us — every piece is made to your measurements.
                </p>
            </div>
        </section>
    );
}
