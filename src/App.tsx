import { useState, useEffect, useMemo } from 'react';
import { Search, ShoppingBag, X, ArrowRight, Watch, Menu, Check } from 'lucide-react';
import {
  WATCH_PRODUCTS,
  WATCH_CATEGORIES,
  HERO_WATCH_IMAGE,
  WatchProduct,
} from './data/watches';
import { WatchImage } from './components/WatchImage';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { WatchDetailModal } from './components/WatchDetailModal';
import { ProductFinderChat } from './components/ProductFinderChat';
import { WHATSAPP_DISPLAY_NUMBER, buildWhatsAppUrl } from './utils/whatsapp';

const CART_STORAGE_KEY = 'chrono_luxe_cart_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as { id: number; quantity: number }[];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((entry) => {
        const product = WATCH_PRODUCTS.find((w) => w.id === entry.id);
        if (!product || typeof entry.quantity !== 'number' || entry.quantity < 1) return null;
        return { product, quantity: entry.quantity };
      })
      .filter((item): item is CartItem => item !== null);
  } catch {
    return [];
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<(typeof WATCH_CATEGORIES)[number]>('All');
  const [menuOpen, setMenuOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(true);
  const [selectedWatch, setSelectedWatch] = useState<WatchProduct | null>(null);
  const [justAddedId, setJustAddedId] = useState<number | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  useEffect(() => {
    try {
      const compact = cart.map((item) => ({ id: item.product.id, quantity: item.quantity }));
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    if (justAddedId === null) return;
    const timer = window.setTimeout(() => setJustAddedId(null), 1400);
    return () => window.clearTimeout(timer);
  }, [justAddedId]);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return WATCH_PRODUCTS.filter((watch) => {
      const matchesCategory = category === 'All' || watch.category === category;
      const matchesQuery =
        !query ||
        watch.name.toLowerCase().includes(query) ||
        watch.category.toLowerCase().includes(query) ||
        watch.strap.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [category, search]);

  const totalBagCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  function addToCart(product: WatchProduct) {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setJustAddedId(product.id);
  }

  function updateItemQuantity(id: number, delta: number) {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === id
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeItem(id: number) {
    setCart((prev) => prev.filter((item) => item.product.id !== id));
  }

  function clearCart() {
    setCart([]);
  }

  function resetFilters() {
    setSearch('');
    setCategory('All');
  }

  return (
    <div className="min-h-screen bg-[#F6F4EF] text-[#171715] flex flex-col">
      {/* Slim Dismissible Announcement Bar */}
      {bannerVisible && (
        <div className="bg-[#141413] text-[#D4B77B] text-xs py-2 px-6 flex items-center justify-center relative">
          <p className="tracking-wide text-center pr-6">
            Complimentary insured shipping on orders over $300
          </p>
          <button
            onClick={() => setBannerVisible(false)}
            className="absolute right-4 p-1 text-[#A9A396] hover:text-white transition-colors cursor-pointer"
            aria-label="Dismiss shipping announcement"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Top Navigation Bar (Strict 3-Zone Contract) */}
      <header className="sticky top-0 z-30 bg-[#F6F4EF]/95 backdrop-blur-sm border-b border-[#E2DDD3]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between gap-8">
          <div className="flex items-center gap-3 shrink-0">
            <button
              className="md:hidden p-2 -ml-2 text-[#171715] cursor-pointer"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <a
              href="#"
              className="font-display text-xl sm:text-2xl font-semibold tracking-[0.18em] text-[#171715] whitespace-nowrap shrink-0"
            >
              CHRONO <span className="text-[#8A6929]">LUXE</span>
            </a>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#4D4A43]">
            <a href="#" className="hover:text-[#171715] transition-colors whitespace-nowrap shrink-0">
              Home
            </a>
            <a href="#shop" className="hover:text-[#171715] transition-colors whitespace-nowrap shrink-0">
              Collection
            </a>
            <a href="#about" className="hover:text-[#171715] transition-colors whitespace-nowrap shrink-0">
              Craftsmanship
            </a>
            <a href="#contact" className="hover:text-[#171715] transition-colors whitespace-nowrap shrink-0">
              Contact
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              onClick={() => setBagOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#171715] text-[#F6F4EF] text-xs font-medium tracking-wider hover:bg-[#C8A96A] hover:text-[#141413] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              aria-label={`Open shopping bag with ${totalBagCount} items`}
            >
              <ShoppingBag className="w-4 h-4" strokeWidth={1.75} />
              <span className="tabular-nums">Bag ({totalBagCount})</span>
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="md:hidden border-t border-[#E2DDD3] bg-[#F6F4EF] px-6 py-4 flex flex-col gap-3 text-sm font-medium">
            <a href="#" onClick={() => setMenuOpen(false)} className="py-1.5 text-[#171715]">
              Home
            </a>
            <a href="#shop" onClick={() => setMenuOpen(false)} className="py-1.5 text-[#171715]">
              Collection
            </a>
            <a href="#about" onClick={() => setMenuOpen(false)} className="py-1.5 text-[#171715]">
              Craftsmanship
            </a>
            <a href="#contact" onClick={() => setMenuOpen(false)} className="py-1.5 text-[#171715]">
              Contact
            </a>
          </nav>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Showcase */}
        <section className="relative min-h-[560px] lg:min-h-[640px] flex items-center bg-[#141413] text-[#F6F4EF] overflow-hidden">
          {!heroImgFailed ? (
            <img
              src={HERO_WATCH_IMAGE}
              alt="Chrono Luxe mechanical watch in brushed champagne gold on dark basalt stone"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="absolute inset-0 w-full h-full object-cover object-center opacity-70"
            />
          ) : (
            <div
              className="absolute inset-0 bg-gradient-to-br from-[#24221E] via-[#171715] to-[#0D0D0C]"
              aria-hidden="true"
            />
          )}

          <div
            className="absolute inset-0 bg-gradient-to-r from-[#141413] via-[#141413]/75 to-transparent"
            aria-hidden="true"
          />

          <div className="relative w-full max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-24">
            <div className="max-w-xl">
              <p className="text-[#D4B77B] text-xs font-medium tracking-[0.22em] uppercase">
                The Art of Time
              </p>

              <h1
                className="font-display font-normal text-white mt-5 leading-[1.05] text-balance"
                style={{ fontSize: 'clamp(2.75rem, 5vw, 4.5rem)' }}
              >
                Time is your <span className="italic text-[#D4B77B]">Signature.</span>
              </h1>

              <p className="text-[#D8D3C9] text-base md:text-lg leading-7 mt-6 max-w-md">
                Architectural timepieces crafted with sapphire crystal, Swiss-inspired calibres, and enduring character.
              </p>

              <div className="mt-9">
                <a
                  href="#shop"
                  className="inline-flex items-center gap-3 bg-[#C8A96A] text-[#141413] px-7 py-3.5 text-xs font-semibold uppercase tracking-widest hover:bg-[#D8BC82] transition-colors whitespace-nowrap"
                >
                  Explore Collection <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Collection */}
        <section id="shop" className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E2DDD3]">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#8A6929]">
                Our Collection
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium mt-2 text-[#171715] text-balance">
                Discover Your Watch
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Search Box */}
              <div className="relative">
                <Search className="w-4 h-4 text-[#78736A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search models or straps..."
                  aria-label="Search watches"
                  className="w-full sm:w-64 bg-white border border-[#DCD6CB] pl-10 pr-8 py-2.5 text-sm text-[#171715] placeholder:text-[#78736A] outline-none focus:border-[#171715] transition-colors"
                />
                {search && (
                  <button
                    onClick={() => setSearch('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#78736A] hover:text-[#171715] p-1 cursor-pointer"
                    aria-label="Clear search"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Segmented Category Filter Controls */}
              <div
                className="flex items-center gap-1 p-1 bg-[#EAE6DC] overflow-x-auto"
                role="tablist"
                aria-label="Filter watches by category"
              >
                {WATCH_CATEGORIES.map((cat) => {
                  const active = category === cat;
                  return (
                    <button
                      key={cat}
                      role="tab"
                      aria-selected={active}
                      onClick={() => setCategory(cat)}
                      className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#171715] text-[#F6F4EF]'
                          : 'text-[#524E46] hover:text-[#171715]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
              {filteredProducts.map((watch) => {
                const isJustAdded = justAddedId === watch.id;
                return (
                  <article
                    key={watch.id}
                    className="group bg-white border border-[#E5E0D6] flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    <button
                      onClick={() => setSelectedWatch(watch)}
                      className="aspect-[4/3] w-full overflow-hidden bg-[#141413] text-left block cursor-pointer"
                      aria-label={`View details for ${watch.name}`}
                    >
                      <WatchImage
                        watch={watch}
                        className="transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </button>

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-xs text-[#8A6929] font-medium">
                          {watch.category} · {watch.caseSize} · {watch.waterResistance}
                        </p>

                        <div className="flex items-baseline justify-between gap-3 mt-2">
                          <h3 className="font-display text-2xl font-medium text-[#171715]">
                            <button
                              onClick={() => setSelectedWatch(watch)}
                              className="text-left hover:text-[#8A6929] transition-colors cursor-pointer"
                            >
                              {watch.name}
                            </button>
                          </h3>
                          <p className="text-base font-semibold tabular-nums text-[#171715] shrink-0">
                            ${watch.price}
                          </p>
                        </div>

                        <p className="text-xs text-[#5C5850] mt-2 line-clamp-2 leading-5">
                          {watch.movement} · {watch.strap}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-[#F0ECE3] flex items-center gap-2.5">
                        <button
                          onClick={() => addToCart(watch)}
                          className={`flex-1 py-3 px-4 text-xs font-medium uppercase tracking-widest transition-colors flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer ${
                            isJustAdded
                              ? 'bg-[#8A6929] text-white'
                              : 'bg-[#171715] text-[#F6F4EF] hover:bg-[#C8A96A] hover:text-[#141413]'
                          }`}
                        >
                          {isJustAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" /> Added to Bag
                            </>
                          ) : (
                            'Add to Bag'
                          )}
                        </button>

                        <button
                          onClick={() => setSelectedWatch(watch)}
                          className="px-4 py-3 border border-[#DCD6CB] text-xs font-medium text-[#171715] hover:border-[#171715] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Details
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="py-20 text-center border border-[#E2DDD3] bg-white mt-10 px-6">
              <p className="font-display text-2xl text-[#171715]">No matching timepieces</p>
              <p className="text-sm text-[#5C5850] mt-2">
                Adjust your search phrase or switch to another collection category.
              </p>
              <button
                onClick={resetFilters}
                className="mt-6 px-6 py-3 bg-[#171715] text-[#F6F4EF] text-xs uppercase tracking-widest font-medium hover:bg-[#C8A96A] hover:text-[#141413] transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}
        </section>

        {/* Craftsmanship / About Section */}
        <section id="about" className="bg-[#171715] text-[#F6F4EF] py-20 md:py-24 px-6 md:px-12">
          <div className="max-w-5xl mx-auto text-center">
            <Watch className="w-9 h-9 mx-auto text-[#C8A96A]" strokeWidth={1.35} />
            <h2 className="font-display text-3xl sm:text-5xl font-normal mt-5 text-balance">
              Beyond Telling Time
            </h2>
            <p className="text-[#C8C3B8] max-w-2xl mx-auto mt-5 leading-7 text-base">
              Chrono Luxe brings together disciplined case proportions, sapphire clarity, and dependable calibres designed to accompany decades of milestones.
            </p>

            <div className="mt-14 pt-12 border-t border-white/10 grid md:grid-cols-3 gap-10 text-left">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#D4B77B]">01. Movement</p>
                <h3 className="font-display text-2xl mt-2 text-white">Regulated Precision</h3>
                <p className="text-sm text-[#B5B0A4] mt-2 leading-6">
                  Each automatic and chronograph calibre is inspected across multiple positions before leaving our atelier.
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#D4B77B]">02. Materials</p>
                <h3 className="font-display text-2xl mt-2 text-white">Sapphire &amp; 316L Steel</h3>
                <p className="text-sm text-[#B5B0A4] mt-2 leading-6">
                  Scratch-resistant sapphire crystal and surgical-grade steel preserve clean lines through everyday wear.
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#D4B77B]">03. Service</p>
                <h3 className="font-display text-2xl mt-2 text-white">Five-Year Warranty</h3>
                <p className="text-sm text-[#B5B0A4] mt-2 leading-6">
                  Every timepiece ships insured with a numbered warranty card and complimentary strap sizing support.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="contact" className="bg-[#0E0E0D] text-[#F6F4EF] border-t border-white/10 px-6 md:px-12 py-14">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-10">
          <div>
            <p className="font-display text-2xl tracking-[0.18em] font-semibold">
              CHRONO <span className="text-[#C8A96A]">LUXE</span>
            </p>
            <p className="text-sm text-[#A9A396] mt-3 max-w-sm leading-6">
              Fine wristwatches crafted for daily precision and formal occasions.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-8 sm:gap-14 text-sm">
            <div>
              <p className="text-xs uppercase tracking-widest text-[#8E897E] mb-3">Boutique</p>
              <ul className="space-y-2 text-[#D8D3C9]">
                <li>
                  <a href="#shop" className="hover:text-[#C8A96A] transition-colors">
                    Collection
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#C8A96A] transition-colors">
                    Craftsmanship
                  </a>
                </li>
                <li>
                  <button
                    onClick={() => setBagOpen(true)}
                    className="hover:text-[#C8A96A] transition-colors cursor-pointer"
                  >
                    Shopping Bag
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs uppercase tracking-widest text-[#8E897E] mb-3">Concierge</p>
              <a
                href={buildWhatsAppUrl('Hello Chrono Luxe, I would like assistance with an order.')}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-[#D4B77B] hover:text-white transition-colors tabular-nums"
              >
                WhatsApp: {WHATSAPP_DISPLAY_NUMBER}
              </a>
              <p className="text-[#D8D3C9] mt-1.5">hello@chronoluxe.example</p>
              <p className="text-[#8E897E] text-xs mt-2">Mon – Fri · 09:00 – 18:00 EST</p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-3 text-xs text-[#8E897E]">
          <p>© 2026 Chrono Luxe. All rights reserved.</p>
          <p>Insured Express Courier Delivery</p>
        </div>
      </footer>

      {/* Interactive Modals & Drawers */}
      <WatchDetailModal
        watch={selectedWatch}
        onClose={() => setSelectedWatch(null)}
        onAddToCart={addToCart}
        justAddedId={justAddedId}
      />

      <CartDrawer
        open={bagOpen}
        items={cart}
        onClose={() => setBagOpen(false)}
        onUpdateQty={updateItemQuantity}
        onRemoveItem={removeItem}
        onClearCart={clearCart}
      />

      <ProductFinderChat
        onSelectWatch={(watch) => setSelectedWatch(watch)}
        onAddToCart={addToCart}
      />
    </div>
  );
}
