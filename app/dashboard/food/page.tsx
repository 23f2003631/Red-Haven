"use client";

import React from "react";
import Image from "next/image";
import { Sprout, Utensils, AlertTriangle, CloudSun, Leaf, RefreshCw } from "lucide-react";

export default function GrowingFoodPage() {
    return (
        <div className="space-y-16 animate-in fade-in duration-700 pb-20">

            {/* Header */}
            <header className="border-b border-white/10 pb-8">
                <h1 className="text-4xl font-light text-white uppercase tracking-tight mb-4">Growing Food on Mars</h1>
                <p className="text-zinc-500 font-mono text-sm max-w-3xl">
                    Farming the red desert: Transitioning from Earth-shipped rations to Martian self-sufficiency.
                </p>
            </header>

            {/* Layer 1: Concept Overview */}
            <section className="grid lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-7 space-y-6">
                    <div className="flex items-center gap-3 text-[#FF4000] mb-2">
                        <Sprout className="h-5 w-5" />
                        <span className="text-xs font-mono uppercase tracking-[0.3em]">01 / Concept Overview</span>
                    </div>
                    <h2 className="text-3xl font-light text-white leading-tight">
                        The Martian Greenhouse
                    </h2>
                    <p className="text-zinc-300 leading-relaxed text-lg">
                        Shipping food from Earth is expensive and unsustainable—every kilogram costs thousands of dollars. To stay on Mars, we must grow our own. This requires creating a &quot;mini-Earth&quot; environment where crops can perform photosynthesis. Beyond just calories, fresh plants are vital for the psychological health of explorers living in a monochromatic world.
                    </p>
                    <p className="text-zinc-400 leading-relaxed">
                        Martian agriculture isn&apos;t just about soil; it&apos;s about managing atmospheric composition, light levels, and nutrient cycles within a perfectly controlled biosphere.
                    </p>
                </div>
                {/* Image: Hydroponic Array Schematic — responsive, no fixed height */}
                <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-zinc-900/50 overflow-hidden relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent opacity-30 pointer-events-none z-10" />
                    <Image
                        src="/images/Hydroponic Array Schematic.png"
                        alt="Hydroponic Array Schematic — soilless growing systems for Martian agriculture"
                        width={0}
                        height={0}
                        sizes="100vw"
                        className="w-full h-auto object-contain"
                    />
                </div>
            </section>

            {/* Layer 2: Current Limitations */}
            <section className="grid lg:grid-cols-12 gap-12 items-start">
                {/* Image: Martian Light Deficit — responsive, no fixed height */}
                <div className="lg:col-span-5 order-2 lg:order-1 rounded-2xl border border-white/10 bg-zinc-900/50 overflow-hidden relative group">
                    <div className="absolute inset-0 bg-gradient-to-bl from-zinc-800/20 to-transparent pointer-events-none z-10" />
                    <Image
                        src="/images/Martian Light Deficit.png"
                        alt="Martian Light Deficit — solar irradiance comparison between Earth and Mars"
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
                        The Sterile Sands
                    </h2>
                    <p className="text-zinc-300 leading-relaxed text-lg">
                        Unlike rich Earth soil, Martian &quot;soil&quot; (regolith) is actually pulverized volcanic rock. It lacks organic matter and is infused with toxic perchlorates.
                    </p>
                    <div className="grid sm:grid-cols-2 gap-6 pt-4">
                        <div className="p-4 border border-white/5 bg-white/[0.02] rounded-lg">
                            <h4 className="text-white text-sm font-medium mb-2 uppercase tracking-wider">Light Depletion</h4>
                            <p className="text-zinc-500 text-xs leading-relaxed">Mars is 50% further from the Sun. Natural sunlight is often too weak for many crops, requiring massive supplemental LED arrays.</p>
                        </div>
                        <div className="p-4 border border-white/5 bg-white/[0.02] rounded-lg">
                            <h4 className="text-white text-sm font-medium mb-2 uppercase tracking-wider">Dust Shadows</h4>
                            <p className="text-zinc-500 text-xs leading-relaxed">Global dust storms can block 90% of sunlight for weeks, potentially causing total crop failure if backup power is insufficient.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Layer 3: Future Solutions */}
            <section className="space-y-12">
                <div className="max-w-3xl space-y-6">
                    <div className="flex items-center gap-3 text-[#FF4000] mb-2">
                        <Leaf className="h-5 w-5" />
                        <span className="text-xs font-mono uppercase tracking-[0.3em]">03 / Future Solutions</span>
                    </div>
                    <h2 className="text-3xl font-light text-white leading-tight">
                        Synthetic Agriculture
                    </h2>
                    <p className="text-zinc-300 leading-relaxed text-lg">
                        We are redefining what &quot;farming&quot; looks like for a multi-planetary species.
                    </p>
                </div>

                {/* Header image for the Synthetic Agriculture section */}
                <div className="rounded-2xl border border-white/10 bg-zinc-900/50 overflow-hidden max-w-5xl mx-auto">
                    <Image
                        src="/images/Synthetic Agriculture.png"
                        alt="Synthetic Agriculture — advanced crop engineering for Martian conditions"
                        width={0}
                        height={0}
                        sizes="100vw"
                        className="w-full h-auto object-contain"
                    />
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    <div className="group p-8 border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] transition-all rounded-2xl space-y-4">
                        <div className="text-green-500 mb-4 transition-transform group-hover:scale-110">
                            <CloudSun className="h-10 w-10" />
                        </div>
                        <h3 className="text-white font-medium uppercase text-sm tracking-wider">Red-Optimized Photosynthesis</h3>
                        <p className="text-zinc-500 text-sm leading-relaxed">Genetically engineering crops that are specifically tuned to use the reddish-orange spectrum of Martian sunlight more efficiently, reducing energy needs.</p>
                    </div>
                    <div className="group p-8 border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] transition-all rounded-2xl space-y-4">
                        <div className="text-blue-500 mb-4 transition-transform group-hover:scale-110">
                            <RefreshCw className="h-10 w-10" />
                        </div>
                        <h3 className="text-white font-medium uppercase text-sm tracking-wider">Vertical Aeroponics</h3>
                        <p className="text-zinc-500 text-sm leading-relaxed">Growing plants in air or mist without soil. This saves 95% more water than traditional farming and allows for 24/7 harvest cycles in minimal space.</p>
                    </div>
                    <div className="group p-8 border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] transition-all rounded-2xl space-y-4">
                        <div className="text-[#FF4000] mb-4 transition-transform group-hover:scale-110">
                            <Utensils className="h-10 w-10" />
                        </div>
                        <h3 className="text-white font-medium uppercase text-sm tracking-wider">Cultured Protein</h3>
                        <p className="text-zinc-500 text-sm leading-relaxed">Using bioreactors to grow lab-grown meat and lab-grown milk, providing essential fats and proteins without the need for resource-heavy livestock.</p>
                    </div>
                </div>
            </section>

        </div>
    );
}
