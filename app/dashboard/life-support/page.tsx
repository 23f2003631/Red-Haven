"use client";

import React from "react";
import Image from "next/image";
import { Wind, Thermometer, RefreshCw, Zap, Container } from "lucide-react";

export default function SurvivalSystemsPage() {
    return (
        <div className="space-y-16 animate-in fade-in duration-700 pb-20">

            {/* Header */}
            <header className="border-b border-white/10 pb-8">
                <h1 className="text-4xl font-light text-white uppercase tracking-tight mb-4">Survival Systems</h1>
                <p className="text-zinc-500 font-mono text-sm max-w-3xl">
                    Closing the loop: Turning a hostile atmosphere into a breathable sanctuary.
                </p>
            </header>

            {/* Layer 1: Concept Overview */}
            <section className="grid lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-7 space-y-6">
                    <div className="flex items-center gap-3 text-[#FF4000] mb-2">
                        <Wind className="h-5 w-5" />
                        <span className="text-xs font-mono uppercase tracking-[0.3em]">01 / Concept Overview</span>
                    </div>
                    <h2 className="text-3xl font-light text-white leading-tight">
                        The Closed-Loop Ecosystem
                    </h2>
                    <p className="text-zinc-300 leading-relaxed text-lg">
                        On Mars, every breath is an engineered event. Survival Systems (formally Environmental Control and Life Support Systems or ECLSS) must perform three critical functions: providing oxygen, removing carbon dioxide, and regulating temperature and pressure. Unlike Earth, where these are provided by a global biosphere, a Martian habitat must be a perfectly sealed, self-correcting machine.
                    </p>
                    <p className="text-zinc-400 leading-relaxed">
                        The system works by scrubbing CO₂ from the air using molecular sieves and recycling it back into oxygen through chemical processes like the Sabatier reaction.
                    </p>
                </div>
                {/* Image: ECLSS Flow — responsive, no fixed height */}
                <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-zinc-900/50 overflow-hidden relative group">
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#FF4000]/5 to-transparent opacity-50 pointer-events-none z-10" />
                    <Image
                        src="/images/ECLSS Flow.png"
                        alt="ECLSS Flow Hierarchy — Environmental Control and Life Support System schematic"
                        width={0}
                        height={0}
                        sizes="100vw"
                        className="w-full h-auto object-contain"
                    />
                </div>
            </section>

            {/* Layer 2: Current Limitations */}
            <section className="grid lg:grid-cols-12 gap-12 items-start">
                {/* Image: Concentration Risk — responsive, no fixed height */}
                <div className="lg:col-span-5 order-2 lg:order-1 rounded-2xl border border-white/10 bg-zinc-900/50 overflow-hidden relative group">
                    <div className="absolute inset-0 bg-gradient-to-bl from-zinc-800/20 to-transparent pointer-events-none z-10" />
                    <Image
                        src="/images/Concentration Risk.png"
                        alt="CO₂ Concentration Risk — toxic buildup levels in sealed habitats"
                        width={0}
                        height={0}
                        sizes="100vw"
                        className="w-full h-auto object-contain"
                    />
                </div>
                <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
                    <div className="flex items-center gap-3 text-zinc-500 mb-2">
                        <Container className="h-5 w-5" />
                        <span className="text-xs font-mono uppercase tracking-[0.3em]">02 / Current Limitations</span>
                    </div>
                    <h2 className="text-3xl font-light text-white leading-tight">
                        The Cost of Failure
                    </h2>
                    <p className="text-zinc-300 leading-relaxed text-lg">
                        Existing life support technology, like that on the ISS, is incredibly complex and requires frequent maintenance from Earth. On Mars, the resupply chain is months away.
                    </p>
                    <div className="grid sm:grid-cols-2 gap-6 pt-4">
                        <div className="p-4 border border-white/5 bg-white/[0.02] rounded-lg">
                            <h4 className="text-white text-sm font-medium mb-2 uppercase tracking-wider">Mechanical Complexity</h4>
                            <p className="text-zinc-500 text-xs leading-relaxed">Pumps, valves, and sensors fail. On Mars, we cannot simply &quot;open a window&quot; to vent trace contaminants or smoke.</p>
                        </div>
                        <div className="p-4 border border-white/5 bg-white/[0.02] rounded-lg">
                            <h4 className="text-white text-sm font-medium mb-2 uppercase tracking-wider">Trace Contaminants</h4>
                            <p className="text-zinc-500 text-xs leading-relaxed">Off-gassing from electronics and materials can build up to toxic levels without extremely sensitive filtering.</p>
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
                        Bio-Regenerative Life Support
                    </h2>
                    <p className="text-zinc-300 leading-relaxed text-lg">
                        The next generation of life support will look less like a factory and more like a garden.
                    </p>
                </div>

                {/* Header image for the Bio-Regenerative section */}
                <div className="rounded-2xl border border-white/10 bg-zinc-900/50 overflow-hidden max-w-5xl mx-auto">
                    <Image
                        src="/images/Bio-Regenerative Life support.png"
                        alt="Bio-Regenerative Life Support — plant-based atmospheric recycling systems"
                        width={0}
                        height={0}
                        sizes="100vw"
                        className="w-full h-auto object-contain"
                    />
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    <div className="p-8 border border-white/10 bg-white/[0.02] rounded-2xl space-y-4">
                        <Thermometer className="h-8 w-8 text-[#FF4000] mb-2" />
                        <h3 className="text-white font-medium uppercase text-sm tracking-wider">High-Efficiency Heat Pumps</h3>
                        <p className="text-zinc-500 text-sm leading-relaxed">Advanced thermal management systems that harvest heat from electronics to keep living quarters warm during the -100°C Martian nights.</p>
                    </div>
                    <div className="p-8 border border-white/10 bg-white/[0.02] rounded-2xl space-y-4">
                        <Wind className="h-8 w-8 text-[#FF4000] mb-2" />
                        <h3 className="text-white font-medium uppercase text-sm tracking-wider">Algae Photobioreactors</h3>
                        <p className="text-zinc-500 text-sm leading-relaxed">Algae tanks can scrub CO₂ more efficiently than mechanical systems while producing oxygen and even edible protein as a byproduct.</p>
                    </div>
                    <div className="p-8 border border-white/10 bg-white/[0.02] rounded-2xl space-y-4">
                        <Zap className="h-8 w-8 text-[#FF4000] mb-2" />
                        <h3 className="text-white font-medium uppercase text-sm tracking-wider">Solid State Scrubbing</h3>
                        <p className="text-zinc-500 text-sm leading-relaxed">Moving away from moving parts to solid-state chemical reactions that operate with zero vibration and simplified maintenance cycles.</p>
                    </div>
                </div>
            </section>

        </div>
    );
}
