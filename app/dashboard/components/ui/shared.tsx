"use client";

import React from "react";
import clsx from "clsx";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { LucideIcon } from "lucide-react";

// --- Metric Card ---

interface MetricCardProps {
    label: string;
    value: string | number;
    unit?: string;
    status?: "optimal" | "warning" | "critical" | "neutral";
    trend?: "up" | "down" | "stable";
    icon?: LucideIcon;
    subtext?: string;
}

export function MetricCard({ label, value, unit, status = "neutral", trend, icon: Icon, subtext }: MetricCardProps) {
    // STRICT THEME: 
    // Optimal: Neutral White/Grey (Minimal)
    // Warning/Critical: High Contrast Accent (#FF4000)

    const statusColors = {
        optimal: "text-white border-white/10 bg-white/5",
        warning: "text-[#FF4000] border-[#FF4000]/30 bg-[#FF4000]/10",
        critical: "text-[#FF4000] border-[#FF4000]/50 bg-[#FF4000]/20 animate-pulse", // Critical pushes accent harder
        neutral: "text-zinc-400 border-zinc-800 bg-zinc-900/50"
    };

    const iconColor = (status === "warning" || status === "critical") ? "text-[#FF4000]" : "text-white/40";

    return (
        <div className={clsx("relative overflow-hidden rounded-xl border p-5 transition-all duration-300", statusColors[status])}>
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-xs font-mono uppercase tracking-[0.2em] opacity-70 mb-2">{label}</p>
                    <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-bold tracking-tight">{value}</span>
                        {unit && <span className="text-sm opacity-60 font-mono">{unit}</span>}
                    </div>
                </div>
                {Icon && <Icon className={clsx("h-5 w-5", iconColor)} />}
            </div>

            {subtext && (
                <div className="mt-4 flex items-center gap-2">
                    <div className={clsx("h-1.5 w-1.5 rounded-full", {
                        "bg-white": status === "optimal",
                        "bg-[#FF4000]": status === "warning" || status === "critical",
                        "bg-zinc-600": status === "neutral"
                    })} />
                    <p className="text-xs opacity-60 font-mono leading-none uppercase">{subtext}</p>
                </div>
            )}
        </div>
    );
}

// --- System Chart ---

interface SystemChartProps {
    data: any[];
    dataKey: string;
    color?: string; // We might ignore this in favor of theme, or pass Accent
    height?: number;
    referenceLine?: number;
}

export function SystemChart({ data, dataKey, color, height = 200 }: SystemChartProps) {
    // Force Accent color for all charts to maintain theme consistency
    const themeColor = "#FF4000";

    return (
        <div style={{ width: "100%", height }}>
            <ResponsiveContainer>
                <AreaChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                    <XAxis dataKey="time" hide />
                    <YAxis hide domain={['auto', 'auto']} />
                    <Tooltip
                        contentStyle={{ backgroundColor: "#000000", borderColor: "#333", borderRadius: "0px" }}
                        itemStyle={{ color: "#fff", fontSize: "12px", fontFamily: "monospace" }}
                        labelStyle={{ display: "none" }}
                    />
                    <Area
                        type="monotone"
                        dataKey={dataKey}
                        stroke={themeColor}
                        fill={themeColor}
                        fillOpacity={0.1}
                        strokeWidth={2}
                        isAnimationActive={true}
                        animationDuration={2000}
                        animationEasing="ease-in-out"
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}

// --- Status Badge ---

export function StatusBadge({ status }: { status: "optimal" | "warning" | "critical" | "offline" }) {
    const styles = {
        optimal: "bg-white/10 text-white border-white/20",
        warning: "bg-[#FF4000]/10 text-[#FF4000] border-[#FF4000]/30",
        critical: "bg-[#FF4000]/20 text-[#FF4000] border-[#FF4000]/50 animate-pulse",
        offline: "bg-zinc-900 text-zinc-600 border-zinc-800"
    };

    return (
        <span className={clsx("inline-flex items-center border px-2 py-0.5 text-[10px] font-mono tracking-widest uppercase transition-colors", styles[status])}>
            {status}
        </span>
    );
}
