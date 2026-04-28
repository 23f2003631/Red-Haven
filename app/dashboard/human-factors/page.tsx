"use client";

import React from "react";
import Image from "next/image";
import { BrainCircuit, HeartPulse, Activity, Moon, Users } from "lucide-react";

export default function HumanFactorsPage() {
    return (
        <div className="space-y-16 animate-in fade-in duration-700 pb-20">

            {/* Header */}
            <header className="border-b border-white/10 pb-8">
                <h1 className="text-4xl font-light text-white uppercase tracking-tight mb-4">Human Factors on Mars</h1>
                <p className="text-zinc-500 font-mono text-sm max-w-3xl">
                    The mind in the void: Addressing the psychological and physiological challenges of permanent off-world living.
                </p>
            </header>

            {/* Layer 1: Concept Overview */}
            <section className="grid lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-7 space-y-6">
                    <div className="flex items-center gap-3 text-[#FF4000] mb-2">
                        <BrainCircuit className="h-5 w-5" />
                        <span className="text-xs font-mono uppercase tracking-[0.3em]">01 / Concept Overview</span>
                    </div>
                    <h2 className="text-3xl font-light text-white leading-tight">
                        The Psychology of Isolation
                    </h2>
                    <p className="text-zinc-300 leading-relaxed text-lg">
                        Sending humans to Mars isn&apos;t just an engineering challenge; it&apos;s a social and psychological one. Humans are evolved for Earth&apos;s blue skies, 24-hour cycles, and complex social networks. On Mars, explorers live in confined, pressurized &quot;tin cans&quot; with high-stakes stress and a permanent communication lag of up to 22 minutes.
                    </p>
                    <p className="text-zinc-400 leading-relaxed">
                        Maintaining &quot;human-readiness&quot; requires a deep understanding of crew cohesion, individual resilience, and the biological impact of living in 38% of Earth&apos;s gravity.
                    </p>
                </div>
                {/* Image: Circadian Rhythm — responsive, no fixed height */}
                <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-zinc-900/50 overflow-hidden relative group">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-30 pointer-events-none z-10" />
                    <Image
                        src="/images/Circadian Rhythm.png"
                        alt="Circadian Rhythm Sync Cycle — human biological clock adjustment for 24.6h Martian sol"
                        width={0}
                        height={0}
                        sizes="100vw"
                        className="w-full h-auto object-contain"
                    />
                </div>
            </section>

            {/* Layer 2: Current Limitations */}
            <section className="grid lg:grid-cols-12 gap-12 items-start">
                {/* Image: Bone Density Decay — responsive, no fixed height */}
                <div className="lg:col-span-5 order-2 lg:order-1 rounded-2xl border border-white/10 bg-zinc-900/50 overflow-hidden relative group">
                    <div className="absolute inset-0 bg-gradient-to-bl from-zinc-800/20 to-transparent pointer-events-none z-10" />
                    <Image
                        src="/images/Bone density Decay.png"
                        alt="Bone Density Decay — comparative skeletal degradation at 1G vs 0.38G gravity"
                        width={0}
                        height={0}
                        sizes="100vw"
                        className="w-full h-auto object-contain"
                    />
                </div>
                <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
                    <div className="flex items-center gap-3 text-zinc-500 mb-2">
                        <HeartPulse className="h-5 w-5" />
                        <span className="text-xs font-mono uppercase tracking-[0.3em]">02 / Current Limitations</span>
                    </div>
                    <h2 className="text-3xl font-light text-white leading-tight">
                        Biological Atrophy
                    </h2>
                    <p className="text-zinc-300 leading-relaxed text-lg">
                        Our bodies are &quot;use-it-or-lose-it&quot; systems designed for Earth&apos;s gravity. Without constant resistance, bones become brittle and muscles—including the heart—weaken significantly.
                    </p>
                    <div className="grid sm:grid-cols-2 gap-6 pt-4">
                        <div className="p-4 border border-white/5 bg-white/[0.02] rounded-lg">
                            <h4 className="text-white text-sm font-medium mb-2 uppercase tracking-wider">Communication Lag</h4>
                            <p className="text-zinc-500 text-xs leading-relaxed">The delay prevents real-time conversation with loved ones on Earth, leading to a profound sense of &quot;detachment&quot; and loneliness.</p>
                        </div>
                        <div className="p-4 border border-white/5 bg-white/[0.02] rounded-lg">
                            <h4 className="text-white text-sm font-medium mb-2 uppercase tracking-wider">Sensory Deprivation</h4>
                            <p className="text-zinc-500 text-xs leading-relaxed">The absence of Earth&apos;s smells, varied weather, and open horizons can lead to &quot;Earth-sickness&quot; and chronic boredom.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Layer 3: Future Solutions */}
            <section className="space-y-12">
                <div className="max-w-3xl space-y-6">
                    <div className="flex items-center gap-3 text-[#FF4000] mb-2">
                        <Moon className="h-5 w-5" />
                        <span className="text-xs font-mono uppercase tracking-[0.3em]">03 / Future Solutions</span>
                    </div>
                    <h2 className="text-3xl font-light text-white leading-tight">
                        Cultivating Connection
                    </h2>
                    <p className="text-zinc-300 leading-relaxed text-lg">
                        We are designing habitats that nourish the soul as much as the body.
                    </p>
                </div>

                {/* Header image for the Cultivating Connection section */}
                <div className="rounded-2xl border border-white/10 bg-zinc-900/50 overflow-hidden max-w-5xl mx-auto">
                    <Image
                        src="/images/Cultivating Connection.png"
                        alt="Cultivating Connection — biophilic habitat design for psychological well-being"
                        width={0}
                        height={0}
                        sizes="100vw"
                        className="w-full h-auto object-contain"
                    />
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    <div className="group p-8 border border-white/10 bg-white/[0.02] rounded-2xl space-y-4">
                        <Activity className="h-8 w-8 text-[#FF4000] mb-2" />
                        <h3 className="text-white font-medium uppercase text-sm tracking-wider">Artificial Loading</h3>
                        <p className="text-zinc-500 text-sm leading-relaxed">Advanced wearable compression suits and exercise machines that use electromagnetic resistance to simulate Earth&apos;s 1G load on the musculoskeletal system.</p>
                    </div>
                    <div className="group p-8 border border-white/10 bg-white/[0.02] rounded-2xl space-y-4">
                        <Users className="h-8 w-8 text-[#FF4000] mb-2" />
                        <h3 className="text-white font-medium uppercase text-sm tracking-wider">Biophilic Architecture</h3>
                        <p className="text-zinc-500 text-sm leading-relaxed">Integrating &quot;green zones&quot; with Earth-mimicking light cycles and natural vegetation, which has been shown to reduce cortisol levels and improve crew focus.</p>
                    </div>
                    <div className="group p-8 border border-white/10 bg-white/[0.02] rounded-2xl space-y-4">
                        <BrainCircuit className="h-8 w-8 text-[#FF4000] mb-2" />
                        <h3 className="text-white font-medium uppercase text-sm tracking-wider">Asynchronous Presence</h3>
                        <p className="text-zinc-500 text-sm leading-relaxed">Using high-fidelity VR holographic recordings from Earth to create experiences of &quot;being home,&quot; helping maintained social ties across the void of space.</p>
                    </div>
                </div>
            </section>

        </div>
    );
}
