import { Star, ShieldCheck, Heart, Trash2, Send, Cpu, Palette, Sliders } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Figurine, ToyReview } from '../types';
import { useState, FormEvent } from 'react';

interface DetailProps {
  toy: Figurine;
  onAddToCart: (toy: Figurine) => void;
  onAddReview: (toyId: string, review: Omit<ToyReview, 'id' | 'date'>) => void;
  isFavorited: boolean;
  onToggleFavorite: () => void;
}

type TabType = 'overview' | 'specifications' | 'reviews';

export default function FigurineDetail({
  toy,
  onAddToCart,
  onAddReview,
  isFavorited,
  onToggleFavorite,
}: DetailProps) {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewName, setNewReviewName] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [reviewSuccessMsg, setReviewSuccessMsg] = useState('');

  // Submit handler
  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newReviewComment.trim() || !newReviewName.trim()) {
      alert('Please fill out both your name and review details.');
      return;
    }
    onAddReview(toy.id, {
      userName: newReviewName,
      rating: newReviewRating,
      comment: newReviewComment,
    });
    setNewReviewName('');
    setNewReviewComment('');
    setNewReviewRating(5);
    setReviewSuccessMsg('Review loaded successfully!');
    setTimeout(() => setReviewSuccessMsg(''), 4000);
  };

  // Safe division of star calculations
  const calculateAverageRating = () => {
    if (toy.reviews.length === 0) return toy.rating;
    const total = toy.reviews.reduce((acc, r) => acc + r.rating, 0);
    return Number((total / toy.reviews.length).toFixed(1));
  };

  const avgRating = calculateAverageRating();

  return (
    <div id="figurine_detail_workspace" className="relative w-full max-w-6xl mx-auto px-4 md:px-8 py-10 z-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 bg-neutral-950/40 border border-white/5 rounded-2xl p-6 md:p-10 backdrop-blur-md">
        
        {/* LEFT COLUMN: Short info, visual specifications, pedigree & highlights (Columns: 5) */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div>
            <span className="text-[11px] font-mono tracking-widest text-[#f36494] font-bold uppercase inline-flex items-center gap-1.5 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f36494] ping-glow" />
              ORIGINAL DESIGNER LINE
            </span>

            <h2 className="font-display text-3xl md:text-5xl text-white uppercase tracking-tight leading-none mb-1">
              {toy.name}
            </h2>
            <p className="text-sm font-light text-neutral-400 font-sans italic">
              "{toy.tagline}"
            </p>

            <div className="flex items-center gap-4 mt-4">
              <div className="flex text-amber-400 items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.round(avgRating) ? 'fill-amber-400' : 'text-neutral-800'
                    }`}
                  />
                ))}
                <span className="text-xs font-mono text-neutral-400 ml-1.5">
                  ({toy.reviews.length})
                </span>
              </div>
              <span className="text-neutral-700">|</span>
              <span className="text-xs font-mono text-neutral-400">
                DESIGN BY <span className="text-[#ffb3ae] font-bold uppercase">{toy.designer}</span>
              </span>
            </div>

            {/* Quick specifications preview list */}
            <div className="grid grid-cols-2 gap-3 mt-6 border-t border-b border-white/5 py-4">
              <div className="flex items-center gap-2">
                <Palette className="w-4 h-4 text-[#ffb1c5]" />
                <div className="flex flex-col">
                  <span className="text-[9px] font-mono text-neutral-500 uppercase">COLOR TONE</span>
                  <span className="text-xs text-neutral-200 capitalize font-medium">{toy.rarity} series</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#77dc7a]" />
                <div className="flex flex-col">
                  <span className="text-[9px] font-mono text-neutral-500 uppercase">RELEASE YEAR</span>
                  <span className="text-xs text-neutral-200 font-mono">{toy.specs.releaseYear}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-1.5">
              <span className="text-[10px] font-mono text-neutral-500 tracking-widest uppercase">
                AUTHENTIC COLLATERAL:
              </span>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Each physical release is accompanied by a unique holographic mint-certificate of licensing.
                Limited production run prevents restock after global quota depletion.
              </p>
            </div>
          </div>

          {/* Pricing & Quick Interactive Box CTAs */}
          <div className="mt-8 border-t border-white/5 pt-6">
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-[10px] font-mono text-neutral-500 uppercase">PRICE SECURED</span>
              <span className="text-4xl font-display text-white tracking-wide">
                ${toy.price.toFixed(2)}
              </span>
              <span className="text-xs font-mono text-[#77dc7a]">USD INCL. TAX</span>
            </div>

            <div className="flex gap-3">
              {/* Add to Cart button containing inner bevel highlights and adaptive coloring */}
              <button
                id="add_to_cart_btn"
                disabled={toy.stock === 0}
                onClick={() => onAddToCart(toy)}
                style={{
                  backgroundColor: toy.stock > 0 ? toy.themeColor : '#2a2a2a',
                  color: toy.stock > 0 ? '#121212' : '#777777',
                }}
                className="flex-1 font-display text-lg py-4 px-6 rounded-lg uppercase tracking-wider transition-all duration-300 hover:opacity-95 active:scale-98 disabled:cursor-not-allowed bevel-button flex items-center justify-center gap-2"
              >
                {toy.stock > 0 ? (
                  <>
                    ADD TO CART // SECURE SERIAL
                  </>
                ) : (
                  'TEMPORARILY OUT OF STOCK'
                )}
              </button>

              {/* Toggle Favorite button */}
              <button
                id="favorite_toy_btn"
                onClick={onToggleFavorite}
                className={`w-14 items-center justify-center flex rounded-lg border transition-all cursor-pointer ${
                  isFavorited 
                    ? 'border-[#f36494] bg-[#f36494] text-white shadow-[0_0_12px_rgba(243,100,148,0.3)]' 
                    : 'border-white/10 hover:border-white/30 text-neutral-400 hover:text-white'
                }`}
                aria-label="Add to Wishlist"
              >
                <Heart className={`w-5 h-5 ${isFavorited ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Tab Panels (Columns: 7) */}
        <div className="lg:col-span-7 flex flex-col justify-start">
          {/* Custom functional tabs header */}
          <div className="flex gap-2 border-b border-white/5 pb-4">
            {(['overview', 'specifications', 'reviews'] as TabType[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                id={`tab_${tab}_btn`}
                style={{
                  borderColor: activeTab === tab ? toy.themeColor : 'transparent',
                  color: activeTab === tab ? '#ffffff' : '#737373',
                }}
                className={`px-4 py-2 text-xs font-mono tracking-widest uppercase border-b-2 font-bold cursor-pointer transition-colors duration-300`}
              >
                {tab === 'reviews' ? `REVIEWS (${toy.reviews.length})` : tab}
              </button>
            ))}
          </div>

          {/* Dynamic Tab Body rendering panel */}
          <div className="py-6 min-h-[300px]">
            <AnimatePresence mode="wait">
              {activeTab === 'overview' && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col gap-4 text-xs font-light text-neutral-300 leading-relaxed"
                >
                  <p className="text-sm font-sans">{toy.description}</p>
                  
                  <div className="bg-neutral-900/60 rounded-lg p-4 border border-white/5 mt-2">
                    <span className="text-[10px] font-mono text-[#ffb3ae] tracking-widest uppercase font-bold block mb-1">
                      CURATOR ADVISORY:
                    </span>
                    <p className="font-mono text-[11.5px] leading-relaxed text-neutral-400">
                      We advise keeping the figure away from direct intense uv-rays to preserve the custom fluorescent pigments. 
                      Displaying on illuminated LED rotating pedestals yields the strongest visual colors and shadow-play.
                    </p>
                  </div>
                </motion.div>
              )}

              {activeTab === 'specifications' && (
                <motion.div
                  key="specifications"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="font-mono text-xs text-neutral-300 divide-y divide-white/5"
                >
                  <div className="grid grid-cols-2 py-3">
                    <span className="text-neutral-500 uppercase tracking-widest">HEIGHT DIMENSION:</span>
                    <span className="text-white text-right">{toy.specs.height}</span>
                  </div>
                  <div className="grid grid-cols-2 py-3">
                    <span className="text-neutral-500 uppercase tracking-widest">ARTISTIC DESIGNER:</span>
                    <span className="text-[#ffb3ae] text-right font-bold uppercase">{toy.designer}</span>
                  </div>
                  <div className="grid grid-cols-2 py-3">
                    <span className="text-neutral-500 uppercase tracking-widest">MATERIAL CONSTRUCT:</span>
                    <span className="text-white text-right">{toy.specs.material}</span>
                  </div>
                  <div className="grid grid-cols-2 py-3">
                    <span className="text-neutral-500 uppercase tracking-widest">UNIT NET WEIGHT:</span>
                    <span className="text-white text-right">{toy.specs.weight}</span>
                  </div>
                  <div className="grid grid-cols-2 py-3">
                    <span className="text-neutral-500 uppercase tracking-widest">GLOBAL RUN EXCLUSIVITY:</span>
                    <span className="text-white text-right">{toy.specs.editionSize} units worldwide</span>
                  </div>
                  <div className="grid grid-cols-2 py-3">
                    <span className="text-neutral-500 uppercase tracking-widest">SECURITY PROTOCOL:</span>
                    <span className="text-emerald-400 text-right flex items-center justify-end gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" /> CRYPTO-CERTIFIED NFT LINKED
                    </span>
                  </div>
                </motion.div>
              )}

              {activeTab === 'reviews' && (
                <motion.div
                  key="reviews"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="flex flex-col gap-6"
                >
                  {/* Realtime Review Add Form */}
                  <form onSubmit={handleReviewSubmit} className="bg-neutral-900/40 p-4 border border-white/5 rounded-lg flex flex-col gap-3">
                    <h5 className="font-display text-sm tracking-wide text-[#ffb1c5] uppercase">
                      ADD VERIFIED COLLECTOR REVIEW
                    </h5>
                    
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[9px] font-mono text-neutral-500 block mb-1">COLLECTOR ALIAS</label>
                        <input
                          id="review_name"
                          type="text"
                          required
                          placeholder="e.g., VinylHead"
                          value={newReviewName}
                          onChange={(e) => setNewReviewName(e.target.value)}
                          className="w-full bg-neutral-950 font-mono text-xs text-white border border-neutral-800 p-2.5 rounded focus:outline-none focus:border-[#f36494] transition-colors"
                        />
                      </div>
                      <div>
                        <label className="text-[9px] font-mono text-neutral-500 block mb-1">RATING SCENARIO</label>
                        <select
                          id="review_rating"
                          value={newReviewRating}
                          onChange={(e) => setNewReviewRating(Number(e.target.value))}
                          className="w-full bg-neutral-950 font-mono text-xs text-white border border-neutral-800 p-2 rounded focus:outline-none focus:border-[#f36494] transition-colors"
                        >
                          <option value="5">★★★★★ (5 Stars)</option>
                          <option value="4">★★★★☆ (4 Stars)</option>
                          <option value="3">★★★☆☆ (3 Stars)</option>
                          <option value="2">★★☆☆☆ (2 Stars)</option>
                          <option value="1">★☆☆☆☆ (1 Star)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-[9px] font-mono text-neutral-500 block mb-1">YOUR IMPRESSIONS</label>
                      <textarea
                        id="review_comment"
                        rows={2}
                        required
                        placeholder="State feedback regarding craftsmanship, color gradient fidelity..."
                        value={newReviewComment}
                        onChange={(e) => setNewReviewComment(e.target.value)}
                        className="w-full bg-neutral-950 font-mono text-xs text-white border border-neutral-800 p-2.5 rounded focus:outline-none focus:border-[#f36494] transition-colors resize-none"
                      />
                    </div>

                    <div className="flex items-center justify-between mt-1">
                      {reviewSuccessMsg ? (
                        <span className="text-[10px] font-mono text-emerald-400 animate-pulse uppercase">
                          {reviewSuccessMsg}
                        </span>
                      ) : <span />}
                      <button
                        type="submit"
                        className="px-4 py-2 rounded bg-[#f36494] hover:bg-[#fa75a2] text-white text-[11px] font-mono font-bold tracking-widest uppercase flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer"
                      >
                        <Send className="w-3 h-3" /> SUBMIT FEEDBACK
                      </button>
                    </div>
                  </form>

                  {/* Reviews List feed container */}
                  <div className="flex flex-col gap-4 max-h-[290px] overflow-y-auto pr-1">
                    {toy.reviews.length === 0 ? (
                      <p className="text-xs text-neutral-500 font-mono italic">
                        No verified collector reviews returned yet. Add yours above!
                      </p>
                    ) : (
                      toy.reviews.map((r) => (
                        <div key={r.id} className="border-b border-white/5 pb-4 last:border-0">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-mono text-[#ffb3ae] font-bold">
                              @{r.userName}
                            </span>
                            <div className="flex items-center gap-2">
                              <div className="flex text-amber-400">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-3 h-3 ${
                                      i < r.rating ? 'fill-amber-400 text-amber-400' : 'text-neutral-800'
                                    }`}
                                  />
                                ))}
                              </div>
                              <span className="text-[9px] font-mono text-neutral-500">
                                {r.date}
                              </span>
                            </div>
                          </div>
                          <p className="text-xs text-neutral-300 font-light font-sans">
                            {r.comment}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </div>
  );
}
