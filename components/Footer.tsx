"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function Footer() {
    const pathname = usePathname();

    if (pathname === "/transition") return null;

    return (
        <footer className="relative w-full bg-black pt-24 pb-8 overflow-hidden">
            {/* 1. Background Layer */}
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-zinc-950/80 pointer-events-none" />

            {/* Top Divider */}
            <div className="absolute top-0 left-0 right-0 h-px bg-white/10" />

            {/* Watermark */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full flex items-center justify-center pointer-events-none select-none overflow-hidden">
                <span className="text-[15vw] font-bold text-white opacity-[0.03] whitespace-nowrap tracking-tighter loading-none">
                    RED HAVEN
                </span>
            </div>

            {/* 2. Foreground Content */}
            <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
                <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">

                    {/* Left Section - Brand & Trust */}
                    <div className="lg:w-1/3 flex flex-col gap-8">
                        <div className="flex flex-col gap-4">
                            <h2 className="text-2xl font-light tracking-tight text-white uppercase">
                                Red Haven
                            </h2>
                            <p className="text-sm text-zinc-500 max-w-xs">
                                A systems-level survival and resilience simulation.
                            </p>
                        </div>

                        <div className="flex flex-col gap-2 mt-auto">
                            <span className="text-[10px] uppercase tracking-widest text-zinc-600 font-medium">
                                Trust Indicators
                            </span>
                            <ul className="flex flex-col gap-1 text-xs text-zinc-500 font-mono">
                                <li className="flex items-center gap-2">
                                    <span className="w-1 h-1 rounded-full bg-zinc-700" />
                                    Conceptual Simulation
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="w-1 h-1 rounded-full bg-zinc-700" />
                                    Educational & Research-Inspired
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="w-1 h-1 rounded-full bg-zinc-700" />
                                    No Real-World Mission Data
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Right Section - Link Columns */}
                    <div className="lg:w-2/3 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">

                        {/* Column 1 */}
                        <div className="flex flex-col gap-4">
                            <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                                Project
                            </h3>
                            <ul className="flex flex-col gap-3 text-sm text-zinc-500">
                                <li><Link href="#" className="hover:text-white transition-colors duration-200">Overview</Link></li>
                                <li><Link href="#" className="hover:text-white transition-colors duration-200">Simulation Modes</Link></li>
                                <li><Link href="#" className="hover:text-white transition-colors duration-200">System Architecture</Link></li>
                            </ul>
                        </div>

                        {/* Column 2 */}
                        <div className="flex flex-col gap-4">
                            <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                                Learn
                            </h3>
                            <ul className="flex flex-col gap-3 text-sm text-zinc-500">
                                <li><Link href="#" className="hover:text-white transition-colors duration-200">How it Works</Link></li>
                                <li><Link href="#" className="hover:text-white transition-colors duration-200">Interdependency</Link></li>
                                <li><Link href="#" className="hover:text-white transition-colors duration-200">Failure & Recovery</Link></li>
                            </ul>
                        </div>

                        {/* Column 3 */}
                        <div className="flex flex-col gap-4">
                            <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                                Explore
                            </h3>
                            <ul className="flex flex-col gap-3 text-sm text-zinc-500">
                                <li><Link href="#" className="hover:text-white transition-colors duration-200">Scenarios</Link></li>
                                <li><Link href="#" className="hover:text-white transition-colors duration-200">Mars Context</Link></li>
                                <li><Link href="#" className="hover:text-white transition-colors duration-200">Real-World Parallels</Link></li>
                            </ul>
                        </div>

                        {/* Column 4 */}
                        <div className="flex flex-col gap-4">
                            <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                                About
                            </h3>
                            <ul className="flex flex-col gap-3 text-sm text-zinc-500">
                                <li><Link href="#" className="hover:text-white transition-colors duration-200">Concept Background</Link></li>
                                <li><Link href="#" className="hover:text-white transition-colors duration-200">Credits</Link></li>
                                <li><Link href="#" className="hover:text-white transition-colors duration-200">Sources</Link></li>
                            </ul>
                        </div>

                    </div>
                </div>

                {/* 3. Bottom Bar */}
                <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-zinc-600">
                        © {new Date().getFullYear()} Red Haven. All rights reserved.
                    </p>

                    <div className="flex items-center gap-6">
                        {/* Socials or extra links - clean text for now */}
                        <Link href="#" className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors">
                            Privacy
                        </Link>
                        <Link href="#" className="text-xs text-zinc-600 hover:text-zinc-400 transition-colors">
                            Terms
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
