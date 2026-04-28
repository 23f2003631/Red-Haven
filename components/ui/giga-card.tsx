"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface GigaCardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    className?: string;
}

export function GigaCard({ children, className, ...props }: GigaCardProps) {
    return (
        <div
            className={cn(
                "group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0A0A0A] backdrop-blur-md transition-all duration-500 hover:border-white/20 hover:shadow-2xl hover:shadow-black/50",
                className
            )}
            {...props}
        >
            {/* Subtle top gradient highlight */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-50" />

            {/* Inner glow effect on hover */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none" />

            <div className="relative z-10 h-full">{children}</div>
        </div>
    );
}
