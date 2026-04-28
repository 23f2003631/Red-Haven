"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface ResponsiveImageProps {
    src: string;
    alt: string;
    /** Additional classes for the outer wrapper */
    className?: string;
    /** Additional classes for the <Image> element itself */
    imageClassName?: string;
    /** Optional gradient overlay direction, e.g. "from-black/80 to-transparent" */
    overlayGradient?: string;
    /** Priority loading for above-the-fold images */
    priority?: boolean;
}

/**
 * Reusable image wrapper that enforces:
 * - Zero cropping (object-contain)
 * - Dynamic height based on intrinsic aspect ratio (h-auto)
 * - Full responsive width (w-full)
 * - No fixed height containers
 */
export function ResponsiveImage({
    src,
    alt,
    className,
    imageClassName,
    overlayGradient,
    priority = false,
}: ResponsiveImageProps) {
    return (
        <div
            className={cn(
                // Responsive container: adapts height to image content
                "relative w-full rounded-2xl border border-white/10 bg-zinc-900/50 overflow-hidden",
                className
            )}
        >
            <Image
                src={src}
                alt={alt}
                width={0}
                height={0}
                sizes="100vw"
                priority={priority}
                className={cn(
                    // Core display rules: full width, auto height, no cropping
                    "w-full h-auto object-contain",
                    imageClassName
                )}
            />
            {/* Optional decorative gradient overlay */}
            {overlayGradient && (
                <div
                    className={cn(
                        "absolute inset-0 bg-gradient-to-tr pointer-events-none",
                        overlayGradient
                    )}
                />
            )}
        </div>
    );
}
