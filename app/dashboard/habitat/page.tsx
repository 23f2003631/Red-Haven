"use client";

import React from "react";
import Image from "next/image";
import { Home, Shield, Zap, Globe } from "lucide-react";

export default function LivingOnMarsPage() {
    return (
        <div className="space-y-16 animate-in fade-in duration-700 pb-20">

            {/* Header */}
            <header className="border-b border-white/10 pb-8">
                <h1 className="text-4xl font-light text-white uppercase tracking-tight mb-4">Living on Mars</h1>
                <p className="text-zinc-500 font-mono text-sm max-w-3xl">
                    Engineering the first human footprint on a world that was never meant for us.
                </p>
            </header>

            {/* Layer 1: Concept Overview */}
            <section className="grid lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-7 space-y-6">
                    <div className="flex items-center gap-3 text-[#FF4000] mb-2">
                        <Globe className="h-5 w-5" />
                        <span className="text-xs font-mono uppercase tracking-[0.3em]">01 / Concept Overview</span>
                    </div>
                    <h2 className="text-3xl font-light text-white leading-tight">
                        The Presurized Sanctuary
                    </h2>
                    <p className="text-zinc-300 leading-relaxed text-lg">
                        A Martian habitat is more than a building; it is a complex pressure vessel. On Earth, we live at the bottom of a heavy atmosphere that provides protection and life-sustaining pressure. On Mars, the atmosphere is 100 times thinner, effectively a vacuum. A habitat must maintain a stable internal pressure of approx 101.3 kPa while keeping the extreme Martian cold and toxic dust outside.
                    </p>
                    <p className="text-zinc-400 leading-relaxed">
                        Architecture on Mars is driven by two factors: internal pressure and external radiation. Every room, corridor, and airlock is a critical segment in a survival network.
                    </p>
                </div>
                {/* Image: Mars Habitat Concept — responsive, no fixed height */}
                <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-zinc-900/50 overflow-hidden relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#FF4000]/10 to-transparent opacity-50 pointer-events-none z-10" />
                    <Image
                        src="/images/Mars Habitat Concept.png"
                        alt="Mars Habitat Concept — pressurized modular living quarters on the Martian surface"
                        width={0}
                        height={0}
                        sizes="100vw"
                        className="w-full h-auto object-contain"
                    />
                </div>
            </section>

            {/* Layer 2: Current Limitations */}
            <section className="grid lg:grid-cols-12 gap-12 items-start">
                {/* Image: Radiation Flux — responsive, no fixed height */}
                <div className="lg:col-span-5 order-2 lg:order-1 rounded-2xl border border-white/10 bg-zinc-900/50 overflow-hidden relative group">
                    <div className="absolute inset-0 bg-gradient-to-bl from-zinc-800/20 to-transparent pointer-events-none z-10" />
                    <Image
                        src="/images/Radiation Flux.png"
                        alt="Radiation Flux — comparison of cosmic ray exposure on Mars vs Earth"
                        width={0}
                        height={0}
                        sizes="100vw"
                        className="w-full h-auto object-contain"
                    />
                </div>
                <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
                    <div className="flex items-center gap-3 text-zinc-500 mb-2">
                        <Shield className="h-5 w-5" />
                        <span className="text-xs font-mono uppercase tracking-[0.3em]">02 / Current Limitations</span>
                    </div>
                    <h2 className="text-3xl font-light text-white leading-tight">
                        The Radiation Barrier
                    </h2>
                    <p className="text-zinc-300 leading-relaxed text-lg">
                        Mars lacks a global magnetic field and a thick atmosphere to shield its surface. Living there means constant exposure to Galactic Cosmic Rays (GCR) and Solar Particle Events (SPE).
                    </p>
                    <div className="grid sm:grid-cols-2 gap-6 pt-4">
                        <div className="p-4 border border-white/5 bg-white/[0.02] rounded-lg">
                            <h4 className="text-white text-sm font-medium mb-2 uppercase tracking-wider">Atmospheric Depth</h4>
                            <p className="text-zinc-500 text-xs leading-relaxed">The thin air provides negligible protection against heavy ion radiation, requiring meters of shielding.</p>
                        </div>
                        <div className="p-4 border border-white/5 bg-white/[0.02] rounded-lg">
                            <h4 className="text-white text-sm font-medium mb-2 uppercase tracking-wider">Dust Intrusion</h4>
                            <p className="text-zinc-500 text-xs leading-relaxed">Martian dust is electrostatic and abrasive. It permeates airlocks and degrades mechanical seals over time.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Layer 3: Future Solutions */}
            <section className="space-y-12">
                <div className="max-w-3xl space-y-6">
                    <div className="flex items-center gap-3 text-[#FF4000] mb-2">
                        <Zap className="h-5 w-5" />
                        <span className="text-xs font-mono uppercase tracking-[0.3em]">03 / Future Solutions</span>
                    </div>
                    <h2 className="text-3xl font-light text-white leading-tight">
                        Building for Permanence
                    </h2>
                    <p className="text-zinc-300 leading-relaxed text-lg">
                        Transitioning from temporary outposts to sustainable cities requires using the planet's own resources.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {/* Card 1: Regolith — now with real image */}
                    <div className="space-y-4">
                        <div className="rounded-xl border border-white/10 bg-zinc-900/50 overflow-hidden">
                            <Image
                                src="/images/Regolith.png"
                                alt="Regolith — 3D printed protective shells from Martian soil"
                                width={0}
                                height={0}
                                sizes="(max-width: 768px) 100vw, 33vw"
                                className="w-full h-auto object-contain"
                            />
                        </div>
                        <h3 className="text-white font-medium uppercase text-sm tracking-wider">3D Printed Regolith</h3>
                        <p className="text-zinc-500 text-sm leading-relaxed">Using Martian soil to 3D print protective shells over inflatable modules, providing thermal and radiation insulation without Earth-based materials.</p>
                    </div>
                    {/* Card 2: Lava Tubes — now with real image */}
                    <div className="space-y-4">
                        <div className="rounded-xl border border-white/10 bg-zinc-900/50 overflow-hidden">
                            <Image
                                src="/images/Lava Tubes.png"
                                alt="Lava Tubes — massive underground natural structures for habitation"
                                width={0}
                                height={0}
                                sizes="(max-width: 768px) 100vw, 33vw"
                                className="w-full h-auto object-contain"
                            />
                        </div>
                        <h3 className="text-white font-medium uppercase text-sm tracking-wider">Lava Tube Utilization</h3>
                        <p className="text-zinc-500 text-sm leading-relaxed">Mars has massive underground lava tubes. These natural structures could house entire cities, offering total radiation protection and stable temperatures.</p>
                    </div>
                    {/* Card 3: Magnetic Shield — now with real image */}
                    <div className="space-y-4">
                        <div className="rounded-xl border border-white/10 bg-zinc-900/50 overflow-hidden">
                            <Image
                                src="/images/Magnetic Shield.png"
                                alt="Magnetic Shield — localized magnetic field generators for radiation deflection"
                                width={0}
                                height={0}
                                sizes="(max-width: 768px) 100vw, 33vw"
                                className="w-full h-auto object-contain"
                            />
                        </div>
                        <h3 className="text-white font-medium uppercase text-sm tracking-wider">Artificial Magnetospheres</h3>
                        <p className="text-zinc-500 text-sm leading-relaxed">Developing large-scale superconducting magnets to create localized magnetic bubbles, deflecting solar radiation away from human habitats.</p>
                    </div>
                </div>
            </section>

        </div>
    );
}
