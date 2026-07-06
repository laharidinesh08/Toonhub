import { ChevronLeft, ChevronRight, Play, Pause, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Figurine } from '../types';
import { useEffect, useState } from 'react';

interface CarouselProps {
  items: Figurine[];
  activeIndex: number;
  onSetActive: (index: number) => void;
}

export default function FigurineCarousel({ items, activeIndex, onSetActive }: CarouselProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      onSetActive((activeIndex + 1) % items.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isPlaying, activeIndex, items.length, onSetActive]);

  const handlePrev = () => {
    const idx = activeIndex === 0 ? items.length - 1 : activeIndex - 1;
    onSetActive(idx);
  };

  const handleNext = () => {
    const idx = (activeIndex + 1) % items.length;
    onSetActive(idx);
  };

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-neutral-400 font-mono text-center">
        <Sparkles className="w-12 h-12 text-neutral-600 mb-4 animate-pulse" />
        <p>No figures match your query.</p>
        <p className="text-xs text-neutral-600 mt-2">Try adjusting your filters or search strings.</p>
      </div>
    );
  }

  const activeToy = items[activeIndex];

  return (
    <div className="relative w-full flex flex-col justify-center items-center py-6 md:py-12 overflow-visible">
      {/* Dynamic Background Title Banner as seen in the mockup (Huge Display Typography like ROBO-BUNNY) */}
      <div className="absolute top-0 inset-x-0 w-full flex justify-center opacity-10 select-none overflow-hidden pointer-events-none z-0">
        <h1 className="font-display text-[15vw] leading-none tracking-tighter uppercase whitespace-nowrap text-white text-center">
          {activeToy?.name || 'COLLECTIBLE'}
        </h1>
      </div>

      {/* Main Figurine Showcase Carousel Arena */}
      <div className="relative z-10 w-full max-w-5xl flex items-center justify-between px-4 overflow-visible">
        {/* Left Arrow Button */}
        <button
          id="prev_carousel_btn"
          onClick={handlePrev}
          className="w-12 h-12 rounded-full border border-white/10 bg-neutral-900/60 hover:bg-[#f36494]/20 hover:border-[#f36494]/40 flex items-center justify-center text-white transition-all scale-95 hover:scale-105 active:scale-90 cursor-pointer hidden sm:flex shrink-0 z-20"
          aria-label="Previous Figurine"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Triple Carousel Orbit Deck */}
        <div className="flex-1 flex justify-center items-center h-[340px] md:h-[480px] gap-2 md:gap-8 mx-2 overflow-visible relative">
          {/* Loop to render visible cards */}
          {items.map((toy, index) => {
            // Determine active/previous/next states for the orbit
            const isActive = index === activeIndex;
            let offset = index - activeIndex;
            
            // Handle wrapping indexes for smooth visual continuity
            if (offset < -1) offset = items.length + offset;
            if (offset > 1) offset = offset - items.length;

            // Only render current active, prev, and next for high density focus
            const isVisible = Math.abs(offset) <= 1;
            if (!isVisible) return null;

            return (
              <motion.div
                key={toy.id}
                onClick={() => onSetActive(index)}
                style={{
                  zIndex: isActive ? 20 : 10,
                  filter: isActive ? 'saturate(1) brightness(1)' : 'saturate(0.4) brightness(0.7)',
                }}
                animate={{
                  scale: isActive ? 1.15 : 0.82,
                  x: offset * 220, // Horizontal offset
                  opacity: 1,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 380,
                  damping: 30,
                  mass: 0.6
                }}
                className={`absolute w-64 md:w-80 cursor-pointer rounded-xl flex flex-col items-center p-6 ${
                  isActive ? 'pointer-events-auto' : 'pointer-events-auto hover:opacity-100'
                }`}
              >
                {/* Figurine Core Asset Container Container */}
                <div className="relative w-full aspect-square flex items-center justify-center overflow-visible">
                  {/* Glowing Pedestal / Plinth base underneath the active character figurines */}
                  {isActive && (
                    <motion.div
                      layoutId="activePedestalLight"
                      className="absolute bottom-4 w-44 md:w-56 h-8 rounded-full blur-xl mix-blend-screen opacity-70 z-0 pointer-events-none"
                      style={{ backgroundColor: toy.themeColor }}
                    />
                  )}

                  {/* Character Pedestal Stage Disk */}
                  <div
                    className={`absolute bottom-3 w-40 md:w-48 h-3 rounded-full border border-white/10 shadow-lg z-0 transition-colors duration-500`}
                    style={{
                      background: isActive 
                        ? `radial-gradient(circle, ${toy.themeColor}33 0%, #1c1b1b 100%)`
                        : '#1c1b1b',
                    }}
                  />

                  {/* High Quality 3D Render Image overlay, jumping outward on absolute active states */}
                  <motion.div
                    animate={{
                      y: isActive ? [0, -8, 0] : 0,
                    }}
                    transition={{
                      repeat: isActive ? Infinity : 0,
                      repeatType: 'reverse',
                      duration: 3,
                      ease: 'easeInOut',
                    }}
                    className="relative z-10 w-44 md:w-56 aspect-square flex items-center justify-center overflow-visible"
                  >
                    <img
                      src={toy.imageUrl}
                      alt={toy.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain drop-shadow-[0_25px_25px_rgba(0,0,0,0.85)] select-none pointer-events-none"
                    />
                  </motion.div>
                </div>

                {/* Pedestal Title Tag Card overlay container */}
                <div className="mt-4 text-center z-10">
                  {toy.stock === 0 && (
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-red-950 border border-red-500/30 text-[9px] font-mono text-red-400 font-bold uppercase tracking-wider mb-2">
                      SOLDOUT COLLECTIBLE
                    </span>
                  )}
                  {toy.stock > 0 && toy.stock <= 5 && (
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-950 border border-amber-500/30 text-[9px] font-mono text-amber-400 font-bold uppercase tracking-wider mb-2">
                      ONLY {toy.stock} LEFT // MINT
                    </span>
                  )}
                  <h3 className="font-display text-lg md:text-2xl text-white tracking-widest uppercase flex items-center justify-center gap-2">
                    {toy.name}
                  </h3>
                  <div className="flex items-center justify-center gap-2 mt-1">
                    <span
                      style={{ backgroundColor: toy.themeColor, color: '#131313' }}
                      className="text-[9px] font-mono px-2 py-0.5 rounded uppercase font-extrabold tracking-widest block"
                    >
                      {toy.rarity}
                    </span>
                    <span className="text-sm font-mono text-neutral-400 font-medium">
                      ${toy.price.toFixed(2)}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Right Arrow Button */}
        <button
          id="next_carousel_btn"
          onClick={handleNext}
          className="w-12 h-12 rounded-full border border-white/10 bg-neutral-900/60 hover:bg-[#f36494]/20 hover:border-[#f36494]/40 flex items-center justify-center text-white transition-all scale-95 hover:scale-105 active:scale-90 cursor-pointer hidden sm:flex shrink-0 z-20"
          aria-label="Next Figurine"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Carousel Core Utilities Play / Status bar */}
      <div className="mt-8 flex items-center justify-center gap-4 relative z-10">
        <button
          id="play_carousel_btn"
          onClick={() => setIsPlaying(!isPlaying)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-neutral-950/60 hover:bg-neutral-900 text-[10px] font-mono text-neutral-400 hover:text-white uppercase tracking-wider transition-all cursor-pointer"
        >
          {isPlaying ? (
            <>
              <Pause className="w-3 h-3 text-[#ffb1c5]" /> PAUSE AUTO-ROTATION
            </>
          ) : (
            <>
              <Play className="w-3 h-3 text-[#77dc7a]" /> ENABLE AUTO-ROTATION
            </>
          )}
        </button>

        {/* Indicator dots navigation indicators */}
        <div className="flex items-center gap-1.5">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => onSetActive(i)}
              className={`w-6 h-1 rounded transition-all cursor-pointer ${
                i === activeIndex 
                  ? 'bg-gradient-to-r from-[#f36494] to-[#ffb3ae]' 
                  : 'bg-neutral-800 hover:bg-neutral-600'
              }`}
              aria-label={`Go to slide ${i+1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
