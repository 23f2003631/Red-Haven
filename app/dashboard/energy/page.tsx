"use client";

import React from "react";
import Image from "next/image";
import { Zap, Sun, Battery, RefreshCw, Cpu } from "lucide-react";

export default function PoweringColonyPage() {
    return (
        <div className="space-y-16 animate-in fade-in duration-700 pb-20">

            {/* Header */}
            <header className="border-b border-white/10 pb-8">
                <h1 className="text-4xl font-light text-white uppercase tracking-tight mb-4">Powering a Martian Colony</h1>
                <p className="text-zinc-500 font-mono text-sm max-w-3xl">
                    Energizing the red waste: Solving the multi-kilowatt challenge of interplanetary survival.
                </p>
            </header>

            {/* Layer 1: Concept Overview */}
            <section className="grid lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-7 space-y-6">
                    <div className="flex items-center gap-3 text-[#FF4000] mb-2">
                        <Zap className="h-5 w-5" />
                        <span className="text-xs font-mono uppercase tracking-[0.3em]">01 / Concept Overview</span>
                    </div>
                    <h2 className="text-3xl font-light text-white leading-tight">
                        The Kilopower Strategy
                    </h2>
                    <p className="text-zinc-300 leading-relaxed text-lg">
                        Energy is the oxygen of a Martian colony. Unlike Earth, where energy often means &quot;convenience,&quot; on Mars, energy means &quot;existence.&quot; A human base requires roughly 40-100 kilowatts of continuous power for life support, water mining, and heating. The strategy is built on redundancy: combining high-efficiency solar arrays for daytime peak loads with small-scale nuclear reactors for the long Martian nights.
                    </p>
                    <p className="text-zinc-400 leading-relaxed">
                        Every watt is accounted for, creating a strict hierarchy of loads where survival systems always take precedence over scientific research or communication.
                    </p>
                </div>
                {/* Image: Power Distribution Network — responsive, no fixed height */}
                <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-zinc-900/50 overflow-hidden relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 to-transparent opacity-30 pointer-events-none z-10" />
                    <Image
                        src="/images/Power Distribution Network.png"
                        alt="Power Distribution Network — energy flow hierarchy for Martian base operations"
                        width={0}
                        height={0}
                        sizes="100vw"
                        className="w-full h-auto object-contain"
                    />
                </div>
            </section>

            {/* Layer 2: Current Limitations */}
            <section className="grid lg:grid-cols-12 gap-12 items-start">
                {/* Image: Dust Accumulation on Solar Arrays — responsive, no fixed height */}
                <div className="lg:col-span-5 order-2 lg:order-1 rounded-2xl border border-white/10 bg-zinc-900/50 overflow-hidden relative group">
                    <div className="absolute inset-0 bg-gradient-to-bl from-zinc-800/20 to-transparent pointer-events-none z-10" />
                    <Image
                        src="/images/Dust Accumulation on Solar Arrays.png"
                        alt="Dust Accumulation on Solar Arrays — efficiency degradation from Martian dust deposits"
                        width={0}
                        height={0}
                        sizes="100vw"
                        className="w-full h-auto object-contain"
                    />
                </div>
                <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
                    <div className="flex items-center gap-3 text-zinc-500 mb-2">
                        <Sun className="h-5 w-5" />
                        <span className="text-xs font-mono uppercase tracking-[0.3em]">02 / Current Limitations</span>
                    </div>
                    <h2 className="text-3xl font-light text-white leading-tight">
                        The Solar Decline
                    </h2>
                    <p className="text-zinc-300 leading-relaxed text-lg">
                        Mars receives less than half the solar energy Earth does. This &quot;solar constant&quot; deficit means solar arrays must be twice as large to produce the same amount of electricity.
                    </p>
                    <div className="grid sm:grid-cols-2 gap-6 pt-4">
                        <div className="p-4 border border-white/5 bg-white/[0.02] rounded-lg">
                            <h4 className="text-white text-sm font-medium mb-2 uppercase tracking-wider">Storage Mass</h4>
                            <p className="text-zinc-500 text-xs leading-relaxed">Current batteries are heavy. To survive the 12.3-hour Martian night, a base needs tons of lithium-ion storage or regenerative fuel cells.</p>
                        </div>
                        <div className="p-4 border border-white/5 bg-white/[0.02] rounded-lg">
                            <h4 className="text-white text-sm font-medium mb-2 uppercase tracking-wider">Dust Fouling</h4>
                            <p className="text-zinc-500 text-xs leading-relaxed">Fine Martian dust is slightly magnetic and sticks to everything. A thin layer can reduce solar efficiency by 30% in just a few months.</p>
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
                        Infinite Energy Horizons
                    </h2>
                    <p className="text-zinc-300 leading-relaxed text-lg">
                        Beyond batteries and standard solar, we are looking at revolutionary energy architectures.
                    </p>
                </div>

                {/* Header image for the Infinite Energy section */}
                <div className="rounded-2xl border border-white/10 bg-zinc-900/50 overflow-hidden max-w-5xl mx-auto">
                    <Image
                        src="/images/Infinite Energy Horizons.png"
                        alt="Infinite Energy Horizons — next-generation power systems for Mars colonies"
                        width={0}
                        height={0}
                        sizes="100vw"
                        className="w-full h-auto object-contain"
                    />
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    <div className="group p-8 border border-white/10 bg-white/[0.02] rounded-2xl space-y-4">
                        <Cpu className="h-8 w-8 text-[#FF4000] mb-2" />
                        <h3 className="text-white font-medium uppercase text-sm tracking-wider">Nuclear Fission Units</h3>
                        <p className="text-zinc-500 text-sm leading-relaxed">NASA&apos;s Kilopower project: small, portable nuclear reactors that use Stirling engines to convert heat into electricity for 10+ years without refueling.</p>
                    </div>
                    <div className="group p-8 border border-white/10 bg-white/[0.02] rounded-2xl space-y-4">
                        <Sun className="h-8 w-8 text-[#FF4000] mb-2" />
                        <h3 className="text-white font-medium uppercase text-sm tracking-wider">Orbiting Solar Reflectors</h3>
                        <p className="text-zinc-500 text-sm leading-relaxed">Thin, ultra-light mirrors in synchronous orbit that reflect sunlight onto the colony during the night, effectively creating &quot;midnight sun&quot; for power and heat.</p>
                    </div>
                    <div className="group p-8 border border-white/10 bg-white/[0.02] rounded-2xl space-y-4">
                        <Battery className="h-8 w-8 text-[#FF4000] mb-2" />
                        <h3 className="text-white font-medium uppercase text-sm tracking-wider">ISRU Methane Fuel Cells</h3>
                        <p className="text-zinc-500 text-sm leading-relaxed">Using Martian CO₂ and water ice to produce methane (CH₄) on-site, which can be burned in high-efficiency fuel cells to provide power during global dust storms.</p>
                    </div>
                </div>
            </section>

        </div>
    );
}
