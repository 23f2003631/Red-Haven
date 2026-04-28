"use client";

import React, { useState } from "react";

export default function DashboardOverview() {
  const [iframeLoaded, setIframeLoaded] = useState(false);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">

      {/* Header Section */}
      <div className="flex flex-col gap-2 border-b border-white/10 pb-6">
        <h1 className="text-3xl font-light tracking-tight text-white uppercase">Mars Overview</h1>
        <p className="text-zinc-500 max-w-2xl font-mono text-sm max-w-3xl">
          Current status of the Martian environment and the interplanetary communications network.
        </p>
      </div>

      {/* Main Content Split */}
      <div className="grid lg:grid-cols-12 gap-8 h-[calc(100vh-16rem)] min-h-[600px]">
        {/* Left Side: Educational Context */}
        <div className="lg:col-span-4 flex flex-col gap-8 pr-4 overflow-y-auto scrollbar-hide">

          {/* Section 1: Network Overview */}
          <div className="space-y-4">
            <h2 className="text-xl font-light text-[#FF4000] uppercase tracking-widest border-l-2 border-[#FF4000] pl-4">
              Mars Relay Network
            </h2>
            <p className="text-zinc-300 leading-relaxed">
              The Mars Relay Network is a constellation of orbiters from NASA and ESA that serve as the backbone for interplanetary communication. Since direct-to-Earth transmission is often blocked by planetary rotation, landers and rovers transmit data up to these orbiters, which then relay the signal back to the Deep Space Network on Earth.
            </p>
          </div>

          {/* Section 2: Criticality */}
          <div className="space-y-4">
            <h2 className="text-xl font-light text-white uppercase tracking-widest border-l-2 border-white/20 pl-4">
              Why It Matters
            </h2>
            <p className="text-zinc-400 leading-relaxed">
              Without this relay system, surface operations would vary between difficult and impossible. High-bandwidth scientific data, high-definition imagery, and critical telemetry from Red Haven all depend on these orbital nodes. Future human settlements will require a dedicated, high-capacity internet constellation to maintain constant contact with Earth.
            </p>
          </div>

          {/* Source / Info */}
          <div className="mt-auto pt-8 border-t border-white/10">
            <p className="text-xs text-zinc-600 font-mono">
              DATA SOURCE: NASA / JPL-CALTECH
            </p>
            <p className="text-xs text-zinc-600 mt-2">
              Displays real-time positions of Mars Odyssy, MRO, MAVEN, TGO, and Mars Express.
            </p>
          </div>

        </div>

        {/* Right Side: NASA Eyes Visualization */}
        <div className="lg:col-span-8 relative rounded-xl overflow-hidden border border-white/10 bg-black">
          {!iframeLoaded && (
            <div className="absolute inset-0 flex items-center justify-center bg-zinc-900 z-0">
              <p className="text-zinc-500 font-mono animate-pulse">ESTABLISHING UPLINK...</p>
            </div>
          )}
          <iframe
            src="https://eyes.nasa.gov/apps/mrn/index.html#/mars"
            className="absolute inset-0 w-full h-full z-10 opacity-0 transition-opacity duration-1000"
            style={{ opacity: iframeLoaded ? 1 : 0 }}
            onLoad={() => setIframeLoaded(true)}
            title="NASA Eyes on the Mars Relay Network"
            loading="lazy"
            allow="fullscreen"
          />

          <div className="absolute bottom-4 right-4 z-20 pointer-events-none">
            <div className="bg-black/80 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full">
              <p className="text-[10px] text-white/50 font-mono uppercase">Interactive Visualization</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
