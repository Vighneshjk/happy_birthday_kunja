"use client";

import { useState, useEffect } from "react";

interface IntroOverlayProps {
    onEnter: () => void;
}

export default function IntroOverlay({ onEnter }: IntroOverlayProps) {
    const [mounted, setMounted] = useState(false);
    const [isVisible, setIsVisible] = useState(true);
    const [isExiting, setIsExiting] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const handleEnter = () => {
        // Direct trigger: Captures the user's gesture to force sound play
        const audio = document.getElementById('birthday-audio') as HTMLAudioElement;
        if (audio) {
            audio.volume = 0.9;
            audio.play().catch((err) => console.log("Direct play blocked", err));
        }

        onEnter(); // Signal to the rest of the app
        setIsExiting(true);
        setTimeout(() => {
            setIsVisible(false);
        }, 1000);
    };

    if (!isVisible) return null;

    return (
        <div
            className={`fixed inset-0 z-[100] flex items-center justify-center transition-all duration-1000 ${isExiting ? "opacity-0 scale-110 pointer-events-none" : "opacity-100"
                }`}
            style={{
                background: "radial-gradient(circle at center, #2d0a2e 0%, #0d0510 100%)",
            }}
        >
            {/* Decorative floating elements - Only render on client to avoid hydration mismatch */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {mounted && [...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute animate-pulse"
                        style={{
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            fontSize: `${Math.random() * 20 + 10}px`,
                            opacity: 0.3,
                            animationDelay: `${Math.random() * 5}s`,
                        }}
                    >
                        {["💖", "✨", "🌸", "⭐"][Math.floor(Math.random() * 4)]}
                    </div>
                ))}
            </div>

            <div className="text-center z-10 px-6">
                <div className="mb-8 relative inline-block">
                    <div className="absolute inset-0 blur-2xl bg-rose-500/30 rounded-full animate-pulse"></div>
                    <span className="text-8xl relative">🎁</span>
                </div>

                <h1 className="section-title gradient-text mb-6" style={{ fontSize: "clamp(2rem, 8vw, 4rem)" }}>
                    A Special Gift <br /> For My Darling Kunja
                </h1>

                <p className="playfair-font italic text-rose-200/70 mb-12 text-lg">
                    Turn up your volume for the full experience... 🎵
                </p>

                <button
                    onClick={handleEnter}
                    className="btn-love px-12 py-5 rounded-full text-xl font-bold text-white shadow-[0_0_50px_rgba(255,107,157,0.4)] hover:scale-105 active:scale-95 transition-all"
                >
                    <span>Open My Surprise 💖</span>
                </button>
            </div>
        </div>
    );
}
