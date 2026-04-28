"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface WelcomeTransitionProps {
    onComplete: () => void;
}

export function WelcomeTransition({ onComplete }: WelcomeTransitionProps) {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        // Total duration logic:
        // Enter: 0.8s
        // Hold: 1.2s
        // Exit: 0.8s
        // Total ~ 2.8s

        const timer = setTimeout(() => {
            setIsVisible(false); // Start exit animation
        }, 2000); // Wait for enter + hold

        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence
            onExitComplete={onComplete} // Trigger clean-up after fully faded out
        >
            {isVisible && (
                <motion.div
                    key="welcome-screen"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="fixed inset-0 z-[60] flex items-center justify-center bg-black"
                >
                    <motion.div
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 1.05, opacity: 0 }}
                        transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                        className="text-center"
                    >
                        <h1 className="text-4xl md:text-6xl font-light text-white tracking-[0.2em] uppercase">
                            Welcome to <span className="text-[#FF4000]">Mars</span>
                        </h1>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
