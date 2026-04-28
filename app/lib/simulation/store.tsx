"use client";

import React, { createContext, useContext, useEffect, useState, useMemo } from "react";

// --- Types ---

export interface SimulationState {
  day: number;
}

interface SimulationContextType extends SimulationState { }

// --- Initial State ---

const INITIAL_STATE: SimulationState = {
  day: 412,
};

// --- Context ---

const SimulationContext = createContext<SimulationContextType | undefined>(undefined);

export function SimulationProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<SimulationState>(INITIAL_STATE);

  // --- Clock Logic ---
  useEffect(() => {
    // Slower tick for educational pacing
    const interval = setInterval(() => {
      setState((prev) => ({ ...prev, day: prev.day + 0.001 }));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const value = useMemo(() => ({
    ...state,
  }), [state]);

  return (
    <SimulationContext.Provider value={value}>
      {children}
    </SimulationContext.Provider>
  );
}

export function useSimulation() {
  const context = useContext(SimulationContext);
  if (context === undefined) {
    throw new Error("useSimulation must be used within a SimulationProvider");
  }
  return context;
}

