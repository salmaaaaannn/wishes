import { motion, useReducedMotion } from "framer-motion";
import { Heart } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

const APOLOGY_PARAGRAPHS = [
    "Farhat,",
    "There is something I genuinely want to say from the bottom of my heart.",
    "I am truly sorry for my past mistakes. I know that sometimes words cannot express everything we feel, and I cannot change what has already happened.",
    "I never wanted my actions to cause you pain. If I could go back, I would handle things differently.",
    "I sincerely hope that someday you can find it in your heart to forgive me.",
    "I'm not saying this to expect anything from you, and I don't want you to feel obligated to respond. I simply wanted you to know that my apology is genuine and comes from a place of respect.",
    "You will always deserve happiness and peace.",
    "Once again, Happy Birthday, Farhat. ❤️",
];

export const ApologyLetterScene = () => {
    const prefersReducedMotion = useReducedMotion();
    const isMobile = useIsMobile();

    return (
        <section
            id="apology-section"
            aria-label="A Sincere Apology"
            className="relative z-20 px-4 py-20 sm:py-32 overflow-hidden"
        >
            {/* Soft ambient lighting */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <div className="w-[34rem] h-[34rem] rounded-full bg-[radial-gradient(circle,rgba(244,114,182,0.12)_0%,rgba(192,132,252,0.08)_45%,transparent_72%)]" />
            </div>

            {/* Subtle floating hearts */}
            {!prefersReducedMotion && (
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    {Array.from({ length: isMobile ? 4 : 6 }).map((_, i) => (
                        <motion.div
                            key={`apology-heart-${i}`}
                            initial={{ y: "100%", opacity: 0 }}
                            animate={{
                                y: "-15%",
                                opacity: [0, 0.3, 0.3, 0],
                                x: [0, i % 2 === 0 ? 12 : -12, 0],
                            }}
                            transition={{
                                duration: 11 + i * 1.8,
                                repeat: Infinity,
                                delay: i * 1.4,
                                ease: "linear",
                            }}
                            style={{ left: `${12 + i * 15}%` }}
                            className="absolute text-rose-200/40"
                        >
                            <Heart size={12 + (i % 3) * 4} fill="currentColor" />
                        </motion.div>
                    ))}
                </div>
            )}

            <div className="relative max-w-2xl mx-auto">
                <motion.div
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 36 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                    className="relative rounded-[2.25rem] sm:rounded-[2.75rem] border border-rose-200/20 p-7 sm:p-12 md:p-14 backdrop-blur-sm sm:backdrop-blur-md shadow-[0_30px_90px_-20px_rgba(0,0,0,0.75)] overflow-hidden"
                    style={{
                        background:
                            "linear-gradient(160deg, rgba(255,245,248,0.09) 0%, rgba(192,132,252,0.06) 50%, rgba(255,255,255,0.03) 100%)",
                    }}
                >
                    {/* Delicate inner border */}
                    <div className="absolute inset-3 sm:inset-4 rounded-[1.8rem] sm:rounded-[2.2rem] border border-white/10 pointer-events-none" />

                    {/* Heading */}
                    <motion.div
                        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: 0.15 }}
                        className="relative z-10 text-center mb-8 sm:mb-10"
                    >
                        <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-rose-300/15 border border-rose-200/25 text-rose-200 mb-4">
                            <Heart size={18} fill="currentColor" />
                        </div>
                        <h2 className="font-script text-3xl sm:text-5xl text-rose-100 font-bold tracking-wide drop-shadow-sm">
                            One Thing I Wanted to Say...
                        </h2>
                    </motion.div>

                    {/* Letter Body */}
                    <div className="relative z-10 space-y-5 font-body text-base sm:text-lg md:text-[1.125rem] text-rose-50/90 leading-relaxed sm:leading-[1.85] font-normal">
                        {APOLOGY_PARAGRAPHS.map((paragraph, idx) => (
                            <motion.p
                                key={idx}
                                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.85,
                                    delay: prefersReducedMotion ? 0 : 0.2 + idx * 0.08,
                                    ease: "easeOut",
                                }}
                                className={
                                    idx === 0
                                        ? "font-display text-lg sm:text-xl font-semibold text-rose-100"
                                        : idx === APOLOGY_PARAGRAPHS.length - 1
                                        ? "pt-2 font-display text-lg sm:text-xl font-semibold text-pink-200"
                                        : ""
                                }
                            >
                                {paragraph}
                            </motion.p>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
