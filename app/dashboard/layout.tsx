"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Wind,
  Droplets,
  Utensils,
  Zap,
  ShieldAlert,
  BrainCircuit,
  Menu,
  X
} from "lucide-react";
import clsx from "clsx";
import { SimulationProvider, useSimulation } from "@/app/lib/simulation/store";
import { WelcomeTransition } from "@/app/dashboard/components/WelcomeTransition";

// --- Navigation Links Data ---

const NAV_LINKS = [
  { href: "/dashboard/habitat", label: "Living on Mars", icon: Home },
  { href: "/dashboard/life-support", label: "Survival Systems", icon: Wind },
  { href: "/dashboard/water", label: "Water on Mars", icon: Droplets },
  { href: "/dashboard/food", label: "Growing Food", icon: Utensils },
  { href: "/dashboard/energy", label: "Powering Colony", icon: Zap },
  { href: "/dashboard/safety", label: "Radiation & Risks", icon: ShieldAlert },
  { href: "/dashboard/human-factors", label: "Human Factors", icon: BrainCircuit },
];

function NavItem({ href, label, isActive }: { href: string; label: string; isActive: boolean }) {
  return (
    <Link
      href={href}
      className={clsx(
        "relative px-4 py-2 text-xs font-mono uppercase tracking-widest transition-colors duration-200",
        isActive ? "text-white" : "text-zinc-500 hover:text-white"
      )}
    >
      {label}
      {isActive && (
        <motion.div
          layoutId="navbar-underline"
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FF4000]"
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />
      )}
    </Link>
  );
}

function MobileNav({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed inset-0 z-40 bg-black pt-24 px-8 md:hidden"
        >
          <div className="flex flex-col gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className="text-lg font-mono uppercase tracking-widest text-zinc-400 hover:text-white hover:text-[#FF4000] border-b border-white/10 pb-2"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function TopNavbar() {
  const pathname = usePathname();
  const { day } = useSimulation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 h-16 bg-black/90 backdrop-blur-md border-b border-white/10 flex items-center justify-between px-6 md:px-12"
    >
      {/* Brand & Mission Clock */}
      <div className="flex items-center gap-8">
        <Link href="/dashboard" className="text-lg font-light tracking-tight text-white uppercase hover:text-[#FF4000] transition-colors">
          MARS OVERVIEW
        </Link>

        <div className="hidden lg:flex items-center gap-4 border-l border-white/10 pl-8">
          <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">Mission Clock</div>
          <div className="font-mono text-sm font-bold text-[#FF4000]">
            SOL {Math.floor(day)} <span className="text-zinc-700 mx-1">:</span> {Math.floor((day % 1) * 24).toString().padStart(2, '0')}:00
          </div>
        </div>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-1">
        {NAV_LINKS.map((link) => (
          <NavItem
            key={link.href}
            href={link.href}
            label={link.label}
            isActive={pathname === link.href}
          />
        ))}
      </div>

      {/* Controls & Mobile Toggle */}
      <div className="flex items-center gap-6">
        {/* Simulation Control Removed - Educational Mode */}
        <div className="flex items-center gap-4">
          {/* Placeholder for future controls if needed */}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white hover:text-[#FF4000]"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <MobileNav isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
    </motion.nav>
  );
}

// Separate component for content that uses searchParams
function WelcomeHandler() {
  const searchParams = useSearchParams();
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    // Check for ?welcome=true
    if (searchParams.get('welcome') === 'true') {
      setShowWelcome(true);

      // Remove query param without refresh to prevent replay
      const newUrl = window.location.pathname;
      window.history.replaceState({}, '', newUrl);
    }
  }, [searchParams]);

  return (
    <>
      {showWelcome && (
        <WelcomeTransition onComplete={() => setShowWelcome(false)} />
      )}
    </>
  )
}

function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-[#FF4000] selection:text-black">
      <Suspense fallback={null}>
        <WelcomeHandler />
      </Suspense>

      <TopNavbar />
      {/* Adjusted padding: pt-24 to account for fixed navbar height + spacing. Removed ml-64 (sidebar) */}
      <main className="pt-24 min-h-screen w-full">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mx-auto max-w-7xl px-6 md:px-12 pb-12"
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SimulationProvider>
      <DashboardShell>
        {children}
      </DashboardShell>
    </SimulationProvider>
  );
}
