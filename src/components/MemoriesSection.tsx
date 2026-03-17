"use client";

import { useEffect, useRef, useState } from "react";
import { getAssetPath } from "@/lib/utils";

const MEMORIES_SLIDES = [
    {
        icon: "🌅",
        month: "Day One",
        title: "The Day Everything Changed",
        story: "I still remember the moment I first saw you. Time felt like it slowed down, and somehow I knew — this person is going to mean everything to me. I just didn't know how incredibly right I was.",
        feeling: "Butterflies & Magic ✨",
        color: "#ff6b9d",
        photo: "/images/memory1.png",
    },
    {
        icon: "😂",
        month: "Every Day Since",
        title: "Laughing Until It Hurts",
        story: "Some of my most treasured memories are the silly ones — the inside jokes no one else would understand, the laughing until we couldn't breathe, the random adventures that turned into the best stories.",
        feeling: "Pure Joy 💛",
        color: "#ffd700",
        photo: "/images/memory3.png",
    },
    {
        icon: "🌧️",
        month: "The Hard Times",
        title: "When You Held My Hand",
        story: "There were moments that were difficult, and in every single one, you were there. Your strength gave me strength. Your belief in us made us unbreakable. Thank you for never letting go.",
        feeling: "Gratitude & Love 💜",
        color: "#c678dd",
        photo: "/images/memory5.png",
    },
    {
        icon: "🌟",
        month: "Our Best Days",
        title: "The Beautiful Moments",
        story: "The sunsets we watched together, the quiet evenings that felt like entire worlds, the small gestures that meant more than the grandest declaration. These are the moments I treasure most.",
        feeling: "Warmth & Happiness 🌸",
        color: "#ff85a1",
        photo: "/images/memory2.png",
    },
    {
        icon: "💫",
        month: "Right Now & Always",
        title: "Today & Every Day After",
        story: "On your birthday, I want to celebrate not just where we've been but where we're going — a future full of adventures, laughter, love, and all the extraordinary moments we haven't even had yet.",
        feeling: "Excitement & Forever 💖",
        color: "#ff6b9d",
        photo: "/images/memory4.png",
    },
];

export default function MemoriesSection() {
    const [current, setCurrent] = useState(0);
    const [visible, setVisible] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setVisible(true); },
            { threshold: 0.15 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    const goTo = (index: number) => {
        if (isAnimating || index === current) return;
        setIsAnimating(true);
        setTimeout(() => {
            setCurrent(index);
            setIsAnimating(false);
        }, 300);
    };

    const slide = MEMORIES_SLIDES[current];

    return (
        <section
            id="memories"
            ref={sectionRef}
            className="relative px-4 overflow-hidden w-full"
            style={{
                background: "linear-gradient(180deg, #0d0510 0%, #140818 50%, #0d0510 100%)",
            }}
        >
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div
                    className="text-center mb-16"
                    style={{
                        opacity: visible ? 1 : 0,
                        transform: visible ? "translateY(0)" : "translateY(30px)",
                        transition: "all 0.8s ease",
                    }}
                >
                    <span className="text-5xl block mb-4">📖</span>
                    <h2 className="section-title gradient-text mb-4">Our Story</h2>
                    <p className="italic" style={{ color: "#c678dd", fontFamily: "'Playfair Display', serif" }}>
                        The chapters of us — my favourite book
                    </p>
                </div>

                {/* Memory Card */}
                <div
                    className="glass-card p-8 md:p-12 relative overflow-hidden mb-8"
                    style={{
                        opacity: visible ? (isAnimating ? 0 : 1) : 0,
                        transform: isAnimating ? "scale(0.97)" : "scale(1)",
                        transition: "all 0.3s ease",
                        border: `1px solid ${slide.color}40`,
                        boxShadow: `0 0 60px ${slide.color}20`,
                    }}
                >
                    {/* Background glow */}
                    <div
                        className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10 blur-3xl pointer-events-none"
                        style={{ background: slide.color }}
                    />

                    <div className="relative z-10">
                        {/* Photo */}
                        <div
                            className="w-full mb-6 md:mb-8 rounded-2xl overflow-hidden"
                            style={{ height: "clamp(200px, 40vh, 320px)", border: `1px solid ${slide.color}40` }}
                        >
                            <img
                                src={getAssetPath(slide.photo)}
                                alt={slide.title}
                                className="w-full h-full object-cover"
                                style={{ filter: "brightness(0.9) saturate(1.2)" }}
                            />
                        </div>

                        <div className="flex flex-col items-center justify-center gap-4 mb-6 text-center">
                            <span className="text-5xl">{slide.icon}</span>
                            <div className="flex flex-col items-center">
                                <p className="text-xs uppercase tracking-widest mb-1" style={{ color: slide.color }}>
                                    {slide.month}
                                </p>
                                <h3
                                    className="text-2xl md:text-3xl script-font"
                                    style={{ color: "#ffe0ee" }}
                                >
                                    {slide.title}
                                </h3>
                            </div>
                        </div>

                        <p
                            className="text-base md:text-xl leading-[2.5] mb-8 text-center"
                            style={{ color: "#ffb3d1cc", fontFamily: "'Playfair Display', serif", fontStyle: "italic" }}
                        >
                            "{slide.story}"
                        </p>

                        <div
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm"
                            style={{ background: `${slide.color}20`, color: slide.color, border: `1px solid ${slide.color}40` }}
                        >
                            <span>Feeling:</span>
                            <span className="font-medium">{slide.feeling}</span>
                        </div>
                    </div>
                </div>

                {/* Navigation dots */}
                <div className="flex justify-center gap-3 mb-6">
                    {MEMORIES_SLIDES.map((s, i) => (
                        <button
                            key={i}
                            onClick={() => goTo(i)}
                            className="transition-all duration-300"
                            style={{
                                width: current === i ? 32 : 12,
                                height: 12,
                                borderRadius: 6,
                                background:
                                    current === i
                                        ? "linear-gradient(90deg, #ff6b9d, #c678dd)"
                                        : "rgba(255,107,157,0.3)",
                            }}
                            title={s.title}
                        />
                    ))}
                </div>

                {/* Arrow navigation */}
                <div className="flex justify-center gap-4">
                    <button
                        onClick={() => goTo((current - 1 + MEMORIES_SLIDES.length) % MEMORIES_SLIDES.length)}
                        className="px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105"
                        style={{
                            background: "rgba(255,107,157,0.15)",
                            border: "1px solid rgba(255,107,157,0.3)",
                            color: "#ff6b9d",
                        }}
                    >
                        ← Previous
                    </button>
                    <button
                        onClick={() => goTo((current + 1) % MEMORIES_SLIDES.length)}
                        className="btn-love px-6 py-3 rounded-full text-sm font-medium"
                    >
                        <span>Next Chapter →</span>
                    </button>
                </div>
            </div>
        </section>
    );
}
