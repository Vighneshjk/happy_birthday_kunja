"use client";

import { useState } from "react";

export default function FinalMessage() {
    const [revealed, setRevealed] = useState(false);
    const [hearts, setHearts] = useState(0);

    return (
        <section
            id="final"
            className="relative py-24 px-4 pb-36 overflow-hidden"
            style={{
                background:
                    "radial-gradient(ellipse at bottom, #2d0a2e 0%, #1a0a16 40%, #0d0510 100%)",
            }}
        >
            {/* Top divider line */}
            <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{ background: "linear-gradient(90deg, transparent, #ff6b9d50, transparent)" }}
            />

            {/* Decorative orbs */}
            <div
                className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-20 blur-3xl pointer-events-none"
                style={{ background: "radial-gradient(circle, #c678dd, transparent)" }}
            />
            <div
                className="absolute bottom-0 right-0 w-64 h-64 rounded-full opacity-15 blur-3xl pointer-events-none"
                style={{ background: "radial-gradient(circle, #ff6b9d, transparent)" }}
            />

            <div className="max-w-3xl mx-auto text-center relative z-10">
                {/* Stars */}
                <div className="flex justify-center gap-2 mb-8 text-3xl">
                    {["⭐", "🌟", "✨", "💫", "🌟", "⭐"].map((s, i) => (
                        <span
                            key={i}
                            style={{
                                animation: `twinkle ${1.5 + i * 0.3}s ease-in-out ${i * 0.2}s infinite`,
                                display: "inline-block",
                            }}
                        >
                            {s}
                        </span>
                    ))}
                </div>

                <h2
                    className="section-title gradient-text mb-2"
                    style={{ fontSize: "clamp(2.5rem, 7vw, 5.5rem)" }}
                >
                    Today Is Only
                </h2>
                <h2
                    className="section-title gradient-text mb-10"
                    style={{ fontSize: "clamp(2.5rem, 7vw, 5.5rem)" }}
                >
                    The Beginning
                </h2>

                <p
                    className="text-base md:text-2xl leading-relaxed md:leading-[2.5] mb-12 text-center"
                    style={{ color: "#ffe0eedd", fontFamily: "'Playfair Display', serif", fontStyle: "italic" }}
                >
                    You are my greatest blessing, my sweetest adventure, and my most beautiful dream come true.
                    Happy Birthday, my darling Kunja. The world is lucky to have you, and I am the luckiest of all.
                </p>

                {/* Surprise button */}
                {!revealed ? (
                    <button
                        id="surprise-btn"
                        className="btn-love px-10 py-5 rounded-full text-xl font-bold shadow-2xl mb-10 hover:scale-105 transition-transform duration-300"
                        style={{
                            boxShadow: "0 0 40px rgba(255, 107, 157, 0.6), 0 0 80px rgba(255, 107, 157, 0.2)",
                        }}
                        onClick={() => setRevealed(true)}
                    >
                        <span>🎁 Open Your Surprise!</span>
                    </button>
                ) : (
                    <div
                        className="glass-card p-10 mb-10 animate-bounce"
                        style={{
                            background: "linear-gradient(135deg, rgba(255,215,0,0.15), rgba(255,107,157,0.1))",
                            border: "1px solid rgba(255,215,0,0.4)",
                            boxShadow: "0 0 60px rgba(255,215,0,0.2)",
                        }}
                    >
                        <div className="text-6xl mb-4">🥂</div>
                        <p className="script-font text-3xl mb-3" style={{ color: "#ffd700" }}>
                            Your Surprise Is This:
                        </p>
                        <p
                            className="text-xl md:text-2xl leading-[2.5] text-center"
                            style={{
                                color: "#ffe0ee",
                                fontFamily: "'Playfair Display', serif",
                                fontStyle: "italic",
                            }}
                        >
                            Every sunrise for the rest of my life, I will choose you — not out of obligation,
                            but out of the deepest, most beautiful love I have ever known.
                            You are my surprise, my miracle, and my greatest gift.
                        </p>
                        <div className="text-4xl mt-6">💖🌅💖</div>
                    </div>
                )}

                {/* Love counter */}
                <div className="mt-8">
                    <button
                        id="love-clicker"
                        className="text-6xl cursor-pointer select-none hover:scale-125 transition-transform duration-200 inline-block"
                        onClick={() => setHearts((h) => h + 1)}
                    >
                        💖
                    </button>
                    {hearts > 0 && (
                        <p className="mt-3 script-font text-xl" style={{ color: "#ffd700" }}>
                            {hearts} kiss{hearts > 1 ? "es" : ""} sent your way! 💕
                        </p>
                    )}
                    <p className="text-sm mt-2" style={{ color: "#c678dd88" }}>
                        (tap the heart to send virtual kisses!)
                    </p>
                </div>

                {/* Footer signature */}
                <div className="mt-16 pt-10 border-t" style={{ borderColor: "rgba(255,107,157,0.15)" }}>
                    <p className="script-font text-4xl mb-2 glow-text" style={{ color: "#ff6b9d" }}>
                        Forever & Always Yours 💕
                    </p>
                    <p className="text-sm" style={{ color: "#c678dd70" }}>
                        Made with 💖 and an infinite amount of love, just for you
                    </p>
                    <div className="flex justify-center gap-3 mt-6 text-2xl">
                        {["🌹", "💕", "✨", "💖", "✨", "💕", "🌹"].map((e, i) => (
                            <span key={i} style={{ animation: `balloonFloat ${2 + i * 0.2}s ease-in-out ${i * 0.15}s infinite` }}>
                                {e}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
