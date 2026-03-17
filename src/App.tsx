import { useState, lazy, Suspense } from "react";
import FloatingBackground from "@/components/FloatingBackground";
import HeroSection from "@/components/HeroSection";
import LoveLetter from "@/components/LoveLetter";
import ReasonsSection from "@/components/ReasonsSection";
import BirthdayWishes from "@/components/BirthdayWishes";
import PromisesSection from "@/components/PromisesSection";
import MemoriesSection from "@/components/MemoriesSection";
import FinalMessage from "@/components/FinalMessage";
import MusicPlayer from "@/components/MusicPlayer";
import IntroOverlay from "@/components/IntroOverlay";
import GirlSilhouette from "@/components/GirlSilhouette";

// Lazy load ConfettiEffect to match the dynamic import behavior
const ConfettiEffect = lazy(() => import("@/components/ConfettiEffect"));

const NAV_LINKS = [
  { id: "hero", label: "Home 🏠" },
  { id: "love-letter", label: "Letter 💌" },
  { id: "reasons", label: "Why I Love You 💝" },
  { id: "memories", label: "Our Story 📖" },
  { id: "wishes", label: "Wishes 🎂" },
  { id: "promises", label: "Promises 💍" },
  { id: "final", label: "Surprise 🎁" },
];

function NavBar() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-3"
      style={{
        background: "rgba(13, 5, 16, 0.85)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,107,157,0.15)",
      }}
    >
      <div className="script-font text-xl" style={{ color: "#ff6b9d" }}>
        💖 Kunja
      </div>
      <div className="hidden md:flex items-center gap-1">
        {NAV_LINKS.map((link) => (
          <button
            key={link.id}
            onClick={() => scrollTo(link.id)}
            className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 hover:scale-105"
            style={{
              color: "#ffb3d1",
              background: "transparent",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,107,157,0.15)";
              (e.currentTarget as HTMLButtonElement).style.color = "#ff6b9d";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = "transparent";
              (e.currentTarget as HTMLButtonElement).style.color = "#ffb3d1";
            }}
          >
            {link.label}
          </button>
        ))}
      </div>
      <div className="text-xs" style={{ color: "#c678dd60" }}>
        🎂 March 17, 2026
      </div>
    </nav>
  );
}

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);

  return (
    <main className="relative min-h-screen overflow-hidden w-full flex flex-col items-center">
      {/* Welcome Screen to enable Music Autoplay */}
      <IntroOverlay onEnter={() => setHasEntered(true)} />

      {/* Fixed background elements */}
      <FloatingBackground />
      <GirlSilhouette />

      {/* Confetti on load */}
      {hasEntered && (
        <Suspense fallback={null}>
          <ConfettiEffect />
        </Suspense>
      )}

      {/* Navigation */}
      <NavBar />

      {/* Sections */}
      <div className="w-full flex flex-col gap-32 md:gap-48 pb-32">
        <HeroSection />
        <LoveLetter />
        <ReasonsSection />
        <MemoriesSection />
        <BirthdayWishes />
        <PromisesSection />
        <FinalMessage />
      </div>
      <MusicPlayer autoPlay={hasEntered} />
    </main>
  );
}
