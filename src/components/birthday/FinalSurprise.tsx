import { useMemo, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useBirthdayStore } from "@/features/core/store/useBirthdayStore";
import { Heart, Stars, Sparkles, Camera } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { getYouTubeEmbedUrl } from "@/lib/utils";
import { useTranslation } from "@/i18n";
import { useConfetti } from "./Confetti";
import { isRealImageUrl, normalizeImageUrl, isValidVideoUrl } from "@/utils/mediaUtils";

export const FinalSurprise = () => {
    const { config } = useBirthdayStore();
    const { isHindi, isBengali, isFrench } = useTranslation();
    const isMobile = useIsMobile();
    const prefersReducedMotion = useReducedMotion();
    const { fireCinematicCelebration, fireStars } = useConfetti();
    const fireworksTriggeredRef = useRef(false);

    const allMemories = config.specialMemories || [];
    const memories = useMemo(() => {
        return allMemories
            .map(m => ({
                text: m.text,
                image: m.image ? normalizeImageUrl(m.image) : undefined,
            }))
            .filter(m => m.text && (isRealImageUrl(m.image) || !m.image));
    }, [allMemories]);
    const hasRealMemories = memories.length > 0 && memories.some(m => isRealImageUrl(m.image));
    const primaryColor = config.favoriteColor || "#F472B6";
    const isValidVideo = isValidVideoUrl(config.finalVideoUrl);
    const finalVideoEmbed = isValidVideo && config.finalVideoUrl ? getYouTubeEmbedUrl(config.finalVideoUrl) : "";
    const finalVideoSrc = finalVideoEmbed.includes("youtube.com/embed")
        ? `${finalVideoEmbed}?autoplay=0&controls=1&rel=0`
        : finalVideoEmbed;
    const hasValidVideo = Boolean(isValidVideo && finalVideoSrc);

    const triggerFinalFireworks = () => {
        if (prefersReducedMotion) return;
        fireCinematicCelebration();
        window.setTimeout(() => fireStars(), 500);
    };

    return (
        <section
            id="final-screen"
            className="relative z-20 pt-24 pb-36 px-4 overflow-hidden bg-gradient-to-b from-transparent via-[#140413]/70 to-[#090209]"
            aria-label="Final Birthday Screen"
        >
            {/* Subtle floating hearts */}
            {!prefersReducedMotion && (
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    {Array.from({ length: isMobile ? 5 : 8 }).map((_, i) => (
                        <motion.div
                            key={`final-heart-${i}`}
                            initial={{ y: "105%", opacity: 0 }}
                            animate={{
                                y: "-15%",
                                opacity: [0, 0.4, 0.4, 0],
                                x: [0, i % 2 === 0 ? 16 : -16, 0],
                            }}
                            transition={{
                                duration: 10 + i * 1.5,
                                repeat: Infinity,
                                delay: i * 1.1,
                                ease: "linear",
                            }}
                            style={{ left: `${10 + i * 11}%` }}
                            className="absolute text-pink-300/45"
                        >
                            <Heart size={14 + (i % 3) * 5} fill="currentColor" />
                        </motion.div>
                    ))}
                </div>
            )}

            <div className="max-w-6xl mx-auto relative z-10">
                {hasRealMemories && (<>
                  <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-20">
                    <h2 className="font-display text-5xl md:text-8xl font-black mb-6 bg-gradient-to-r from-primary via-white to-accent bg-clip-text text-transparent">
                      {isFrench ? "Nos Souvenirs Spéciaux 🏞️" : isBengali ? "আমাদের বিশেষ স্মৃতিগুলো 🏞️" : isHindi ? "हमारी खास यादें 🏞️" : "Our Special Memories 🏞️"}
                    </h2>
                  </motion.div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
                    {memories.map((memory, i) => (<motion.div key={i} initial={{ opacity: 0, y: 50, rotate: i % 2 === 0 ? -2 : 2 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.2 }} whileHover={!isMobile ? { scale: 1.05, y: -10, rotate: i % 2 === 0 ? 2 : -2 } : undefined} className="group relative aspect-[4/5] bg-white/5 border border-white/10 p-4 rounded-3xl backdrop-blur-sm sm:backdrop-blur-md overflow-hidden shadow-2xl">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"/>
                        {memory.image ? (
                          <img
                            src={memory.image}
                            alt={memory.text || `Special celebration memory ${i + 1}`}
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              const imgEl = e.currentTarget as HTMLImageElement;
                              imgEl.style.opacity = '0.35';
                            }}
                            className="w-full h-full object-cover rounded-2xl grayscale group-hover:grayscale-0 transition-all duration-700"
                          />
                        ) : (<div className="w-full h-full flex items-center justify-center bg-white/5 rounded-2xl">
                            <Camera size={48} className="text-white/10"/>
                          </div>)}
                        <div className="absolute bottom-8 left-8 right-8">
                          <p className="text-xl md:text-2xl font-display font-bold text-white drop-shadow-lg leading-tight">
                            {memory.text}
                          </p>
                        </div>
                      </motion.div>))}
                  </div>
                </>)}

                {hasValidVideo && (<motion.div initial={{ opacity: 0, scale: isMobile ? 1 : 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className={isMobile ? "relative max-w-4xl mx-auto rounded-[2rem] overflow-hidden border border-white/20 shadow-[0_0_60px_-20px_var(--color-primary)] bg-black/80" : "relative max-w-4xl mx-auto rounded-[3rem] overflow-hidden border border-white/20 shadow-[0_0_100px_-20px_var(--color-primary)] bg-black/40 backdrop-blur-md"}>
                    <div className="aspect-video w-full">
                      <iframe src={finalVideoSrc} loading="lazy" className="w-full h-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen title="Final Surprise Video"/>
                    </div>
                  </motion.div>)}

                <motion.div
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    onViewportEnter={() => {
                        if (!fireworksTriggeredRef.current) {
                            fireworksTriggeredRef.current = true;
                            triggerFinalFireworks();
                        }
                    }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-10 text-center space-y-10 pb-16"
                >
                    <motion.div
                        animate={
                            prefersReducedMotion
                                ? undefined
                                : isMobile
                                ? { scale: [1, 1.06, 1] }
                                : { scale: [1, 1.15, 1], rotate: [0, 6, -6, 0] }
                        }
                        transition={{ duration: isMobile ? 5 : 4, repeat: Infinity, ease: "easeInOut" }}
                        className="inline-block"
                    >
                        <Heart
                            size={72}
                            fill={primaryColor}
                            className="text-primary drop-shadow-[0_0_30px_var(--color-primary)]"
                        />
                    </motion.div>

                    <div className="space-y-6 max-w-3xl mx-auto">
                        <h2 className="font-display text-4xl sm:text-5xl md:text-7xl font-black tracking-tight leading-tight bg-gradient-to-r from-rose-100 via-pink-200 to-purple-200 bg-clip-text text-transparent">
                            Keep Smiling, Farhat ❤️
                        </h2>

                        <p className="font-body text-lg sm:text-xl md:text-2xl font-light text-rose-100/80 max-w-2xl mx-auto leading-relaxed">
                            Some wishes don&apos;t need anything in return. They are simply meant to bring a smile.
                        </p>

                        <p className="font-script text-3xl sm:text-4xl md:text-5xl font-bold text-pink-200 pt-2">
                            Happy Birthday Once Again!
                        </p>
                    </div>

                    <div className="pt-4">
                        <button
                            type="button"
                            onClick={triggerFinalFireworks}
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-pink-200/25 text-rose-100 text-xs sm:text-sm tracking-[0.18em] uppercase transition-all duration-300 shadow-lg active:scale-95 min-h-[44px]"
                        >
                            <Sparkles size={16} className="text-pink-300" />
                            <span>Celebrate With Fireworks ✨</span>
                        </button>
                    </div>

                    <div className={`flex justify-center gap-8 text-white/25 ${isMobile ? "opacity-70" : ""}`}>
                        <Stars size={28} className={prefersReducedMotion || isMobile ? "" : "animate-spin-slow"} />
                        <Sparkles size={28} className={prefersReducedMotion || isMobile ? "" : "animate-pulse"} />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

