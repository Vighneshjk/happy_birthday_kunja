"use client";

import { useEffect, useRef } from "react";

export default function ConfettiEffect() {
    const hasRun = useRef(false);

    useEffect(() => {
        if (hasRun.current) return;
        hasRun.current = true;

        const loadAndFire = async () => {
            const confetti = (await import("canvas-confetti")).default;

            const duration = 5 * 1000;
            const end = Date.now() + duration;

            const colors = ["#ff6b9d", "#c678dd", "#ffd700", "#ff85a1", "#b39ddb"];

            const frame = () => {
                confetti({
                    particleCount: 3,
                    angle: 60,
                    spread: 55,
                    origin: { x: 0 },
                    colors,
                    shapes: ["circle", "square"],
                    scalar: 1.2,
                });
                confetti({
                    particleCount: 3,
                    angle: 120,
                    spread: 55,
                    origin: { x: 1 },
                    colors,
                    shapes: ["circle", "square"],
                    scalar: 1.2,
                });

                if (Date.now() < end) {
                    requestAnimationFrame(frame);
                }
            };
            frame();

            // Heart confetti burst
            setTimeout(() => {
                const heartShape = confetti.shapeFromText({ text: "💖", scalar: 2 });
                const loveShape = confetti.shapeFromText({ text: "🌸", scalar: 2 });

                confetti({
                    particleCount: 60,
                    spread: 100,
                    origin: { y: 0.4 },
                    shapes: [heartShape, loveShape],
                    scalar: 2,
                });
            }, 1500);
        };

        const timeout = setTimeout(loadAndFire, 500);
        return () => clearTimeout(timeout);
    }, []);

    return null;
}
