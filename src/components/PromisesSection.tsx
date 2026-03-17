"use client";

import { useEffect, useRef, useState } from "react";

const PROMISES = [
    { icon: "🌅", text: "I promise to be your biggest fan in everything you do" },
    { icon: "🛡️", text: "I promise to protect your heart always, forever and a day" },
    { icon: "😂", text: "I promise to make you laugh even on your hardest days" },
    { icon: "👂", text: "I promise to always listen, truly and completely" },
    { icon: "🌊", text: "I promise to stand with you through every storm and tide" },
    { icon: "💃", text: "I promise to celebrate every tiny victory you achieve" },
    { icon: "🌙", text: "I promise to be your safe place to land every single night" },
    { icon: "🤝", text: "I promise to grow with you, choosing you again every single day" },
];

export default function PromisesSection() {
    const [checked, setChecked] = useState<boolean[]>(new Array(PROMISES.length).fill(false));
    const [visible, setVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setVisible(true); },
            { threshold: 0.1 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    const toggle = (i: number) => {
        setChecked((prev) => {
            const next = [...prev];
            next[i] = !next[i];
            return next;
        });
    };

    const allChecked = checked.every(Boolean);

    return (
        <section
            id="promises"
            ref={sectionRef}
            className="relative px-4 overflow-hidden w-full"
            style={{
                background: "linear-gradient(180deg, #0d0510 0%, #0f0318 50%, #0d0510 100%)",
            }}
        >
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <div
                    className="text-center mb-16"
                    style={{
                        opacity: visible ? 1 : 0,
                        transform: visible ? "translateY(0)" : "translateY(30px)",
                        transition: "all 0.8s ease",
                    }}
                >
                    <span className="text-5xl block mb-4">💍</span>
                    <h2 className="section-title gradient-text mb-4">My Promises To You</h2>
                    <p className="text-sm italic" style={{ color: "#c678dd", fontFamily: "'Playfair Display', serif" }}>
                        Check each one — these are sealed with all my love 💕
                    </p>
                </div>

                {/* Promise checklist */}
                <div className="space-y-4 mb-12">
                    {PROMISES.map((promise, i) => (
                        <div
                            key={i}
                            className="glass-card p-5 cursor-pointer transition-all duration-400"
                            onClick={() => toggle(i)}
                            style={{
                                opacity: visible ? 1 : 0,
                                transform: visible ? "translateX(0)" : "translateX(-30px)",
                                transition: `all 0.6s ease ${i * 0.1}s`,
                                background: checked[i]
                                    ? "linear-gradient(135deg, rgba(255,107,157,0.15), rgba(198,120,221,0.1))"
                                    : "rgba(255,255,255,0.04)",
                                borderColor: checked[i] ? "rgba(255,107,157,0.5)" : "rgba(255,107,157,0.15)",
                                boxShadow: checked[i] ? "0 0 20px rgba(255, 107, 157, 0.2)" : "none",
                            }}
                        >
                            <div className="flex items-center gap-4">
                                {/* Checkbox */}
                                <div
                                    className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300"
                                    style={{
                                        background: checked[i]
                                            ? "linear-gradient(135deg, #ff6b9d, #c678dd)"
                                            : "rgba(255,107,157,0.1)",
                                        border: `2px solid ${checked[i] ? "#ff6b9d" : "#ff6b9d50"}`,
                                        boxShadow: checked[i] ? "0 0 15px rgba(255, 107, 157, 0.5)" : "none",
                                    }}
                                >
                                    {checked[i] && (
                                        <span className="text-white text-sm font-bold">✓</span>
                                    )}
                                </div>

                                {/* Icon + text */}
                                <span className="text-2xl flex-shrink-0">{promise.icon}</span>
                                <p
                                    className="text-base"
                                    style={{
                                        color: checked[i] ? "#ffe0ee" : "#ffb3d188",
                                        fontFamily: "'Playfair Display', serif",
                                        fontStyle: "italic",
                                        textDecoration: checked[i] ? "none" : "none",
                                    }}
                                >
                                    {promise.text}
                                </p>

                                {checked[i] && (
                                    <span className="ml-auto text-xl flex-shrink-0">💖</span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* All checked celebration */}
                {allChecked && (
                    <div
                        className="text-center glass-card p-8 animate-bounce"
                        style={{
                            background: "linear-gradient(135deg, rgba(255,107,157,0.2), rgba(198,120,221,0.15))",
                            border: "1px solid rgba(255,215,0,0.4)",
                            boxShadow: "0 0 40px rgba(255,215,0,0.2)",
                        }}
                    >
                        <div className="text-5xl mb-3">🎉💖🎉</div>
                        <p className="script-font text-3xl" style={{ color: "#ffd700" }}>
                            Every promise made with love!
                        </p>
                        <p className="text-sm mt-2" style={{ color: "#ffb3d1" }}>
                            My heart is fully committed to you, always and forever 💕
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
}
