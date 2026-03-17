"use client";

import { useEffect, useRef, useState } from "react";

const LETTER_PARAGRAPHS = [
    {
        icon: "🌹",
        text: "My dearest Kunja, on this beautiful day, I want you to know that you are the most extraordinary person I have ever had the privilege of knowing. Your smile lights up every room you walk into, and your laughter is the sweetest melody my ears have ever heard.",
    },
    {
        icon: "💫",
        text: "Every single day with you feels like a gift I never thought I deserved. You make ordinary moments magical, and you turn the mundane into something worth remembering forever. With you, every sunrise is brighter, every sunset more beautiful.",
    },
    {
        icon: "💕",
        text: "I love the way your eyes sparkle when you talk about things you're passionate about. I love how your heart is so big and full of warmth for everyone around you. You are kind in ways that words can barely capture, and generous in ways that inspire me every single day.",
    },
    {
        icon: "✨",
        text: "On your birthday, I want to celebrate not just your birth, but everything that you are — your strength, your grace, your brilliance, and the unending beauty of your soul. The world is truly a better place because you are in it, my love.",
    },
    {
        icon: "🌸",
        text: "May this year bring you everything you've ever dreamed of and more. May every wish you make come true, every door you open lead to joy, and every step you take bring you closer to all your beautiful dreams. You deserve every good thing life has to offer.",
    },
];

export default function LoveLetter() {
    const [visibleParagraphs, setVisibleParagraphs] = useState<boolean[]>(
        new Array(LETTER_PARAGRAPHS.length).fill(false)
    );
    const sectionRef = useRef<HTMLElement>(null);
    const [sealOpen, setSealOpen] = useState(false);
    const [letterVisible, setLetterVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setSealOpen(true);
                    setTimeout(() => setLetterVisible(true), 600);
                    LETTER_PARAGRAPHS.forEach((_, i) => {
                        setTimeout(() => {
                            setVisibleParagraphs((prev) => {
                                const updated = [...prev];
                                updated[i] = true;
                                return updated;
                            });
                        }, 800 + i * 400);
                    });
                    observer.disconnect();
                }
            },
            { threshold: 0.2 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section
            id="love-letter"
            ref={sectionRef}
            className="relative px-4 overflow-hidden w-full"
            style={{
                background:
                    "linear-gradient(180deg, #0d0510 0%, #1a0824 50%, #0d0510 100%)",
            }}
        >
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #ff6b9d50, transparent)" }} />
            <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "linear-gradient(90deg, transparent, #c678dd50, transparent)" }} />

            <div className="max-w-3xl mx-auto">
                {/* Section header */}
                <div className="text-center mb-16">
                    <div
                        className="inline-block text-6xl mb-6 cursor-pointer transition-all duration-500"
                        style={{
                            animation: sealOpen ? "none" : "balloonFloat 2s ease-in-out infinite",
                            transform: sealOpen ? "scale(1.2) rotate(10deg)" : undefined,
                        }}
                        onClick={() => setSealOpen(!sealOpen)}
                    >
                        💌
                    </div>
                    <h2 className="section-title gradient-text mb-4">A Letter From My Heart</h2>
                    <p className="text-sm" style={{ color: "#c678dd99" }}>
                        — Written with all the love in the world —
                    </p>
                </div>

                {/* Letter envelope/card */}
                <div
                    className="glass-card p-10 md:p-16 relative"
                    style={{
                        background: "linear-gradient(135deg, rgba(255,107,157,0.08), rgba(198,120,221,0.05))",
                        border: "1px solid rgba(255,107,157,0.25)",
                        boxShadow: "0 0 60px rgba(255,107,157,0.1), inset 0 0 60px rgba(198,120,221,0.05)",
                        opacity: letterVisible ? 1 : 0,
                        transform: letterVisible ? "translateY(0)" : "translateY(30px)",
                        transition: "all 0.8s ease",
                    }}
                >
                    {/* Decorative corner roses */}
                    <div className="absolute top-4 left-4 text-2xl opacity-40">🌹</div>
                    <div className="absolute top-4 right-4 text-2xl opacity-40">🌹</div>
                    <div className="absolute bottom-4 left-4 text-2xl opacity-40">✨</div>
                    <div className="absolute bottom-4 right-4 text-2xl opacity-40">✨</div>

                    {/* Greeting */}
                    <p
                        className="script-font text-2xl md:text-3xl mb-8 text-center"
                        style={{ color: "#ff6b9d" }}
                    >
                        To My Dearest Kunja,
                    </p>

                    {/* Letter paragraphs */}
                    <div className="space-y-12">
                        {LETTER_PARAGRAPHS.map((para, i) => (
                            <div
                                key={i}
                                className="flex flex-col items-center gap-2 md:gap-4"
                                style={{
                                    opacity: visibleParagraphs[i] ? 1 : 0,
                                    transform: visibleParagraphs[i]
                                        ? "translateY(0)"
                                        : "translateY(20px)",
                                    transition: "all 0.6s ease",
                                }}
                            >
                                <span className="text-2xl md:text-3xl mb-1">{para.icon}</span>
                                <p
                                    className="leading-relaxed md:leading-[3.0] text-sm md:text-xl text-center w-full"
                                    style={{ color: "#ffe0ee", fontFamily: "'Playfair Display', serif" }}
                                >
                                    {para.text}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Signature */}
                    <div
                        className="mt-10 text-right"
                        style={{
                            opacity: visibleParagraphs[LETTER_PARAGRAPHS.length - 1] ? 1 : 0,
                            transition: "opacity 0.8s ease 0.5s",
                        }}
                    >
                        <div
                            className="script-font text-3xl mb-1"
                            style={{ color: "#ffd700" }}
                        >
                            With all my love & more,
                        </div>
                        <div className="text-sm" style={{ color: "#c678dd" }}>
                            Forever yours 💕
                        </div>

                        {/* Wax seal */}
                        <div className="inline-flex items-center justify-center mt-4">
                            <div
                                className="w-14 h-14 rounded-full flex items-center justify-center text-2xl"
                                style={{
                                    background: "radial-gradient(circle, #ff6b9d, #e91e8c)",
                                    boxShadow: "0 0 20px rgba(255, 107, 157, 0.6)",
                                }}
                            >
                                💖
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
