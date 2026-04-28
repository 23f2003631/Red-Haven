"use client";

import React from "react";
import Image from "next/image";
import { ShieldAlert, AlertTriangle, Zap, Activity, ShieldCheck } from "lucide-react";

export default function RadiationAndRisksPage() {
    return (
        <div className="space-y-16 animate-in fade-in duration-700 pb-20">

            {/* Header */}
            <header className="border-b border-white/10 pb-8">
                <h1 className="text-4xl font-light text-white uppercase tracking-tight mb-4">Radiation, Dust & Risks</h1>
                <p className="text-zinc-500 font-mono text-sm max-w-3xl">
                    Decoding the red threat: Navigating the invisible and microscopic dangers of the Martian surface.
                </p>
            </header>

            {/* Layer 1: Concept Overview */}
            <section className="grid lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-7 space-y-6">
                    <div className="flex items-center gap-3 text-[#FF4000] mb-2">
                        <Activity className="h-5 w-5" />
                        <span className="text-xs font-mono uppercase tracking-[0.3em]">01 / Concept Overview</span>
                    </div>
                    <h2 className="text-3xl font-light text-white leading-tight">
                        The Invisible Enemy
                    </h2>
                    <p className="text-zinc-300 leading-relaxed text-lg">
                        Safety on Mars is a battle against two primary forces: high-energy radiation and pervasive abrasive dust. Unlike Earth, Mars has no global magnetic field to deflect Galactic Cosmic Rays (GCR) or Solar Particle Events (SPE). Simultaneously, the planet is covered in a layer of fine, chemically reactive dust that behaves like smoke, penetrating the smallest seals and lungs.
                    </p>
                    <p className="text-zinc-400 leading-relaxed">
                        Protecting explorers means developing a &quot;defense-in-depth&quot; strategy, utilizing everything from planetary geometry to advanced material science.
                    </p>
                </div>
                {/* Image: Cosmic Ray Traversal Path — responsive, no fixed height */}
                <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-zinc-900/50 overflow-hidden relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#FF4000]/10 to-transparent opacity-50 pointer-events-none z-10" />
                    <Image
                        src="/images/Cosmic Ray Traversal Path.png"
                        alt="Cosmic Ray Traversal Path — high-energy particle trajectories through Martian atmosphere"
                        width={0}
                        height={0}
                        sizes="100vw"
                        className="w-full h-auto object-contain"
                    />
                </div>
            </section>

            {/* Layer 2: Current Limitations */}
            <section className="grid lg:grid-cols-12 gap-12 items-start">
                {/* Image: Martian Dust Grain Edges — responsive, no fixed height */}
                <div className="lg:col-span-5 order-2 lg:order-1 rounded-2xl border border-white/10 bg-zinc-900/50 overflow-hidden relative group">
                    <div className="absolute inset-0 bg-gradient-to-bl from-zinc-800/20 to-transparent pointer-events-none z-10" />
                    <Image
                        src="/images/Martian Dust Grain Edges.png"
                        alt="Martian Dust Grain Edges — electron micrograph showing sharp abrasive particle morphology"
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
                        The Physics of Shielding
                    </h2>
                    <p className="text-zinc-300 leading-relaxed text-lg">
                        Traditional shielding materials like lead are too heavy to transport from Earth. To provide Earth-equivalent protection, we would need meters of soil or water above every living space.
                    </p>
                    <div className="grid sm:grid-cols-2 gap-6 pt-4">
                        <div className="p-4 border border-white/5 bg-white/[0.02] rounded-lg">
                            <h4 className="text-white text-sm font-medium mb-2 uppercase tracking-wider">Dust Abrasiveness</h4>
                            <p className="text-zinc-500 text-xs leading-relaxed">Martian dust grains are sharp, not rounded by water like Earth sand. They wear down spacesuit joints and mechanical airlock seals rapidly.</p>
                        </div>
                        <div className="p-4 border border-white/5 bg-white/[0.02] rounded-lg">
                            <h4 className="text-white text-sm font-medium mb-2 uppercase tracking-wider">Secondary Radiation</h4>
                            <p className="text-zinc-500 text-xs leading-relaxed">When high-energy particles hit heavy materials like aluminum, they shatter, creating a secondary &quot;shower&quot; of radiation inside the habitat.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Layer 3: Future Solutions */}
            <section className="space-y-12">
                <div className="max-w-3xl space-y-6">
                    <div className="flex items-center gap-3 text-[#FF4000] mb-2">
                        <ShieldCheck className="h-5 w-5" />
                        <span className="text-xs font-mono uppercase tracking-[0.3em]">03 / Future Solutions</span>
                    </div>
                    <h2 className="text-3xl font-light text-white leading-tight">
                        Active Resilience
                    </h2>
                    <p className="text-zinc-300 leading-relaxed text-lg">
                        We are moving from passive protection to active mitigation technologies.
                    </p>
                </div>

                {/* Header image for the Active Resilience section */}
                <div className="rounded-2xl border border-white/10 bg-zinc-900/50 overflow-hidden max-w-5xl mx-auto">
                    <Image
                        src="/images/Active Resilience.png"
                        alt="Active Resilience — advanced dust and radiation mitigation technologies"
                        width={0}
                        height={0}
                        sizes="100vw"
                        className="w-full h-auto object-contain"
                    />
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    <div className="p-8 border border-white/10 bg-white/[0.02] rounded-2xl space-y-4">
                        <Zap className="h-8 w-8 text-[#FF4000] mb-2" />
                        <h3 className="text-white font-medium uppercase text-sm tracking-wider">Electrodynamic Dust Shields (EDS)</h3>
                        <p className="text-zinc-500 text-sm leading-relaxed">Using &quot;electric curtains&quot;—alternating electric fields—on solar panels and visors to actively repel dust without mechanical wiping.</p>
                    </div>
                    <div className="p-8 border border-white/10 bg-white/[0.02] rounded-2xl space-y-4">
                        <Activity className="h-8 w-8 text-[#FF4000] mb-2" />
                        <h3 className="text-white font-medium uppercase text-sm tracking-wider">Hydro-Shielding Modules</h3>
                        <p className="text-zinc-500 text-sm leading-relaxed">Lining sleeping quarters with water tanks. Hydrogen is the most effective element for stopping cosmic radiation while serving as a critical reserve.</p>
                    </div>
                    <div className="p-8 border border-white/10 bg-white/[0.02] rounded-2xl space-y-4">
                        <ShieldAlert className="h-8 w-8 text-[#FF4000] mb-2" />
                        <h3 className="text-white font-medium uppercase text-sm tracking-wider">Boron-Nitride Nanotubes</h3>
                        <p className="text-zinc-500 text-sm leading-relaxed">Developing lightweight, ultra-strong fabrics permeated with boron, which is exceptionally good at capturing harmful secondary neutrons from cosmic rays.</p>
                    </div>
                </div>
            </section>

        </div>
    );
}
