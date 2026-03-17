"use client";

import { useState, useRef, useEffect } from "react";
import { Music, Music2, Volume2, VolumeX } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getAssetPath } from "@/lib/utils";

export default function MusicPlayer({ autoPlay = false }: { autoPlay?: boolean }) {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [showHint, setShowHint] = useState(false);

    const MUSIC_URL = getAssetPath("/audio/birthday-song.mp3");

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;
        audio.volume = 0.8;

        const handlePlay = () => setIsPlaying(true);
        const handlePause = () => setIsPlaying(false);

        audio.addEventListener("play", handlePlay);
        audio.addEventListener("pause", handlePause);

        if (autoPlay) {
            const playPromise = audio.play();
            if (playPromise !== undefined) {
                playPromise.catch(() => {
                    console.log("Autoplay blocked, waiting for user interaction");
                    setShowHint(true);
                });
            }
        }

        return () => {
            audio.removeEventListener("play", handlePlay);
            audio.removeEventListener("pause", handlePause);
        };
    }, [autoPlay]);

    const togglePlay = () => {
        const audio = audioRef.current;
        if (!audio) return;

        if (isPlaying) {
            audio.pause();
        } else {
            audio.play().catch(err => console.error("Playback failed", err));
            setShowHint(false);
        }
    };

    return (
        <>
            <audio
                id="birthday-audio"
                ref={audioRef}
                src={MUSIC_URL}
                loop
                preload="auto"
                style={{ display: "none" }}
            />
            
            {/* Floating Music Control */}
            <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-3">
                <AnimatePresence>
                    {showHint && !isPlaying && (
                        <motion.div
                            initial={{ opacity: 0, y: 10, x: 0 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 10 }}
                            className="bg-rose-500 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-lg mb-2"
                        >
                            Tap to play music! 🎵
                        </motion.div>
                    )}
                </AnimatePresence>

                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={togglePlay}
                    className={`w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-500 ${
                        isPlaying ? "bg-rose-500 text-white" : "bg-white/10 text-rose-300 backdrop-blur-xl border border-rose-500/30"
                    }`}
                    style={{
                        boxShadow: isPlaying ? "0 0 30px rgba(244, 63, 94, 0.4)" : "none"
                    }}
                >
                    {isPlaying ? (
                        <div className="relative">
                            <Volume2 size={24} />
                            <motion.div 
                                className="absolute -top-1 -right-1 w-2 h-2 bg-white rounded-full"
                                animate={{ scale: [1, 1.5, 1] }}
                                transition={{ repeat: Infinity, duration: 1 }}
                            />
                        </div>
                    ) : (
                        <Music size={24} />
                    )}
                </motion.button>
            </div>

            {/* Visualizer bars when playing */}
            {isPlaying && (
                <div className="fixed bottom-6 right-24 z-[100] flex items-end gap-1 h-8">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <motion.div
                            key={i}
                            className="w-1 bg-rose-400 rounded-t-full"
                            animate={{ height: ["20%", "100%", "40%", "80%", "20%"] }}
                            transition={{
                                repeat: Infinity,
                                duration: 0.5 + i * 0.1,
                                ease: "easeInOut"
                            }}
                        />
                    ))}
                </div>
            )}
        </>
    );
}
