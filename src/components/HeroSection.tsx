"use client";

import { useEffect, useState, useRef } from "react";

const LOVE_MESSAGES = [
    "my sunshine ☀️",
    "my beautiful soul ✨",
    "my safe haven 🏠",
    "my forever person 💍",
    "the girl of my dreams 🌙",
    "my greatest blessing 💖",
    "my heartbeat 💓",
    "simply everything to me 🌹",
];

export default function HeroSection() {
    const [currentMessage, setCurrentMessage] = useState(0);
    const [displayText, setDisplayText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);
    const [heartCount, setHeartCount] = useState(0);
    const [clickHearts, setClickHearts] = useState<{ id: number; x: number; y: number }[]>([]);
    const charIndexRef = useRef(0);
    const timeoutRef = useRef<any>(null);

    // Typewriter effect
    useEffect(() => {
        const target = LOVE_MESSAGES[currentMessage];

        const type = () => {
            if (!isDeleting) {
                if (charIndexRef.current <= target.length) {
                    setDisplayText(target.slice(0, charIndexRef.current));
                    charIndexRef.current++;
                    timeoutRef.current = setTimeout(type, 100);
                } else {
                    timeoutRef.current = setTimeout(() => setIsDeleting(true), 2000);
                }
            } else {
                if (charIndexRef.current > 0) {
                    charIndexRef.current--;
                    setDisplayText(target.slice(0, charIndexRef.current));
                    timeoutRef.current = setTimeout(type, 60);
                } else {
                    setIsDeleting(false);
                    setCurrentMessage((prev) => (prev + 1) % LOVE_MESSAGES.length);
                }
            }
        };
        timeoutRef.current = setTimeout(type, 300);
        return () => clearTimeout(timeoutRef.current);
    }, [currentMessage, isDeleting]);

    const handleHeartClick = (e: React.MouseEvent) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const id = Date.now();
        setHeartCount((c) => c + 1);
        setClickHearts((prev) => [...prev, { id, x, y }]);
        setTimeout(() => setClickHearts((prev) => prev.filter((h) => h.id !== id)), 1500);
    };

    const scrollToNext = () => {
        document.getElementById("love-letter")?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section
            id="hero"
            className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4"
            style={{
                background:
                    "radial-gradient(ellipse at top, #2d0a2e 0%, #1a0a16 40%, #0d0510 100%)",
            }}
        >
            {/* Decorative orbs */}
            <div
                className="absolute top-20 left-10 w-64 h-64 rounded-full opacity-20 blur-3xl"
                style={{ background: "radial-gradient(circle, #ff6b9d, transparent)" }}
            />
            <div
                className="absolute bottom-20 right-10 w-80 h-80 rounded-full opacity-15 blur-3xl"
                style={{ background: "radial-gradient(circle, #c678dd, transparent)" }}
            />
            <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-10 blur-3xl"
                style={{ background: "radial-gradient(circle, #ffd700, transparent)" }}
            />

            {/* Balloons */}
            <div className="absolute top-0 left-8 flex gap-4 pointer-events-none">
                {["#ff6b9d", "#c678dd", "#ffd700", "#ff85a1"].map((color, i) => (
                    <div
                        key={i}
                        className="balloon"
                        style={{
                            width: 40 + i * 5 + "px",
                            height: 50 + i * 5 + "px",
                            background: `radial-gradient(circle at 35% 35%, ${color}cc, ${color})`,
                            borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
                            boxShadow: `0 0 20px ${color}66`,
                            animationDelay: `${i * 0.5}s`,
                            position: "relative",
                        }}
                    >
                        <div
                            style={{
                                position: "absolute",
                                bottom: "-30px",
                                left: "50%",
                                width: "1px",
                                height: "30px",
                                background: color + "99",
                                transform: "translateX(-50%)",
                            }}
                        />
                    </div>
                ))}
            </div>

            {/* Main Content */}
            <div className="relative z-10 text-center max-w-4xl mx-auto">
                {/* Birthday badge */}
                <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-8 glass-card">
                    <span className="text-xl">🎂</span>
                    <span className="text-sm font-medium" style={{ color: "#ffd700" }}>
                        Today is Your Special Day!
                    </span>
                    <span className="text-xl">✨</span>
                </div>

                {/* Name title */}
                <h1
                    className="section-title gradient-text mb-4"
                    style={{ fontSize: "clamp(3rem, 10vw, 7rem)", lineHeight: 1.1 }}
                >
                    Happy Birthday
                </h1>

                <div
                    className="playfair-font italic mb-6 md:mb-8"
                    style={{
                        fontSize: "clamp(1.5rem, 6vw, 4.5rem)",
                        color: "#ff6b9d",
                        textShadow: "0 0 30px rgba(255, 107, 157, 0.5)",
                        letterSpacing: "0.05em",
                    }}
                >
                    My Dearest Kunja
                </div>

                {/* Typewriter */}
                <div className="text-lg md:text-2xl mb-10 h-16 md:h-12 flex flex-wrap items-center justify-center gap-2 md:gap-3 leading-tight">
                    <span style={{ color: "#ffb3d1" }}>You are</span>
                    <span
                        className="typewriter-cursor script-font"
                        style={{
                            color: "#ffd700",
                            fontSize: "1.3em",
                            padding: "0 4px",
                        }}
                    >
                        {displayText || "\u00A0"}
                    </span>
                </div>

                {/* Love counter heart */}
                <div
                    className="relative inline-block cursor-pointer select-none mb-10 group"
                    onClick={handleHeartClick}
                    title="Click to send love!"
                    style={{ width: 140, height: 140 }}
                >
                    {/* Pulse rings */}
                    {[1, 2, 3].map((i) => (
                        <div
                            key={i}
                            className="absolute inset-0 rounded-full"
                            style={{
                                background: "rgba(255, 107, 157, 0.4)",
                                animation: `pulseRing 3s ease-out ${i * 1}s infinite`,
                            }}
                        />
                    ))}
                    
                    {/* Heartbeat pulses */}
                    <div 
                        className="absolute inset-0 rounded-full bg-rose-500/10 blur-xl animate-pulse"
                        style={{ animationDuration: "1.5s" }}
                    />

                    <div
                        className="absolute inset-0 flex flex-col items-center justify-center text-7xl z-10 drop-shadow-[0_0_20px_rgba(255,107,157,0.8)] transition-transform duration-300 group-hover:scale-110"
                        style={{ 
                            userSelect: "none",
                            animation: "shake 2s ease-in-out infinite"
                        }}
                    >
                        ❤️
                    </div>
                    <div
                        className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-xs md:text-sm font-medium tracking-wide whitespace-nowrap"
                        style={{ color: "#ffb3d1", textShadow: "0 0 10px rgba(255,107,157,0.5)" }}
                    >
                        {heartCount > 0
                            ? `${heartCount} pieces of my heart sent! 💕`
                            : "Tap the heart to send your love"}
                    </div>

                    {/* Click hearts */}
                    {clickHearts.map((h) => (
                        <div
                            key={h.id}
                            className="absolute text-3xl pointer-events-none"
                            style={{
                                left: h.x,
                                top: h.y,
                                animation: "musicFloat 2s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards",
                                zIndex: 20,
                                textShadow: "0 0 15px white"
                            }}
                        >
                            💖
                        </div>
                    ))}
                </div>

                {/* Date badge */}
                <div className="mt-14 mb-8">
                    <div
                        className="inline-block px-6 py-3 rounded-2xl glass-card text-sm"
                        style={{ color: "#c678dd" }}
                    >
                        🗓️ March 17, 2026 — A day the world became brighter because of you
                    </div>
                </div>

                {/* Scroll cta */}
                <button
                    onClick={scrollToNext}
                    className="btn-love px-8 py-4 rounded-full font-semibold text-white shadow-2xl"
                    style={{
                        boxShadow: "0 0 30px rgba(255, 107, 157, 0.5)",
                    }}
                    id="hero-cta"
                >
                    <span>Open Your Love Letter 💌</span>
                </button>
            </div>

            {/* Bottom scroll indicator */}
            <div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60"
                style={{ color: "#ffb3d1" }}
            >
                <span className="text-xs script-font">scroll down</span>
                <div
                    className="w-5 h-8 rounded-full border flex items-start justify-center"
                    style={{ borderColor: "#ff6b9d50", padding: "4px" }}
                >
                    <div
                        className="w-1.5 h-2 rounded-full"
                        style={{
                            background: "#ff6b9d",
                            animation: "balloonFloat 1.5s ease-in-out infinite",
                        }}
                    />
                </div>
            </div>
        </section>
    );
}
