"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

const FRAME_COUNT = 192;
const FPS = 30; // Cinema standard / fluid enough
const FRAME_PATH = "/sequence"; // Directory in public

export default function TransitionPage() {
    const router = useRouter();
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // State
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loadedCount, setLoadedCount] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);

    // Preload Images
    useEffect(() => {
        let isMounted = true;
        const loadedImages: HTMLImageElement[] = [];
        let count = 0;

        const preload = async () => {
            const promises = [];

            for (let i = 0; i < FRAME_COUNT; i++) {
                const p = new Promise<void>((resolve, reject) => {
                    const img = new Image();
                    // Pad index to 3 digits: 000, 001...
                    const fileName = i.toString().padStart(3, "0");
                    img.src = `${FRAME_PATH}/${fileName}.webp`;

                    img.onload = () => {
                        if (isMounted) {
                            loadedImages[i] = img; // Store in correct index
                            count++;
                            setLoadedCount(count);
                            resolve();
                        }
                    };
                    img.onerror = () => {
                        console.error(`Failed to load frame ${i}`);
                        resolve(); // Verify: resolve anyway to avoid hanging? Or reject?
                        // If we skip a frame, it's better than hanging.
                    };
                });
                promises.push(p);
            }

            await Promise.all(promises);

            if (isMounted) {
                setImages(loadedImages);
                setIsPlaying(true);
            }
        };

        preload();

        return () => {
            isMounted = false;
        };
    }, []);

    // Animation Loop
    useEffect(() => {
        if (!isPlaying || images.length === 0) return;

        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let startTime = performance.now();
        let frameId = 0;

        const draw = (now: number) => {
            const elapsed = now - startTime;
            // Calculate current frame based on FPS
            const frameIndex = Math.floor((elapsed / 1000) * FPS);

            if (frameIndex >= FRAME_COUNT) {
                // Animation finished
                setTimeout(() => {
                    router.push("/dashboard");
                }, 300); // Short pause before redirect
                return;
            }

            // Draw Frame
            const img = images[frameIndex];
            // Skip if frame managed to fail loading or something, but images[] should be full.
            if (img) {
                // Object Fit Cover Logic
                const canvasRatio = canvas.width / canvas.height;
                const imgRatio = img.width / img.height;

                let drawWidth, drawHeight, offsetX, offsetY;

                if (canvasRatio > imgRatio) {
                    drawWidth = canvas.width;
                    drawHeight = canvas.width / imgRatio;
                    offsetX = 0;
                    offsetY = (canvas.height - drawHeight) / 2;
                } else {
                    drawWidth = canvas.height * imgRatio;
                    drawHeight = canvas.height;
                    offsetX = (canvas.width - drawWidth) / 2;
                    offsetY = 0;
                }

                // Clear not strictly necessary if covering, but safest
                ctx.beginPath(); // Reset path context
                ctx.fillStyle = "#000000";
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
            }

            frameId = requestAnimationFrame(draw);
        };

        frameId = requestAnimationFrame(draw);

        return () => {
            cancelAnimationFrame(frameId);
        };
    }, [isPlaying, images, router]);

    // Resize Handler
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
                // Redraw current frame concept is tricky without play state, 
                // but the loop handles it on next frame.
                // We just ensure size is correct.
            }
        };

        window.addEventListener('resize', handleResize);
        handleResize(); // Init

        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div className="fixed inset-0 bg-black overflow-hidden flex items-center justify-center">
            {/* Canvas */}
            <canvas ref={canvasRef} className="block w-full h-full" />
        </div>
    );
}
