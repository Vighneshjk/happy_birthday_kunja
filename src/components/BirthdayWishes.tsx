"use client";

import { useEffect, useRef, useState } from "react";

const WISHES = [
    {
        emoji: "🌟",
        title: "Infinite Joy",
        text: "May every single day of this new year bring you a joy so pure and so deep that it fills every corner of your heart.",
        color: "#ffd700",
    },
    {
        emoji: "🌸",
        title: "Blooming Dreams",
        text: "May all your beautiful dreams bloom like spring flowers — vibrant, fragrant, and beyond what you dared to imagine.",
        color: "#ff85a1",
    },
    {
        emoji: "💫",
        title: "Shining Future",
        text: "May your future be as bright as your smile and as vast as the night sky filled with the most magnificent stars.",
        color: "#c678dd",
    },
    {
        emoji: "💪",
        title: "Boundless Strength",
        text: "May you always find the strength you need when life gets hard, knowing you are never alone in any battle, I am always here for you.",
        color: "#ff6b9d",
    },
    {
        emoji: "🎯",
        title: "Perfect Success",
        text: "May every goal you set be achieved, every dream pursued, and every ambition realized — you deserve every victory.",
        color: "#ffd700",
    },
    {
        emoji: "💖",
        title: "Endless Love",
        text: "May you always be surrounded by people who love you deeply and celebrate you the way you so deserve to be celebrated.",
        color: "#ff6b9d",
    },
];

export default function BirthdayWishes() {
    const [visible, setVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);
    const [activeWish, setActiveWish] = useState<number | null>(null);
    const [candles, setCandles] = useState(Array(8).fill(true));

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setVisible(true); },
            { threshold: 0.1 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    const blowCandle = (index: number) => {
        setCandles((prev) => {
            const next = [...prev];
            next[index] = false;
            return next;
        });
    };

    const allOut = candles.every((c) => !c);

    return (
        <section
            id="wishes"
            ref={sectionRef}
            className="relative px-4 overflow-hidden w-full"
            style={{
                background: "linear-gradient(180deg, #0d0510 0%, #180620 50%, #0d0510 100%)",
            }}
        >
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
                    <span className="text-5xl block mb-4">🎂</span>
                    <h2 className="section-title gradient-text mb-4">Birthday Wishes</h2>
                    <p className="italic" style={{ color: "#c678dd", fontFamily: "'Playfair Display', serif" }}>
                        From the deepest place in my heart, for the most special person in my world
                    </p>
                </div>

                {/* Interactive Birthday Cake */}
                <div
                    className="text-center mb-24 glass-card p-6 md:p-12 max-w-2xl mx-auto flex flex-col items-center"
                    style={{
                        opacity: visible ? 1 : 0,
                        transition: "opacity 0.8s ease 0.3s",
                        width: "calc(100% - 2rem)"
                    }}
                >
                    <p className="script-font text-2xl mb-8 text-center" style={{ color: "#ffd700" }}>
                        🕯️ Click the candles to blow them out!
                    </p>

                    {/* Cake & Candles Container - Forced Centering */}
                    <div className="flex flex-col items-center justify-center w-full max-w-full overflow-hidden">
                        {/* Candles row */}
                        <div className="flex justify-center items-end gap-1.5 md:gap-3 mb-6 flex-nowrap min-h-[80px] w-full">
                            {candles.map((lit, i) => (
                                <button
                                    key={i}
                                    onClick={() => blowCandle(i)}
                                    className="relative flex flex-col items-center transition-all duration-300 hover:scale-110"
                                    style={{ width: "20px" }}
                                    title={lit ? "Blow out this candle!" : "Out!"}
                                >
                                    {/* Flame */}
                                    <div
                                        style={{
                                            width: 10,
                                            height: 18,
                                            background: lit ? "radial-gradient(circle at 50% 100%, #fff, #ffd700, #ff6b9d, transparent)" : "transparent",
                                            borderRadius: "50% 50% 20% 20%",
                                            boxShadow: lit ? "0 0 15px #ffd700, 0 0 25px #ff6b9d88" : "none",
                                            animation: lit ? "flicker 0.4s ease-in-out infinite" : "none",
                                            transition: "all 0.3s ease",
                                            marginBottom: "2px"
                                        }}
                                    />
                                    {/* Wick */}
                                    <div style={{ width: 2, height: 6, background: "#333" }} />
                                    {/* Candle body */}
                                    <div
                                        style={{
                                            width: 14,
                                            height: 36,
                                            background: `linear-gradient(180deg, ${["#ff6b9d", "#c678dd", "#ffd700", "#ff85a1", "#b39ddb", "#ffcc80", "#ef9a9a", "#80cbc4"][i]}, rgba(255,255,255,0.3))`,
                                            borderRadius: "4px 4px 2px 2px",
                                            opacity: lit ? 1 : 0.4,
                                            border: "1px solid rgba(255,255,255,0.1)"
                                        }}
                                    />
                                </button>
                            ))}
                        </div>

                        {/* Cake base */}
                        <div
                            className="relative mx-auto rounded-2xl flex items-center justify-center transition-all duration-500 hover:scale-105"
                            style={{
                                width: 220,
                                height: 85,
                                background: "linear-gradient(135deg, #ff6b9d, #c678dd)",
                                boxShadow: "0 10px 40px rgba(255,107,157,0.4)",
                            }}
                        >
                            <div
                                className="absolute -top-4 left-0 right-0 h-8 rounded-full"
                                style={{
                                    background: "linear-gradient(135deg, #ff85a1, #d48fdd)",
                                }}
                            />
                            <span className="text-white font-bold script-font text-2xl z-10 px-4 text-center leading-tight">Happy Birthday! 🎂</span>
                        </div>
                    </div>

                    {allOut && (
                        <div className="mt-6 text-2xl script-font animate-bounce" style={{ color: "#ffd700" }}>
                            🌟 Make a wish! Your dream will come true! 🌟
                        </div>
                    )}
                </div>

                {/* Wishes grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {WISHES.map((wish, i) => (
                        <div
                            key={i}
                            className="wish-card glass-card p-6 cursor-pointer"
                            onMouseEnter={() => setActiveWish(i)}
                            onMouseLeave={() => setActiveWish(null)}
                            style={{
                                opacity: visible ? 1 : 0,
                                transform: visible ? "translateY(0)" : "translateY(50px)",
                                transition: `all 0.7s ease ${i * 0.12}s`,
                                borderColor: activeWish === i ? wish.color + "60" : "rgba(255,107,157,0.15)",
                                boxShadow: activeWish === i ? `0 20px 40px ${wish.color}30` : undefined,
                            }}
                        >
                            <div className="flex flex-col items-center text-center gap-4 mb-6">
                                <span
                                    className="text-5xl transition-transform duration-300"
                                    style={{ transform: activeWish === i ? "scale(1.3)" : "scale(1)" }}
                                >
                                    {wish.emoji}
                                </span>
                                <h3
                                    className="text-2xl font-bold script-font"
                                    style={{ color: wish.color }}
                                >
                                    {wish.title}
                                </h3>
                            </div>
                            <p className="text-base leading-[2] text-center" style={{ color: "#ffe0eebb" }}>
                                {wish.text}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
