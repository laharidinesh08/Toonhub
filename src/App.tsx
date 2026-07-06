import { useState, useEffect } from 'react';
import Header from './components/Header';
import FigurineCarousel from './components/FigurineCarousel';
import FigurineDetail from './components/FigurineDetail';
import CartDrawer from './components/CartDrawer';
import { figurines as initialFigurines } from './data';
import { Figurine, CartItem, ToyReview } from './types';
import { Sparkles, HeartIcon, RefreshCw, Layers, Shield, Ticket, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  // Store the actual figurines catalog in state to allow real reviews adding
  const [toys, setToys] = useState<Figurine[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRarityFilter, setSelectedRarityFilter] = useState<string>('ALL');
  const [favoritedToyIds, setFavoritedToyIds] = useState<string[]>([]);
  const [brandTheme, setBrandTheme] = useState<'TOONHUB' | 'CANDY'>('TOONHUB');

  // Load figurines from data catalog and load previous state adjustments if stored
  useEffect(() => {
    const savedToys = localStorage.getItem('toonhub_figurines_indexed');
    const savedCart = localStorage.getItem('toonhub_figurines_cart');
    const savedFavs = localStorage.getItem('toonhub_figurines_favorites');
    const savedBrand = localStorage.getItem('toonhub_brand_theme');

    if (savedToys) {
      try {
        setToys(JSON.parse(savedToys));
      } catch (e) {
        setToys(initialFigurines);
      }
    } else {
      setToys(initialFigurines);
    }

    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {}
    }

    if (savedFavs) {
      try {
        setFavoritedToyIds(JSON.parse(savedFavs));
      } catch (e) {}
    }

    if (savedBrand) {
      if (savedBrand === 'CANDY' || savedBrand === 'TOONHUB') {
        setBrandTheme(savedBrand);
      }
    }
  }, []);

  // Sync state helpers to persistent Storage
  const persistToys = (updatedToys: Figurine[]) => {
    setToys(updatedToys);
    localStorage.setItem('toonhub_figurines_indexed', JSON.stringify(updatedToys));
  };

  const persistCart = (updatedCart: CartItem[]) => {
    setCart(updatedCart);
    localStorage.setItem('toonhub_figurines_cart', JSON.stringify(updatedCart));
  };

  // Switch Active Brand Franchise
  const handleToggleBrand = () => {
    const nextBrand = brandTheme === 'TOONHUB' ? 'CANDY' : 'TOONHUB';
    setBrandTheme(nextBrand);
    localStorage.setItem('toonhub_brand_theme', nextBrand);
  };

  // Add reviews dynamically with state preservation
  const handleAddReview = (toyId: string, itemReview: Omit<ToyReview, 'id' | 'date'>) => {
    const freshReview: ToyReview = {
      ...itemReview,
      id: `review_${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
    };

    const nextToys = toys.map((toy) => {
      if (toy.id === toyId) {
        const nextReviews = [freshReview, ...toy.reviews];
        // Keep precise dynamic reviews metrics
        const totalRating = nextReviews.reduce((sum, r) => sum + r.rating, 0);
        const nextAvgRating = Math.round((totalRating / nextReviews.length) * 10) / 10;
        return {
          ...toy,
          reviews: nextReviews,
          rating: nextAvgRating,
        };
      }
      return toy;
    });

    persistToys(nextToys);
  };

  // Toggle Favorite state
  const handleToggleFavorite = (toyId: string) => {
    let nextFavs;
    if (favoritedToyIds.includes(toyId)) {
      nextFavs = favoritedToyIds.filter((id) => id !== toyId);
    } else {
      nextFavs = [...favoritedToyIds, toyId];
    }
    setFavoritedToyIds(nextFavs);
    localStorage.setItem('toonhub_figurines_favorites', JSON.stringify(nextFavs));
  };

  // Add Item to cart drawer
  const handleAddToCart = (toy: Figurine) => {
    // Check stock boundaries
    const existing = cart.find((item) => item.figurine.id === toy.id);
    if (existing) {
      if (existing.quantity >= toy.stock) {
        alert(`Maximum available stock reached for ${toy.name} (${toy.stock} units maximum).`);
        return;
      }
      const nextCart = cart.map((item) =>
        item.figurine.id === toy.id ? { ...item, quantity: item.quantity + 1 } : item
      );
      persistCart(nextCart);
    } else {
      persistCart([...cart, { figurine: toy, quantity: 1 }]);
    }
    // Automatically slide out the cart drawer for great interactive feedback!
    setIsCartOpen(true);
  };

  // Update quantity count on active items in cart
  const handleUpdateCartQuantity = (toyId: string, delta: number) => {
    const originalToy = toys.find((t) => t.id === toyId);
    if (!originalToy) return;

    const nextCart = cart
      .map((item) => {
        if (item.figurine.id === toyId) {
          const nextQuantity = item.quantity + delta;
          if (nextQuantity > originalToy.stock) {
            alert(`Sorry, only ${originalToy.stock} pieces are available in inventory.`);
            return item;
          }
          return { ...item, quantity: nextQuantity };
        }
        return item;
      })
      .filter((item) => item.quantity > 0);

    persistCart(nextCart);
  };

  // Remove individual Item
  const handleRemoveCartItem = (toyId: string) => {
    const nextCart = cart.filter((item) => item.figurine.id !== toyId);
    persistCart(nextCart);
  };

  // Clear all cart contents upon successful verified checkout
  const handleClearCart = () => {
    persistCart([]);
  };

  // Filter the figurine list according to Search String & Active Filter Chips
  const filteredToys = toys.filter((toy) => {
    const matchesSearch =
      toy.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      toy.tagline.toLowerCase().includes(searchTerm.toLowerCase()) ||
      toy.designer.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesRarity = selectedRarityFilter === 'ALL' || toy.rarity.toUpperCase() === selectedRarityFilter;

    return matchesSearch && matchesRarity;
  });

  // Ensure activeIndex doesn't overshoot when filters shrink list size
  const verifiedActiveIndex = activeIndex >= filteredToys.length ? 0 : activeIndex;
  const activeToy = filteredToys[verifiedActiveIndex];

  // Total items currently in cart
  const cartTotalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Generate simple dynamic metrics info for secondary layouts
  const totalInStock = toys.reduce((acc, t) => acc + t.stock, 0);
  const epicCollectiblesCount = toys.filter((t) => t.rarity === 'Epic' || t.rarity === 'Legendary').length;

  return (
    <div id="toonhub_root_canvas" className="min-h-screen relative overflow-hidden bg-[#121212] flex flex-col justify-between">
      
      {/* Immersive reactive backdrop shadow. Changes color dynamically based on selection! */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[650px] h-[320px] sm:h-[650px] rounded-full blur-[140px] pointer-events-none transition-all duration-[1200ms] ease-out z-0 opacity-[0.22]"
        style={{
          backgroundColor: activeToy?.themeColor || '#f36494',
        }}
      />

      {/* Top Header */}
      <Header
        cartCount={cartTotalItems}
        onOpenCart={() => setIsCartOpen(true)}
        searchTerm={searchTerm}
        onSearchChange={(val) => {
          setSearchTerm(val);
          setActiveIndex(0); // Reset index on filter searches
        }}
        brandTheme={brandTheme}
        onToggleBrand={handleToggleBrand}
        totalCollections={toys.length}
      />

      {/* Interactive Main Showcase Floor Grid */}
      <main className="flex-1 relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 py-4 flex flex-col justify-start">
        
        {/* Dynamic Filter bar and collections summary stats */}
        <div className="w-full flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-white/5 pb-4 mb-2">
          {/* Active Filter categories */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-mono text-neutral-500 uppercase mr-2 block">
              CATALOG RARITY:
            </span>
            {['ALL', 'LEGENDARY', 'EPIC', 'COMMON'].map((rarity) => (
              <button
                key={rarity}
                id={`filter_${rarity.toLowerCase()}_btn`}
                onClick={() => {
                  setSelectedRarityFilter(rarity);
                  setActiveIndex(0);
                }}
                className={`px-3 py-1 text-[10px] font-mono rounded tracking-widest cursor-pointer transition-all ${
                  selectedRarityFilter === rarity
                    ? 'bg-white text-neutral-950 font-bold shadow-md'
                    : 'bg-neutral-900 text-neutral-400 hover:text-white border border-white/5'
                }`}
              >
                {rarity}
              </button>
            ))}
          </div>

          {/* Core platform health ticker indicator */}
          <div className="flex items-center gap-4 text-xs font-mono text-neutral-400">
            <div className="hidden sm:flex items-center gap-1.5 bg-neutral-900/60 border border-white/5 px-3 py-1 rounded">
              <Layers className="w-3.5 h-3.5 text-[#77dc7a]" />
              <span>{totalInStock} UNITS ALLOCATED</span>
            </div>
            <div className="flex items-center gap-1.5 bg-neutral-900/60 border border-white/5 px-3 py-1 rounded">
              <Sparkles className="w-3.5 h-3.5 text-[#ffb1c5]" />
              <span>{epicCollectiblesCount} ELITE EDITION</span>
            </div>
          </div>
        </div>

        {/* The Carousel Platform Showcase centerpiece */}
        <FigurineCarousel
          items={filteredToys}
          activeIndex={verifiedActiveIndex}
          onSetActive={setActiveIndex}
        />

        {/* Detailed Spec Sheets & Community Feedback Forms */}
        <AnimatePresence mode="wait">
          {activeToy ? (
            <motion.div
              key={activeToy.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <FigurineDetail
                toy={activeToy}
                onAddToCart={handleAddToCart}
                onAddReview={handleAddReview}
                isFavorited={favoritedToyIds.includes(activeToy.id)}
                onToggleFavorite={() => handleToggleFavorite(activeToy.id)}
              />
            </motion.div>
          ) : (
            <div className="w-full text-center py-10 font-mono text-xs text-neutral-600">
              Select or search for figurines above to view specifications...
            </div>
          )}
        </AnimatePresence>

      </main>

      {/* Complete Interactive Shopping Drawer overlay panel */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
      />

      {/* Immersive Tactile Floor Footer panel */}
      <footer className="relative z-15 w-full bg-neutral-950/80 border-t border-white/5 py-6 px-6 text-center font-mono">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-emerald-400" />
            <span>AUTHENTIC TOONHUB LICENSED RELEASES ONLY // SSL ENCRYPTED</span>
          </div>

          <div className="flex gap-4">
            <span className="text-neutral-500 hover:text-neutral-300 cursor-pointer">PRIVACY RULES</span>
            <span className="text-neutral-500 hover:text-neutral-300 cursor-pointer">COLLECTOR TERMS</span>
            <span className="text-[#f36494] font-bold">UTC: 2026-06-05</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
