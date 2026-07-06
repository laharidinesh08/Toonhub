import { Menu, ShoppingBag, Search, Compass, ShieldCheck, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  searchTerm: string;
  onSearchChange: (val: string) => void;
  brandTheme: 'TOONHUB' | 'CANDY';
  onToggleBrand: () => void;
  totalCollections: number;
}

export default function Header({
  cartCount,
  onOpenCart,
  searchTerm,
  onSearchChange,
  brandTheme,
  onToggleBrand,
  totalCollections,
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="relative z-50 w-full bg-neutral-900/60 backdrop-blur-md border-b border-white/5 py-4 px-6 md:px-12 flex items-center justify-between">
      {/* Group left: Menu button and Logo */}
      <div className="flex items-center gap-4">
        {/* Rounded Hamburger Menu Button from Mockup */}
        <button
          id="menu_trigger_btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="w-11 h-11 rounded-full bg-white flex items-center justify-center shadow-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer"
          aria-label="Toggle Navigation Drawer"
        >
          <Menu className="w-5 h-5 text-[#f36494] stroke-[2.5]" />
        </button>

        {/* Dynamic Stylized Brand Title */}
        <div className="flex flex-col">
          <button
            id="brand_toggle_btn"
            onClick={onToggleBrand}
            className="font-display text-2xl md:text-3xl tracking-wider text-[#f36494] uppercase transition-all duration-300 hover:opacity-85 text-left"
            title="Click to toggle brand focus!"
          >
            {brandTheme}
          </button>
          <span className="text-[9px] font-mono tracking-widest text-neutral-400 uppercase hidden md:inline">
            Interactive Art Toys • {totalCollections} Active Series
          </span>
        </div>
      </div>

      {/* Center: Glowing Search Input */}
      <div className="flex-1 max-w-md mx-6 hidden md:block">
        <div className="relative group rounded-md focus-glow overflow-hidden transition-all duration-300">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-neutral-400">
            <Search className="w-4 h-4 group-focus-within:text-[#ffb3ae] transition-colors" />
          </div>
          <input
            id="search_figurine_field"
            type="text"
            placeholder="Search toy index (e.g., bunny, cyber, candy)..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full bg-neutral-950/80 text-white placeholder-neutral-500 pl-10 pr-4 py-2.5 text-xs font-mono border border-neutral-800 focus:border-[#ffb3ae] focus:outline-none rounded-md transition-all duration-300"
          />
        </div>
      </div>

      {/* Right side Actions: Shopping Cart Toggle */}
      <div className="flex items-center gap-3">
        {/* Mobile Search button fallback if any */}
        <div className="md:hidden">
          <input
            id="search_figurine_field_mobile"
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-24 bg-neutral-950/80 text-white placeholder-neutral-500 px-2 py-1.5 text-[10px] font-mono border border-neutral-800 rounded-md focus:outline-none focus:border-[#ffb3ae]"
          />
        </div>

        {/* The Pink Circle Bag Button from Mockup */}
        <button
          id="cart_trigger_btn"
          onClick={onOpenCart}
          className="relative w-11 h-11 rounded-full bg-[#f36494] hover:bg-[#fa75a2] text-white flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-[0_4px_14px_rgba(243,100,148,0.4)] cursor-pointer"
        >
          <ShoppingBag className="w-5 h-5 text-white" />
          <AnimatePresence>
            {cartCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-white text-neutral-950 text-[10px] font-display flex items-center justify-center tracking-tight font-black"
              >
                {cartCount}
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Floating Interactive Menu Drawer (Hamburger Menu) */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black z-40"
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 20 }}
              className="fixed top-0 left-0 bottom-0 w-80 bg-neutral-950 z-50 p-6 shadow-2xl flex flex-col justify-between border-r border-white/5"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-white/10">
                  <h3 className="font-display text-2xl text-[#f36494] tracking-wide uppercase">
                    {brandTheme} CLUB
                  </h3>
                  <button
                    onClick={() => setIsMenuOpen(false)}
                    className="text-neutral-400 hover:text-white font-mono text-xs cursor-pointer"
                  >
                    CLOSE //
                  </button>
                </div>

                <nav className="mt-8 flex flex-col gap-5">
                  <button
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-3 text-left font-display text-xl text-white hover:text-[#ffb3ae] transition-colors"
                  >
                    <Compass className="w-5 h-5 text-[#ffb3ae]" />
                    SHOWCASE FLOOR
                  </button>
                  <button
                    onClick={() => {
                      setIsMenuOpen(false);
                      onToggleBrand();
                    }}
                    className="flex items-center gap-3 text-left font-display text-xl text-white hover:text-[#ffb3ae] transition-colors"
                  >
                    <div className="w-5 h-5 rounded-md bg-[#f36494] shrink-0" />
                    SWITCH FRANCHISE
                  </button>
                  <div className="h-px bg-white/5 my-4" />
                  <div className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest mb-2">
                    Collector Security
                  </div>
                  <div className="flex items-center gap-2 text-xs text-neutral-300">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    Verified Authenticity Guarantee
                  </div>
                  <div className="flex items-center gap-2 text-xs text-neutral-300">
                    <HelpCircle className="w-4 h-4 text-[#ffb1c5]" />
                    Mint-Condition Shipping Box
                  </div>
                </nav>
              </div>

              <div className="border-t border-white/5 pt-6 font-mono text-center">
                <p className="text-[10px] text-neutral-500">
                  TOONHUB COLLECTORS EDITION v1.4
                </p>
                <p className="text-[9px] text-[#ffb3ae] mt-1">
                  100% Genuine Certified Vinyl Resin
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
