"use client";

import { useEffect, useState } from "react";

interface Particle {
    id: number;
    left: string;
    size: number;
    duration: number;
    delay: number;
    emoji: string;
}

interface Star {
    id: number;
    left: string;
    top: string;
    size: number;
    duration: number;
    delay: number;
}

const HEART_EMOJIS = ["❤️", "💕", "💖", "💗", "💝", "💓", "🌸", "✨", "🌹", "💫"];
const PETAL_EMOJIS = ["🌸", "🌹", "🍃", "💮", "🌺"];

export default function FloatingBackground() {
    const [hearts, setHearts] = useState<Particle[]>([]);
    const [stars, setStars] = useState<Star[]>([]);
    const [petals, setPetals] = useState<Particle[]>([]);

    useEffect(() => {
        const heartList: Particle[] = Array.from({ length: 20 }, (_, i) => ({
            id: i,
            left: `${Math.random() * 100}%`,
            size: Math.random() * 20 + 12,
            duration: Math.random() * 15 + 15, // Slower for more romance
            delay: Math.random() * 10,
            emoji: HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)],
        }));
        setHearts(heartList);

        const starList: Star[] = Array.from({ length: 100 }, (_, i) => ({
            id: i,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            size: Math.random() * 2.5 + 0.5,
            duration: Math.random() * 5 + 3,
            delay: Math.random() * 10,
        }));
        setStars(starList);

        const petalList: Particle[] = Array.from({ length: 15 }, (_, i) => ({
            id: i,
            left: `${Math.random() * 100}%`,
            size: Math.random() * 25 + 15,
            duration: Math.random() * 12 + 12,
            delay: Math.random() * 15,
            emoji: PETAL_EMOJIS[Math.floor(Math.random() * PETAL_EMOJIS.length)],
        }));
        setPetals(petalList);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-0" style={{ perspective: "1000px" }}>
            {/* Background Glows */}
            <div 
                className="absolute top-0 right-0 w-[80vw] h-[80vh] rounded-full blur-[120px] opacity-10"
                style={{ background: "radial-gradient(circle, #ff6b9d, transparent)" }}
            />
            <div 
                className="absolute bottom-0 left-0 w-[60vw] h-[60vh] rounded-full blur-[100px] opacity-5"
                style={{ background: "radial-gradient(circle, #c678dd, transparent)" }}
            />

            {/* Starfield */}
            {stars.map((star) => (
                <div
                    key={`star-${star.id}`}
                    className="star"
                    style={{
                        left: star.left,
                        top: star.top,
                        width: `${star.size}px`,
                        height: `${star.size}px`,
                        animationDuration: `${star.duration}s`,
                        animationDelay: `${star.delay}s`,
                        background: "white",
                        boxShadow: "0 0 5px white",
                    }}
                />
            ))}

            {/* Floating Hearts (Rising) */}
            <div className="hearts-container">
                {hearts.map((heart) => (
                    <div
                        key={`heart-${heart.id}`}
                        className="heart"
                        style={{
                            left: heart.left,
                            fontSize: `${heart.size}px`,
                            animationDuration: `${heart.duration}s`,
                            animationDelay: `${heart.delay}s`,
                            filter: "drop-shadow(0 0 5px rgba(255,107,157,0.3))",
                        }}
                    >
                        {heart.emoji}
                    </div>
                ))}
            </div>

            {/* Falling Petals */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none">
                {petals.map((petal) => (
                    <div
                        key={`petal-${petal.id}`}
                        className="petal"
                        style={{
                            left: petal.left,
                            fontSize: `${petal.size}px`,
                            animationDuration: `${petal.duration}s`,
                            animationDelay: `${petal.delay}s`,
                            top: "-50px",
                        }}
                    >
                        {petal.emoji}
                    </div>
                ))}
            </div>
        </div>
    );
}
