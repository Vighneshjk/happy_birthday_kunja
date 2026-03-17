"use client";

import { useEffect, useRef, useState } from "react";

const REASONS = [
    { icon: "😊", title: "Your Smile", desc: "That smile that crinkles your eyes and makes the whole world stop and stare." },
    { icon: "💪", title: "Your Strength", desc: "The way you face every challenge with courage and grace that inspires everyone around you." },
    { icon: "🧠", title: "Your Mind", desc: "How brilliantly you think and how passionately you express every idea and dream." },
    { icon: "💕", title: "Your Heart", desc: "The enormous capacity you have to love, forgive, and care for others without reservation." },
    { icon: "😂", title: "Your Laughter", desc: "The most beautiful sound in the universe — your infectious, joyful laugh that lights me up." },
    { icon: "🌟", title: "Your Ambition", desc: "The fire in your eyes when you pursue your dreams and never stop reaching for the stars." },
    { icon: "🤗", title: "Your Warmth", desc: "How you make everyone feel seen, valued, and loved the moment you walk into a room." },
    { icon: "🎨", title: "Your Creativity", desc: "The beautiful, unique way you see the world and bring your vision to life in everything you do." },
    { icon: "🌹", title: "Simply You", desc: "Every little thing about you — your quirks, your habits, your everything — I love it all." },
];

export default function ReasonsSection() {
    const [visible, setVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);
    const [hovered, setHovered] = useState<number | null>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setVisible(true); },
            { threshold: 0.1 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section
            id="reasons"
            ref={sectionRef}
            className="relative px-4 overflow-hidden w-full"
            style={{
                background: "linear-gradient(180deg, #0d0510 0%, #12041a 50%, #0d0510 100%)",
            }}
        >
            {/* Section deco line */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 h-16 w-px" style={{ background: "linear-gradient(180deg, transparent, #ff6b9d)" }} />

            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div
                    className="text-center mb-16"
                    style={{
                        opacity: visible ? 1 : 0,
                        transform: visible ? "translateY(0)" : "translateY(30px)",
                        transition: "all 0.8s ease",
                    }}
                >
                    <span className="text-5xl block mb-4">💝</span>
                    <h2 className="section-title gradient-text mb-4">
                        Why I Love You
                    </h2>
                    <p className="italic" style={{ color: "#c678dd", fontFamily: "'Playfair Display', serif" }}>
                        …just a few of the infinite reasons
                    </p>
                </div>

                {/* Reasons grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {REASONS.map((reason, i) => (
                        <div
                            key={i}
                            className="wish-card glass-card p-8 cursor-pointer"
                            onMouseEnter={() => setHovered(i)}
                            onMouseLeave={() => setHovered(null)}
                            style={{
                                opacity: visible ? 1 : 0,
                                transform: visible ? "translateY(0)" : "translateY(40px)",
                                transition: `all 0.6s ease ${i * 0.1}s`,
                                background:
                                    hovered === i
                                        ? "linear-gradient(135deg, rgba(255,107,157,0.15), rgba(198,120,221,0.1))"
                                        : "rgba(255,255,255,0.04)",
                                borderColor: hovered === i ? "rgba(255,107,157,0.4)" : "rgba(255,107,157,0.15)",
                            }}
                        >
                            <div
                                className="text-4xl mb-3 transition-transform duration-300"
                                style={{ transform: hovered === i ? "scale(1.3) rotate(-5deg)" : "scale(1)" }}
                            >
                                {reason.icon}
                            </div>
                            <h3
                                className="text-xl font-bold mb-2 script-font"
                                style={{ color: "#ff6b9d" }}
                            >
                                {reason.title}
                            </h3>
                            <p className="text-sm md:text-base leading-relaxed md:leading-[2.8] text-center" style={{ color: "#ffb3d199" }}>
                                {reason.desc}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Love meter */}
                <div
                    className="mt-16 text-center glass-card p-8 max-w-xl mx-auto"
                    style={{
                        opacity: visible ? 1 : 0,
                        transition: "opacity 1s ease 1.2s",
                    }}
                >
                    <p className="script-font text-2xl mb-4" style={{ color: "#ffd700" }}>
                        My Love For You
                    </p>
                    <div className="relative h-6 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.1)" }}>
                        <div
                            className="love-fill h-full rounded-full"
                            style={{
                                width: visible ? "100%" : "0%",
                                transition: "width 2s ease 1s",
                            }}
                        />
                    </div>
                    <div className="flex justify-between mt-2 text-xs" style={{ color: "#c678dd" }}>
                        <span>0%</span>
                        <span className="text-base">∞ Infinite ♾️</span>
                    </div>
                    <p className="mt-3 text-sm" style={{ color: "#ffb3d1" }}>
                        The meter broke because my love overflows 💕
                    </p>
                </div>
            </div>
        </section>
    );
}
