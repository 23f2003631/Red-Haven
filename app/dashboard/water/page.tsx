"use client";

import React from "react";
import Image from "next/image";
import { Droplets, RefreshCw, AlertTriangle, Zap } from "lucide-react";

export default function WaterOnMarsPage() {
    return (
        <div className="space-y-16 animate-in fade-in duration-700 pb-20">

            {/* Header */}
            <header className="border-b border-white/10 pb-8">
                <h1 className="text-4xl font-light text-white uppercase tracking-tight mb-4">Water on Mars</h1>
                <p className="text-zinc-500 font-mono text-sm max-w-3xl">
                    Mining the glaciers: The hunt for the most precious resource in the solar system.
                </p>
            </header>

            {/* Layer 1: Concept Overview */}
            <section className="grid lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-7 space-y-6">
                    <div className="flex items-center gap-3 text-[#FF4000] mb-2">
                        <Droplets className="h-5 w-5" />
                        <span className="text-xs font-mono uppercase tracking-[0.3em]">01 / Concept Overview</span>
                    </div>
                    <h2 className="text-3xl font-light text-white leading-tight">
                        The Desert Planet&apos;s Hidden Ocean
                    </h2>
                    <p className="text-zinc-300 leading-relaxed text-lg">
                        Mars looks bone-dry, but it is actually home to vast quantities of water—all of it frozen. From the polar ice caps to the massive glaciers buried under the mid-latitude regolith, Mars has enough water to cover the entire planet in an ocean 35 meters deep. For a colony, water isn&apos;t just for drinking; it&apos;s for radiation shielding, oxygen production, and rocket fuel (Liquid LH₂/LOX).
                    </p>
                    <p className="text-zinc-400 leading-relaxed">
                        The challenge isn&apos;t finding water; it&apos;s extracting it from the frozen ground and purifying it for human consumption.
                    </p>
                </div>
                {/* Image: Martian Ice Deposit — responsive, no fixed height */}
                <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-zinc-900/50 overflow-hidden relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-30 pointer-events-none z-10" />
                    <Image
                        src="/images/Martian Ice Deposit.png"
                        alt="Martian Ice Deposit — subsurface glacial formations detected by orbital radar"
                        width={0}
                        height={0}
                        sizes="100vw"
                        className="w-full h-auto object-contain"
                    />
                </div>
            </section>

            {/* Layer 2: Current Limitations */}
            <section className="grid lg:grid-cols-12 gap-12 items-start">
                {/* Image: Perchlorate Contamination — responsive, no fixed height */}
                <div className="lg:col-span-5 order-2 lg:order-1 rounded-2xl border border-white/10 bg-zinc-900/50 overflow-hidden relative group">
                    <div className="absolute inset-0 bg-gradient-to-bl from-zinc-800/20 to-transparent pointer-events-none z-10" />
                    <Image
                        src="/images/Perchlorate Contamination.png"
                        alt="Perchlorate Contamination — toxic salt levels in Martian ice deposits"
                        width={0}
                        height={0}
                        sizes="100vw"
                        className="w-full h-auto object-contain"
                    />
                </div>
                <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
                    <div className="flex items-center gap-3 text-zinc-500 mb-2">
                        <AlertTriangle className="h-5 w-5" />
                        <span className="text-xs font-mono uppercase tracking-[0.3em]">02 / Current Limitations</span>
                    </div>
                    <h2 className="text-3xl font-light text-white leading-tight">
                        The Perchlorate Problem
                    </h2>
                    <p className="text-zinc-300 leading-relaxed text-lg">
                        Martian ice isn&apos;t pure. It is mixed with regolith containing perchlorates—salts that are toxic to humans and can thyroid function.
                    </p>
                    <div className="grid sm:grid-cols-2 gap-6 pt-4">
                        <div className="p-4 border border-white/5 bg-white/[0.02] rounded-lg">
                            <h4 className="text-white text-sm font-medium mb-2 uppercase tracking-wider">Energy Intensity</h4>
                            <p className="text-zinc-500 text-xs leading-relaxed">Melting ice and distilling water in a vacuum requires massive amounts of energy, competing with life support and heating.</p>
                        </div>
                        <div className="p-4 border border-white/5 bg-white/[0.02] rounded-lg">
                            <h4 className="text-white text-sm font-medium mb-2 uppercase tracking-wider">Heavy Isotopes</h4>
                            <p className="text-zinc-500 text-xs leading-relaxed">Martian water has a higher ratio of Deuterium (heavy hydrogen) than Earth, which may have long-term health implications.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Layer 3: Future Solutions */}
            <section className="space-y-12">
                <div className="max-w-3xl space-y-6">
                    <div className="flex items-center gap-3 text-[#FF4000] mb-2">
                        <RefreshCw className="h-5 w-5" />
                        <span className="text-xs font-mono uppercase tracking-[0.3em]">03 / Future Solutions</span>
                    </div>
                    <h2 className="text-3xl font-light text-white leading-tight">
                        ISRU Integration
                    </h2>
                    <p className="text-zinc-300 leading-relaxed text-lg">
                        In-Situ Resource Utilization (ISRU) is the key to Martian independence.
                    </p>
                </div>

                {/* Header image for the ISRU section */}
                <div className="rounded-2xl border border-white/10 bg-zinc-900/50 overflow-hidden max-w-5xl mx-auto">
                    <Image
                        src="/images/ISRU Integration.png"
                        alt="ISRU Integration — In-Situ Resource Utilization water extraction schematic"
                        width={0}
                        height={0}
                        sizes="100vw"
                        className="w-full h-auto object-contain"
                    />
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    <div className="p-8 border border-white/10 bg-white/[0.02] rounded-2xl space-y-4">
                        <div className="h-10 w-10 rounded-full bg-blue-500/10 flex items-center justify-center mb-2">
                            <RefreshCw className="h-6 w-6 text-blue-400" />
                        </div>
                        <h3 className="text-white font-medium uppercase text-sm tracking-wider">Forward Osmosis</h3>
                        <p className="text-zinc-500 text-sm leading-relaxed">Developing low-energy filtration systems that use concentration gradients to pull pure water through membranes, leaving all salts and toxins behind.</p>
                    </div>
                    <div className="p-8 border border-white/10 bg-white/[0.02] rounded-2xl space-y-4">
                        <div className="h-10 w-10 rounded-full bg-[#FF4000]/10 flex items-center justify-center mb-2">
                            <Zap className="h-6 w-6 text-[#FF4000]" />
                        </div>
                        <h3 className="text-white font-medium uppercase text-sm tracking-wider">Rodwell Extraction</h3>
                        <p className="text-zinc-300 font-mono text-[10px] opacity-50 mb-1">RODRIGUEZ WELLS</p>
                        <p className="text-zinc-500 text-sm leading-relaxed">Using thermal probes to create subterranean pools of liquid water within glaciers, allowing for continuous pumping while the surrounding ice remains stable.</p>
                    </div>
                    <div className="p-8 border border-white/10 bg-white/[0.02] rounded-2xl space-y-4">
                        <div className="h-10 w-10 rounded-full bg-zinc-800 flex items-center justify-center mb-2">
                            <RefreshCw className="h-6 w-6 text-zinc-400" />
                        </div>
                        <h3 className="text-white font-medium uppercase text-sm tracking-wider">Atmospheric Harvesting</h3>
                        <p className="text-zinc-500 text-sm leading-relaxed">Extracting water vapor directly from the 100% humidity Martian night air using specialized zeolites, providing a backup source when mining is hindered.</p>
                    </div>
                </div>
            </section>

        </div>
    );
}
