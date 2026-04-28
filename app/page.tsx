"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SparklesCore } from "@/components/ui/sparkles";
import { CometCard } from "@/components/ui/comet-card";

gsap.registerPlugin(ScrollTrigger);

const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
});

const marsSplineSceneUrl =
  "https://prod.spline.design/wQJuKSehQlIrsClx/scene.splinecode";

export default function Home() {
  const landingRootRef = useRef<HTMLDivElement | null>(null);
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const splineStageRef = useRef<HTMLDivElement | null>(null);
  const heroOverlayRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (
      !landingRootRef.current ||
      !heroSectionRef.current ||
      !splineStageRef.current ||
      !heroOverlayRef.current
    ) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: heroSectionRef.current,
          start: "top top",
          end: "+=1800",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      timeline
        .to(
          splineStageRef.current,
          {
            scale: 1.2,
            y: -60,
            ease: "none",
          },
          0,
        )
        .to(
          heroOverlayRef.current,
          {
            opacity: 0,
            ease: "none",
          },
          0.25,
        )
        .to(
          splineStageRef.current,
          {
            scale: 1.55,
            y: -160,
            ease: "none",
          },
          0.55,
        );
    }, landingRootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={landingRootRef} className="bg-black text-white">
      <section
        ref={heroSectionRef}
        className="relative h-svh w-full overflow-hidden"
      >
        <div
          ref={splineStageRef}
          className="absolute inset-0 origin-center will-change-transform"
        >
          <Spline scene={marsSplineSceneUrl} />
        </div>

        <div className="absolute inset-0 bg-linear-to-b from-black/45 via-black/10 to-black/80" />

        <div
          ref={heroOverlayRef}
          className="pointer-events-none absolute inset-0 z-10 flex items-center"
        >
          <div className="w-full px-4 md:px-8 lg:px-10">
            <div className="sm:hidden text-center">
              <p className="text-[clamp(2.4rem,10vw,4.5rem)] font-medium tracking-normal text-white/90">
                RED HAVEN
              </p>
            </div>

            <div
              className="hidden sm:flex w-full items-center justify-center pointer-events-none"
              style={{ gap: "clamp(12rem, 28vw, 36rem)" }}
            >
              <p className="whitespace-nowrap text-[clamp(2rem,4vw,4rem)] font-light tracking-[0.3em] text-[#FF4000] pl-[clamp(3rem,5vw,7rem)]">
                RED
              </p>
              <p className="whitespace-nowrap text-[clamp(2rem,4vw,4rem)] font-light tracking-[0.3em] text-white pl-[clamp(5rem,9vw,12rem)]">
                HAVEN
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="relative isolate w-full bg-black">
        <div className="absolute inset-0 h-full w-full pointer-events-none">
          <SparklesCore
            id="landing-sparkles"
            background="transparent"
            minSize={0.6}
            maxSize={1.4}
            particleDensity={100}
            particleColor="#FFFFFF"
            className="w-full h-full"
          />
        </div>
        <div className="relative z-10">
          <section className="relative mx-auto max-w-5xl px-6 py-20 md:px-12 md:py-28">
            <div className="grid gap-10 md:grid-cols-12">
              <div className="md:col-span-5">
                <p className="text-xs tracking-[0.38em] text-white/70">RED HAVEN</p>
                <h1 className="mt-4 text-3xl font-semibold leading-[1.08] md:text-5xl">
                  First sustainable human settlement on Mars.
                </h1>
              </div>
              <div className="md:col-span-7">
                <p className="text-base leading-7 text-white/70 md:text-lg">
                  A cinematic system visualization: survival interdependence, environmental stress, failure propagation,
                  and recovery — built for 1000 inhabitants.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <Link
                    href="/transition"
                    className="inline-flex h-12 items-center justify-center rounded-full bg-[#FF4000] px-7 text-sm font-semibold text-black transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Enter Mars
                  </Link>
                  <p className="text-xs text-white/55">Scroll to descend.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="relative mx-auto max-w-5xl px-6 pb-20 md:px-12 md:pb-28">
            <div className="grid gap-10 md:grid-cols-12">
              <div className="md:col-span-5">
                <h2 className="text-2xl font-semibold tracking-tight">
                  Survival is a network.
                </h2>
              </div>
              <div className="md:col-span-7">
                <p className="text-base leading-7 text-white/70">
                  Red Haven is not a dashboard of numbers. It is a living interaction model.
                  Change the environment, watch the systems strain, observe how failures
                  cascade, and judge whether recovery remains plausible over decades.
                </p>
              </div>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              <CometCard>
                <div className="rounded-2xl border border-white/10 bg-[#111111] p-6 text-white h-full">
                  <p className="text-xs tracking-[0.3em] text-white/55">WATER</p>
                  <p className="mt-3 text-sm leading-6 text-white/75">
                    Closed-loop recycling, reserve buffers, loss rates.
                  </p>
                </div>
              </CometCard>
              <CometCard>
                <div className="rounded-2xl border border-white/10 bg-[#111111] p-6 text-white h-full">
                  <p className="text-xs tracking-[0.3em] text-white/55">ENERGY</p>
                  <p className="mt-3 text-sm leading-6 text-white/75">
                    Generation, storage, and storm-driven degradation.
                  </p>
                </div>
              </CometCard>
              <CometCard>
                <div className="rounded-2xl border border-white/10 bg-[#111111] p-6 text-white h-full">
                  <p className="text-xs tracking-[0.3em] text-white/55">ENVIRONMENT</p>
                  <p className="mt-3 text-sm leading-6 text-white/75">
                    Dust storms, thermal swings, day/night cycles.
                  </p>
                </div>
              </CometCard>
            </div>
          </section>

          <section className="relative mx-auto max-w-5xl px-6 pb-20 md:px-12 md:pb-28">
            <div className="grid gap-10 md:grid-cols-12">
              <div className="md:col-span-5">
                <h2 className="text-2xl font-semibold tracking-tight">What to test.</h2>
                <p className="mt-3 text-sm leading-6 text-white/60">
                  The goal is clarity: when the environment changes, the systems react — and the consequences are visible.
                </p>
              </div>
              <div className="md:col-span-7">
                <div className="grid gap-4">
                  <CometCard>
                    <div className="rounded-2xl border border-white/10 bg-[#111111] p-6 text-white h-full">
                      <p className="text-xs tracking-[0.3em] text-white/55">01 · DUST STORM</p>
                      <p className="mt-3 text-sm leading-6 text-white/75">
                        Solar generation drops, storage drains, and non-essential loads are shed.
                      </p>
                    </div>
                  </CometCard>
                  <CometCard>
                    <div className="rounded-2xl border border-white/10 bg-[#111111] p-6 text-white h-full">
                      <p className="text-xs tracking-[0.3em] text-white/55">02 · ENERGY SHORTAGE</p>
                      <p className="mt-3 text-sm leading-6 text-white/75">
                        Water recycling efficiency degrades under power constraint — reserves begin trending.
                      </p>
                    </div>
                  </CometCard>
                  <CometCard>
                    <div className="rounded-2xl border border-white/10 bg-[#111111] p-6 text-white h-full">
                      <p className="text-xs tracking-[0.3em] text-white/55">03 · CASCADE + RECOVERY</p>
                      <p className="mt-3 text-sm leading-6 text-white/75">
                        Trigger a leak or pump failure, then restore stability with gradual maintenance-driven recovery.
                      </p>
                    </div>
                  </CometCard>
                </div>
              </div>
            </div>
          </section>

          <section className="relative mx-auto w-full max-w-[95vw] px-4 pb-20 md:px-6 md:pb-28">
            <div className="mb-12 max-w-7xl mx-auto">
              <h2 className="text-2xl font-semibold tracking-tight">Planetary Context.</h2>
              <p className="mt-3 text-sm leading-6 text-white/60 max-w-2xl">
                Before we build, we must understand the constraints of our new home. Mars is a world of extremes, requiring precise engineering to sustain human life.
              </p>
            </div>

            <div className="flex flex-col gap-12">

              {/* Card 1: Physical Characteristics */}
              <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0A0A0A] backdrop-blur-md transition-all duration-500 hover:border-white/20 hover:shadow-2xl hover:shadow-black/50 w-full">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-50" />
                <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none" />

                {/* Natural flow layout — no absolute positioning, height adapts to image */}
                <div className="flex flex-col lg:flex-row-reverse">
                  {/* Image (Right) — uses intrinsic aspect ratio */}
                  <div className="w-full lg:w-[70%] bg-zinc-900/50 border-b lg:border-b-0 lg:border-l border-white/5 relative">
                    <Image
                      src="/images/Physical.png"
                      alt="Mars Physical Characteristics — a terrestrial planet with iron oxide dust"
                      width={0}
                      height={0}
                      sizes="100vw"
                      className="w-full h-auto object-contain"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/80 to-transparent z-10 pointer-events-none" />
                  </div>

                  {/* Content (30% width) */}
                  <div className="w-full lg:w-[30%] p-8 lg:p-12 flex flex-col justify-center bg-[#0A0A0A]/80 backdrop-blur-xl relative z-20">
                    <div>
                      <h3 className="text-3xl font-medium text-white mb-6">Physical Characteristics</h3>
                      <p className="text-lg text-zinc-400 leading-relaxed">
                        Mars is a terrestrial planet with a surface area similar to Earth's dry land. Its red-orange appearance is caused by iron oxide dust suspended in the thin atmosphere.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-8 mt-12 pt-8 border-t border-white/5">
                      <div>
                        <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Diameter</div>
                        <div className="text-white font-mono text-xl">6,779 km</div>
                      </div>
                      <div>
                        <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Gravity</div>
                        <div className="text-white font-mono text-xl">3.721 m/s²</div>
                      </div>
                      <div>
                        <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Mass</div>
                        <div className="text-white font-mono text-xl">0.107 Earths</div>
                      </div>
                      <div>
                        <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Surface Area</div>
                        <div className="text-white font-mono text-xl">144.8M km²</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: Orbit & Time */}
              <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0A0A0A] backdrop-blur-md transition-all duration-500 hover:border-white/20 hover:shadow-2xl hover:shadow-black/50 w-full">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-50" />
                <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none" />

                <div className="flex flex-col lg:flex-row">
                  {/* Left: Image — intrinsic sizing */}
                  <div className="w-full lg:w-[70%] bg-zinc-900/50 border-b lg:border-b-0 lg:border-r border-white/5 relative">
                    <Image
                      src="/images/Orbit.png"
                      alt="Mars Orbit and Time — sol length, year, and axial tilt"
                      width={0}
                      height={0}
                      sizes="100vw"
                      className="w-full h-auto object-contain"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/80 to-transparent z-10 pointer-events-none" />
                  </div>

                  {/* Right: Content */}
                  <div className="w-full lg:w-[30%] p-8 lg:p-12 flex flex-col justify-center bg-[#0A0A0A]/80 backdrop-blur-xl relative z-20">
                    <div>
                      <h3 className="text-3xl font-medium text-white mb-6">Orbit & Time</h3>
                      <p className="text-lg text-zinc-400 leading-relaxed">
                        A Martian day (Sol) is only slightly longer than Earth's. However, its year is nearly twice as long, and its eccentric orbit creates significant seasonal thermal variations.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-8 mt-12 pt-8 border-t border-white/5">
                      <div>
                        <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Sol Length</div>
                        <div className="text-white font-mono text-xl">24h 37m 22s</div>
                      </div>
                      <div>
                        <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Year Length</div>
                        <div className="text-white font-mono text-xl">687 Days</div>
                      </div>
                      <div>
                        <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Axial Tilt</div>
                        <div className="text-white font-mono text-xl">25.19°</div>
                      </div>
                      <div>
                        <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Avg Distance</div>
                        <div className="text-white font-mono text-xl">1.52 AU</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 3: Atmosphere */}
              <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0A0A0A] backdrop-blur-md transition-all duration-500 hover:border-white/20 hover:shadow-2xl hover:shadow-black/50 w-full">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-50" />
                <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none" />

                <div className="flex flex-col lg:flex-row-reverse">
                  {/* Image (Right) */}
                  <div className="w-full lg:w-[70%] bg-zinc-900/50 border-b lg:border-b-0 lg:border-l border-white/5 relative">
                    <Image
                      src="/images/Atmosphere.png"
                      alt="Mars Atmosphere — tenuous CO₂ atmosphere with minimal radiation shielding"
                      width={0}
                      height={0}
                      sizes="100vw"
                      className="w-full h-auto object-contain"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/80 to-transparent z-10 pointer-events-none" />
                  </div>

                  {/* Content */}
                  <div className="w-full lg:w-[30%] p-8 lg:p-12 flex flex-col justify-center bg-[#0A0A0A]/80 backdrop-blur-xl relative z-20">
                    <div>
                      <h3 className="text-3xl font-medium text-white mb-6">Atmosphere</h3>
                      <p className="text-lg text-zinc-400 leading-relaxed">
                        The atmosphere is tenuous and dusty, composed mostly of carbon dioxide. With less than 1% of Earth's surface pressure, it offers negligible protection against cosmic radiation.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-8 mt-12 pt-8 border-t border-white/5">
                      <div>
                        <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Pressure</div>
                        <div className="text-white font-mono text-xl">0.6 kPa</div>
                      </div>
                      <div>
                        <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">CO₂ Level</div>
                        <div className="text-white font-mono text-xl">95.32%</div>
                      </div>
                      <div>
                        <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Nitrogen</div>
                        <div className="text-white font-mono text-xl">2.6%</div>
                      </div>
                      <div>
                        <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Argon</div>
                        <div className="text-white font-mono text-xl">1.9%</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 4: Geography */}
              <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0A0A0A] backdrop-blur-md transition-all duration-500 hover:border-white/20 hover:shadow-2xl hover:shadow-black/50 w-full">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-50" />
                <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none" />

                <div className="flex flex-col lg:flex-row">
                  {/* Left: Image */}
                  <div className="w-full lg:w-[70%] bg-zinc-900/50 border-b lg:border-b-0 lg:border-r border-white/5 relative">
                    <Image
                      src="/images/Geography.png"
                      alt="Mars Geography — Olympus Mons and Valles Marineris topography"
                      width={0}
                      height={0}
                      sizes="100vw"
                      className="w-full h-auto object-contain"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/80 to-transparent z-10 pointer-events-none" />
                  </div>

                  {/* Content */}
                  <div className="w-full lg:w-[30%] p-8 lg:p-12 flex flex-col justify-center bg-[#0A0A0A]/80 backdrop-blur-xl relative z-20">
                    <div>
                      <h3 className="text-3xl font-medium text-white mb-6">Geography</h3>
                      <p className="text-lg text-zinc-400 leading-relaxed">
                        Home to the solar system's most extreme topography: Olympus Mons, a volcano three times the height of Everest, and Valles Marineris, a canyon system 4,000 km long.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-8 mt-12 pt-8 border-t border-white/5">
                      <div>
                        <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Olympus Mons</div>
                        <div className="text-white font-mono text-xl">21.9 km High</div>
                      </div>
                      <div>
                        <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Valles Marineris</div>
                        <div className="text-white font-mono text-xl">7 km Deep</div>
                      </div>
                      <div>
                        <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Hellas Basin</div>
                        <div className="text-white font-mono text-xl">-7.1 km Elev</div>
                      </div>
                      <div>
                        <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Crust Depth</div>
                        <div className="text-white font-mono text-xl">50 km Avg</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 5: Climate */}
              <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0A0A0A] backdrop-blur-md transition-all duration-500 hover:border-white/20 hover:shadow-2xl hover:shadow-black/50 w-full">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-50" />
                <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none" />

                <div className="flex flex-col lg:flex-row-reverse">
                  {/* Image (Right) */}
                  <div className="w-full lg:w-[70%] bg-zinc-900/50 border-b lg:border-b-0 lg:border-l border-white/5 relative">
                    <Image
                      src="/images/Climate.png"
                      alt="Mars Climate — extreme cold and planet-wide dust storms"
                      width={0}
                      height={0}
                      sizes="100vw"
                      className="w-full h-auto object-contain"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/80 to-transparent z-10 pointer-events-none" />
                  </div>

                  {/* Content */}
                  <div className="w-full lg:w-[30%] p-8 lg:p-12 flex flex-col justify-center bg-[#0A0A0A]/80 backdrop-blur-xl relative z-20">
                    <div>
                      <h3 className="text-3xl font-medium text-white mb-6">Climate</h3>
                      <p className="text-lg text-zinc-400 leading-relaxed">
                        Temperatures are extremely cold, averaging -63°C. Massive dust storms can envelope the entire planet for months, blocking sunlight and raising atmospheric temperatures.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-8 mt-12 pt-8 border-t border-white/5">
                      <div>
                        <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Avg Temp</div>
                        <div className="text-white font-mono text-xl">-63°C</div>
                      </div>
                      <div>
                        <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Min Temp</div>
                        <div className="text-white font-mono text-xl">-153°C</div>
                      </div>
                      <div>
                        <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Max Temp</div>
                        <div className="text-white font-mono text-xl">20°C</div>
                      </div>
                      <div>
                        <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Max Wind</div>
                        <div className="text-white font-mono text-xl">100 km/h</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 6: Moons */}
              <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0A0A0A] backdrop-blur-md transition-all duration-500 hover:border-white/20 hover:shadow-2xl hover:shadow-black/50 w-full">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-50" />
                <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none" />

                <div className="flex flex-col lg:flex-row">
                  {/* Left: Image */}
                  <div className="w-full lg:w-[70%] bg-zinc-900/50 border-b lg:border-b-0 lg:border-r border-white/5 relative">
                    <Image
                      src="/images/Moons.png"
                      alt="Mars Moons — Phobos and Deimos captured asteroid satellites"
                      width={0}
                      height={0}
                      sizes="100vw"
                      className="w-full h-auto object-contain"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/80 to-transparent z-10 pointer-events-none" />
                  </div>

                  {/* Content */}
                  <div className="w-full lg:w-[30%] p-8 lg:p-12 flex flex-col justify-center bg-[#0A0A0A]/80 backdrop-blur-xl relative z-20">
                    <div>
                      <h3 className="text-3xl font-medium text-white mb-6">Natural Satellites</h3>
                      <p className="text-lg text-zinc-400 leading-relaxed">
                        Mars possesses two small, irregularly shaped moons: Phobos and Deimos. They are likely captured asteroids and orbit strictly near the equatorial plane.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-8 mt-12 pt-8 border-t border-white/5">
                      <div>
                        <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Phobos Dia</div>
                        <div className="text-white font-mono text-xl">22.5 km</div>
                      </div>
                      <div>
                        <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Deimos Dia</div>
                        <div className="text-white font-mono text-xl">12.4 km</div>
                      </div>
                      <div>
                        <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Phobos Orbit</div>
                        <div className="text-white font-mono text-xl">7h 39m</div>
                      </div>
                      <div>
                        <div className="text-xs text-zinc-500 uppercase tracking-wider mb-2">Deimos Orbit</div>
                        <div className="text-white font-mono text-xl">30h 18m</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </section>

          <section className="relative mx-auto max-w-2xl px-6 pb-32 pt-10 text-center">
            <p className="text-lg font-light text-white/80 italic">
              "Red Haven is not just a simulation. It is a preparation for the inevitable reality of our interplanetary future. Understanding the red planet is the first step to surviving it."
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}
