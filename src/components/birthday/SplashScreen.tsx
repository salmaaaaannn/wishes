import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useSoundManager } from "./SoundManager";
import { HeartProgression } from "./HeartProgression";
import { useBirthdayStore } from "@/features/core/store/useBirthdayStore";
import { Sparkles, Heart, ArrowRight } from "lucide-react";

interface SplashScreenProps {
    onStart: () => void;
}

export const SplashScreen = ({ onStart }: SplashScreenProps) => {
    const [tapped, setTapped] = useState(false);
    const [revealed, setRevealed] = useState(false);
    const { startMusic, playPop, playReveal } = useSoundManager();
    const config = useBirthdayStore((state) => state.config);
    const prefersReducedMotion = useReducedMotion();
    const displayName = config.name || "Farhat Khan";

    useEffect(() => {
        if (prefersReducedMotion) {
            setRevealed(true);
            return;
        }
        const timer = window.setTimeout(() => {
            setRevealed(true);
        }, 1200);
        return () => window.clearTimeout(timer);
    }, [prefersReducedMotion]);

    const handleContinue = () => {
        if (tapped) return;
        setTapped(true);
        playPop();
        playReveal();
        startMusic();
        setTimeout(onStart, 650);
    };

    return (
        <div
            className={`fixed inset-0 z-40 flex flex-col items-center justify-center transition-all duration-700 select-none overflow-hidden px-4 ${
                tapped ? "opacity-0 scale-105" : "opacity-100 scale-100"
            }`}
            style={{
                background: "var(--bg-gradient, radial-gradient(ellipse at 50% 15%, #3b0724 0%, #22092c 55%, #1a0515 100%))",
            }}
        >
            {/* Semantic Top-Level Heading for Screen Readers & SEO */}
            <h1 className="sr-only">Happy Birthday, {displayName} ❤️</h1>

            {/* Dreamy Ambient Bokeh Auras (Pink, Lavender, Warm White) */}
            <div className="absolute top-[8%] left-[8%] w-[32rem] h-[32rem] rounded-full bg-[radial-gradient(circle,rgba(244,114,182,0.22)_0%,rgba(244,114,182,0.08)_45%,transparent_70%)] pointer-events-none animate-subtle-float" />
            <div className="absolute top-[18%] right-[8%] w-[30rem] h-[30rem] rounded-full bg-[radial-gradient(circle,rgba(192,132,252,0.20)_0%,rgba(192,132,252,0.07)_45%,transparent_70%)] pointer-events-none animate-pulse" />
            <div className="absolute bottom-[8%] left-[25%] w-[36rem] h-[36rem] rounded-full bg-[radial-gradient(circle,rgba(255,240,245,0.12)_0%,rgba(244,114,182,0.06)_45%,transparent_70%)] pointer-events-none" />

            {/* Floating Hearts */}
            {!prefersReducedMotion && (
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {Array.from({ length: 10 }).map((_, i) => (
                        <motion.div
                            key={`heart-${i}`}
                            initial={{ y: "105vh", opacity: 0 }}
                            animate={{
                                y: "-12vh",
                                opacity: [0, 0.45, 0.45, 0],
                                x: [0, i % 2 === 0 ? 18 : -18, 0],
                            }}
                            transition={{
                                duration: 9 + (i % 5) * 2,
                                repeat: Infinity,
                                delay: i * 0.9,
                                ease: "linear",
                            }}
                            style={{ left: `${8 + i * 9}%` }}
                            className="absolute text-pink-300/60"
                        >
                            <Heart size={14 + (i % 3) * 6} fill="currentColor" />
                        </motion.div>
                    ))}
                </div>
            )}

            {/* Central Glassmorphic Welcome Card */}
            <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 mx-auto max-w-xl w-full p-7 sm:p-12 rounded-[2rem] sm:rounded-[2.5rem] border border-white/15 text-center backdrop-blur-sm sm:backdrop-blur-md shadow-[0_30px_100px_-20px_rgba(0,0,0,0.7)]"
                style={{
                    background: "linear-gradient(165deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.025) 100%)",
                }}
            >
                <div className="mb-5 animate-subtle-float">
                    <HeartProgression stage={1} />
                </div>

                <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-xs sm:text-sm uppercase tracking-[0.22em] text-pink-200/80 font-medium mb-4"
                >
                    Something special is waiting for you...
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 12 }}
                    animate={revealed ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.95, y: 12 }}
                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                >
                    <h2 className="font-display text-3xl sm:text-5xl text-foreground font-black tracking-tight mb-4 leading-tight">
                        <span className="bg-gradient-to-r from-rose-100 via-pink-200 to-purple-200 bg-clip-text text-transparent drop-shadow-lg block">
                            Happy Birthday, {displayName} ❤️
                        </span>
                    </h2>

                    <p className="font-body text-base sm:text-xl text-white/80 font-light tracking-wide mb-8">
                        Today is all about celebrating you.
                    </p>
                </motion.div>

                <motion.button
                    type="button"
                    onClick={handleContinue}
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full border border-pink-200/30 bg-gradient-to-r from-pink-500/80 via-rose-400/80 to-purple-500/80 hover:from-pink-500 hover:to-purple-500 text-white font-semibold text-sm sm:text-base tracking-widest uppercase transition-all shadow-[0_12px_35px_rgba(244,114,182,0.35)] hover:shadow-[0_14px_45px_rgba(244,114,182,0.5)] min-h-[48px] focus:outline-none focus:ring-2 focus:ring-primary"
                >
                    <Sparkles size={18} className="text-rose-100 animate-pulse" />
                    <span>Continue</span>
                    <ArrowRight size={18} />
                </motion.button>
            </motion.div>

            {/* Subtle Starfield Particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {Array.from({ length: 16 }).map((_, i) => (
                    <div
                        key={i}
                        className="absolute rounded-full"
                        style={{
                            width: 2 + (i % 3),
                            height: 2 + (i % 3),
                            left: `${(i * 19 + 7) % 100}%`,
                            top: `${(i * 23 + 11) % 100}%`,
                            backgroundColor: `hsl(${[330, 280, 35, 350][i % 4]}, 85%, 78%)`,
                            opacity: 0.35 + ((i % 4) * 0.15),
                            animation: prefersReducedMotion ? undefined : `sparkle ${2.5 + (i % 3)}s ease-in-out ${(i * 0.4) % 2}s infinite`,
                        }}
                    />
                ))}
            </div>
        </div>
    );
};
