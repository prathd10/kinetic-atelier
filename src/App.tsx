import React, { useState, useMemo, useEffect } from 'react';
import { ShoppingBag, Heart, X, Search } from 'lucide-react';
import { PRODUCTS, type Product, type ProductCategory } from './data/products';
import { formatPrice, type CurrencyCode } from './utils/currency';
import { IntroLoader } from './components/IntroLoader';
import { ProductModal } from './components/ProductModal';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { ChatBot } from './components/ChatBot';
import { AboutPage } from './pages/AboutPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import { PRIVACY, TERMS } from './data/legal';
import { MENU_PAGES, hashFor, pageFromHash, type PageView } from './navigation';

const HERO_SLIDES = [
  {
    src: '/hero/hero-1.jpg',
    eyebrow: 'FW26 COLLECTION',
    title: 'WINTER ARCHIVE',
    cta: 'SHOP DROP 01',
  },
  {
    src: '/hero/hero-2.jpg',
    eyebrow: 'ATELIER CRAFT',
    title: 'HEAVYWEIGHT KNITS',
    cta: 'EXPLORE COLLECTION',
  },
  {
    src: '/hero/hero-3.jpg',
    eyebrow: 'ACCESSORIES',
    title: 'STUDIO CAPS',
    cta: 'SHOP NOW',
  },
];

type SortOption = 'FEATURED' | 'PRICE_ASC' | 'PRICE_DESC';

const CATEGORIES: { label: string; value: ProductCategory; count: number }[] = [
  { label: 'ALL', value: 'ALL', count: PRODUCTS.length },
  { label: 'T-SHIRTS', value: 'T-SHIRTS', count: PRODUCTS.filter((p) => p.category === 'T-SHIRTS').length },
  { label: 'BOTTOMS', value: 'BOTTOMS', count: PRODUCTS.filter((p) => p.category === 'BOTTOMS').length },
  { label: 'FOOTWEAR', value: 'FOOTWEAR', count: PRODUCTS.filter((p) => p.category === 'FOOTWEAR').length },
];

const LOOKBOOK_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=85',
    caption: 'LOOK 01 / OVERSIZED JERSEY & TAILORED WOOL (YES, THIS IS A SAMPLE SITE)',
  },
  {
    src: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=85',
    caption: 'LOOK 02 / MONOLITH OUTERWEAR & CARGO',
  },
  {
    src: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1400&q=85',
    caption: 'LOOK 03 / STUDIO ARCHIVE SILHOUETTE',
  },
  {
    src: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=85',
    caption: 'LOOK 04 / PASTEL PIGMENT-DYED CAPSULE',
  },
  {
    src: 'https://images.unsplash.com/photo-1483985988655-719372d3522b?auto=format&fit=crop&w=1400&q=85',
    caption: 'LOOK 05 / EDITORIAL STREETWEAR (BUILT TO IMPRESS YOU)',
  },
  {
    src: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1400&q=85',
    caption: 'LOOK 06 / MILAN SHOWROOM ARCHIVE',
  },
];

export function App() {
  const [introDone, setIntroDone] = useState(false);
  const [page, setPage] = useState<PageView>(pageFromHash);
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('ALL');
  const [sortBy, setSortBy] = useState<SortOption>('FEATURED');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [heroSlide, setHeroSlide] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.colors.some((c) => c.name.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  // Keep the page in sync with the URL hash so pages are linkable and Back works.
  useEffect(() => {
    const onHashChange = () => {
      setPage(pageFromHash());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll('.reveal-section');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [page, activeCategory]);

  const navigateTo = (nextPage: PageView) => {
    if (nextPage === page) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (nextPage === 'HOME') {
      history.pushState(null, '', window.location.pathname + window.location.search);
      setPage('HOME');
      window.scrollTo({ top: 0 });
    } else {
      window.location.hash = hashFor(nextPage);
    }
  };

  const filteredProducts = useMemo(() => {
    const base =
      activeCategory === 'ALL'
        ? [...PRODUCTS]
        : PRODUCTS.filter((p) => p.category === activeCategory);
    if (sortBy === 'PRICE_ASC') return base.sort((a, b) => a.price - b.price);
    if (sortBy === 'PRICE_DESC') return base.sort((a, b) => b.price - a.price);
    return base;
  }, [activeCategory, sortBy]);

  const toggleWishlist = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const exists = wishlist.includes(id);
    setWishlist((prev) => (exists ? prev.filter((item) => item !== id) : [...prev, id]));
    showToast(exists ? 'REMOVED FROM WISHLIST' : 'SAVED TO WISHLIST');
  };

  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlist.includes(p.id)),
    [wishlist]
  );

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (product: Product, size: string, colorName: string) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (i) => i.product.id === product.id && i.size === size && i.colorName === colorName
      );
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: updated[existingIdx].quantity + 1,
        };
        return updated;
      }
      return [...prev, { product, size, colorName, quantity: 1 }];
    });
    showToast(`ADDED TO BAG: ${product.name}`);
  };

  const handleUpdateQty = (index: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item, idx) => (idx === index ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemove = (index: number) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 3000);
  };

  const isTransparentHeader = page === 'HOME' && !scrolled;

  const renderProductGrid = () => (
    <div className="mt-8 md:mt-10 grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-3 gap-y-8 md:gap-x-5 md:gap-y-12">
      {filteredProducts.map((product) => (
        <article
          key={product.id}
          onClick={() => setSelectedProduct(product)}
          className="group cursor-pointer flex flex-col"
        >
          <div className="relative aspect-[3/4] w-full bg-[#ECECEC] overflow-hidden border border-[#E5E5E5]">
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <img
              src={product.hoverImage}
              alt={`${product.name} alternate`}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            />

            <button
              type="button"
              onClick={(e) => toggleWishlist(e, product.id)}
              aria-label="Toggle wishlist"
              className="absolute top-3 right-3 z-10 w-8 h-8 bg-[#FAFAFA]/90 text-[#0A0A0A] flex items-center justify-center hover:bg-[#FAFAFA] transition-colors cursor-pointer"
            >
              <Heart
                className={`w-4 h-4 ${wishlist.includes(product.id) ? 'fill-[#0A0A0A]' : ''}`}
              />
            </button>
          </div>

          <div className="mt-3.5 flex items-start justify-between gap-3">
            <h3 className="font-ui text-[13px] font-bold uppercase tracking-wide group-hover:underline">
              {product.name}
            </h3>
            <span className="font-body text-sm font-semibold tabular-nums shrink-0">
              {formatPrice(product.price, currency)}
            </span>
          </div>

          <div className="mt-2.5 flex items-center gap-1.5">
            {product.colors.map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="w-3.5 h-3.5 border border-[#D4D4D4]"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </article>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#0A0A0A]">
      {!introDone && <IntroLoader onComplete={() => setIntroDone(true)} />}

      {/* Sticky Minimal Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-30 transition-colors duration-300 ${
          isTransparentHeader
            ? 'bg-transparent border-b border-transparent text-[#FAFAFA]'
            : 'bg-[#FAFAFA]/95 backdrop-blur-md border-b border-[#E5E5E5] text-[#0A0A0A]'
        }`}
      >
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 h-20 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigateTo('HOME')}
            className="font-display text-[13px] sm:text-base md:text-xl font-extrabold tracking-tight uppercase whitespace-nowrap cursor-pointer"
          >
            KINETIC ATELIER
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
            className={`shrink-0 flex items-center gap-3 md:gap-4 text-[11px] md:text-sm font-medium uppercase tracking-[0.25em] md:tracking-[0.3em] transition-opacity hover:opacity-70 cursor-pointer ${
              isTransparentHeader ? 'text-[#FAFAFA]' : 'text-[#0A0A0A]'
            }`}
          >
            <span>MENU</span>
            <span className="flex flex-col gap-1.5 md:gap-2 w-7 md:w-10">
              <span className="block h-[2px] w-full bg-current" />
              <span className="block h-[2px] w-full bg-current" />
            </span>
          </button>
        </div>
      </header>

      {page === 'HOME' && (
        <>
          {/* Full-Bleed Editorial Hero Carousel */}
          <section id="top" className="relative h-[100lvh] min-h-[560px] w-full overflow-hidden bg-[#0A0A0A]">
            {HERO_SLIDES.map((slide, idx) => (
              <img
                key={slide.src}
                src={slide.src}
                alt={slide.title}
                className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${
                  idx === heroSlide ? 'opacity-100 animate-hero-zoom' : 'opacity-0 pointer-events-none'
                }`}
              />
            ))}
            <div className="absolute inset-0 bg-[#0A0A0A]/30 md:bg-transparent md:bg-gradient-to-r md:from-[#0A0A0A]/55 md:via-[#0A0A0A]/15 md:to-transparent" />

            <div className="relative z-10 h-full max-w-[1600px] mx-auto px-6 md:px-12 pt-20 pb-[calc(100lvh-100svh)] flex flex-col items-start justify-center text-left text-[#FAFAFA]">
              <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#E5E5E5] mb-4">
                {HERO_SLIDES[heroSlide].eyebrow}
              </p>

              <h1 className="font-display text-[clamp(1.5rem,7vw,7.5rem)] font-extrabold uppercase tracking-tighter leading-[0.95] max-w-5xl">
                {HERO_SLIDES[heroSlide].title}
              </h1>

              <button
                type="button"
                onClick={() => navigateTo('COLLECTION')}
                className="mt-8 px-8 py-4 bg-transparent border border-[#FAFAFA] text-[#FAFAFA] font-mono text-xs uppercase tracking-[0.2em] hover:bg-[#FAFAFA] hover:text-[#0A0A0A] transition-colors inline-flex items-center cursor-pointer"
              >
                <span>{HERO_SLIDES[heroSlide].cta}</span>
              </button>
            </div>

            {/* Slide Indicators */}
            <div className="absolute bottom-[calc(100lvh-100svh+2rem)] left-1/2 -translate-x-1/2 z-10 flex items-center gap-2.5">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => setHeroSlide(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-1.5 transition-all cursor-pointer ${
                    idx === heroSlide ? 'w-8 bg-[#FAFAFA]' : 'w-2 bg-[#FAFAFA]/40 hover:bg-[#FAFAFA]/70'
                  }`}
                />
              ))}
            </div>
          </section>

          {/* Editorial Category Trio */}
          <section className="max-w-[1600px] mx-auto px-5 md:px-10 pt-16 md:pt-24">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  title: 'HEAVYWEIGHT JERSEY',
                  subtitle: '320GSM ORGANIC COTTON',
                  cat: 'T-SHIRTS' as ProductCategory,
                  img: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1000&q=85',
                },
                {
                  title: 'TAILORED VOLUME',
                  subtitle: 'WOOL & JAPANESE NYLON',
                  cat: 'BOTTOMS' as ProductCategory,
                  img: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=1000&q=85',
                },
                {
                  title: 'SCULPTED FOOTWEAR',
                  subtitle: 'ITALIAN CALFSKIN',
                  cat: 'FOOTWEAR' as ProductCategory,
                  img: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=85',
                },
              ].map((block) => (
                <div
                  key={block.title}
                  onClick={() => {
                    setActiveCategory(block.cat);
                    navigateTo('COLLECTION');
                  }}
                  className="group relative aspect-[4/5] bg-[#141414] overflow-hidden cursor-pointer border border-[#E5E5E5]"
                >
                  <img
                    src={block.img}
                    alt={block.title}
                    className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-[#FAFAFA]">
                    <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-[#D4D4D4]">
                      {block.subtitle}
                    </p>
                    <div className="mt-1">
                      <h3 className="font-display text-xl font-extrabold uppercase tracking-tight">
                        {block.title}
                      </h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Collection Section */}
          <section id="collection" className="max-w-[1600px] mx-auto px-5 md:px-10 py-16 md:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E5E5E5]">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#666666] mb-2">
                  CATALOG
                </p>
                <h2 className="font-display text-[clamp(1.5rem,7.5vw,1.875rem)] md:text-5xl font-extrabold uppercase tracking-tight">
                  THE COLLECTION
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-6">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                  {CATEGORIES.map((cat) => {
                    const active = activeCategory === cat.value;
                    return (
                      <button
                        key={cat.value}
                        type="button"
                        onClick={() => setActiveCategory(cat.value)}
                        className={`pb-2 text-[11px] font-mono uppercase tracking-widest border-b-2 transition-colors cursor-pointer ${
                          active
                            ? 'border-[#0A0A0A] text-[#0A0A0A] font-medium'
                            : 'border-transparent text-[#737373] hover:text-[#0A0A0A]'
                        }`}
                      >
                        {cat.label} ({cat.count})
                      </button>
                    );
                  })}
                </div>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label="Sort products"
                  className="bg-transparent border border-[#D4D4D4] px-3 py-2 text-[11px] font-mono uppercase tracking-widest text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A] cursor-pointer"
                >
                  <option value="FEATURED">SORT: FEATURED</option>
                  <option value="PRICE_ASC">PRICE: LOW TO HIGH</option>
                  <option value="PRICE_DESC">PRICE: HIGH TO LOW</option>
                </select>
              </div>
            </div>

            {renderProductGrid()}
          </section>

          {/* Editorial Lookbook Split */}
          <section id="lookbook" className="border-t border-[#E5E5E5] grid grid-cols-1 lg:grid-cols-2">
            <div className="relative lg:min-h-[640px] bg-[#141414] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=85"
                alt="Editorial Lookbook"
                className="block w-full h-auto lg:absolute lg:inset-0 lg:h-full lg:object-cover"
              />
            </div>
            <div
              id="studio"
              className="p-8 md:p-16 lg:p-24 flex flex-col justify-between bg-[#ECEBE6] text-[#0A0A0A]"
            >
              <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#555555]">
                ATELIER PHILOSOPHY
              </span>

              <div className="my-12">
                <h2 className="font-display text-[clamp(1.5rem,7.5vw,2.25rem)] md:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-[0.95]">
                  ENGINEERED FOR PRESENCE.
                </h2>
                <p className="mt-6 text-sm md:text-base text-[#333333] max-w-md leading-relaxed">
                  Every silhouette is developed in our Milan and Tokyo studios using 320GSM organic
                  cotton, Japanese technical nylon, and full-grain Italian calfskin.
                </p>
              </div>

              <button
                type="button"
                onClick={() => navigateTo('LOOKBOOK')}
                className="self-start px-7 py-4 bg-[#0A0A0A] text-[#FAFAFA] font-mono text-xs uppercase tracking-[0.2em] hover:bg-[#262626] transition-colors inline-flex items-center cursor-pointer"
              >
                <span>EXPLORE LOOKBOOK</span>
              </button>
            </div>
          </section>

          {/* Craftsmanship Trio */}
          <section className="max-w-[1600px] mx-auto px-5 md:px-10 py-16 md:py-24 border-t border-[#E5E5E5]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {[
                {
                  num: '01',
                  title: 'HEAVYWEIGHT FABRICS',
                  desc: 'Custom-milled 300 to 340GSM organic cotton jersey and Italian wool blends engineered to hold architectural structure.',
                },
                {
                  num: '02',
                  title: 'SMALL-BATCH PRODUCTION',
                  desc: 'Produced in limited runs across family-owned ateliers in Portugal and northern Italy.',
                },
                {
                  num: '03',
                  title: 'GLOBAL EXPRESS',
                  desc: 'Complimentary express courier delivery on all orders above $300 with 14-day returns.',
                },
              ].map((item) => (
                <div key={item.num} className="border-t border-[#0A0A0A] pt-6">
                  <span className="text-[11px] font-mono text-[#666666]">{item.num}</span>
                  <h3 className="mt-2 font-display text-lg font-extrabold uppercase tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#444444] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Featured Drop Spotlight */}
          <section className="border-t border-[#E5E5E5] grid grid-cols-1 lg:grid-cols-2">
            <div className="p-8 md:p-16 lg:p-24 flex flex-col justify-between bg-[#FAFAFA]">
              <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#666666]">
                SPOTLIGHT / KA-11
              </span>
              <div className="my-12">
                <h2 className="font-display text-[clamp(1.5rem,7.5vw,2.25rem)] md:text-5xl font-extrabold uppercase tracking-tight leading-[0.95]">
                  FOOT-DRAWN ARCHIVE TEE
                </h2>
                <p className="mt-6 text-sm md:text-base text-[#444444] max-w-md leading-relaxed">
                  340GSM heavyweight cobalt blue jersey featuring original puff-printed front and
                  back artwork in a boxy oversized block.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProduct(PRODUCTS[0])}
                className="self-start px-7 py-4 bg-[#0A0A0A] text-[#FAFAFA] font-mono text-xs uppercase tracking-[0.2em] hover:bg-[#262626] transition-colors inline-flex items-center cursor-pointer"
              >
                <span>VIEW PIECE</span>
              </button>
            </div>
            <div className="grid grid-cols-2 bg-[#ECECEC]">
              <img
                src="/models/tshirt-front.jpg"
                alt="Foot-Drawn Archive Tee Front"
                className="w-full h-full object-cover"
              />
              <img
                src="/models/tshirt-back.jpg"
                alt="Foot-Drawn Archive Tee Back"
                className="w-full h-full object-cover border-l border-[#E5E5E5]"
              />
            </div>
          </section>

          {/* Global Stockists Strip */}
          <section className="max-w-[1600px] mx-auto px-5 md:px-10 py-14 border-t border-[#E5E5E5]">
            <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#666666] mb-8">
              SELECTED STOCKISTS
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {['DOVER STREET MARKET', 'SSENSE', 'END. CLOTHING', 'ANTONIOLI'].map((partner) => (
                <div
                  key={partner}
                  className="py-5 border-t border-[#D4D4D4] font-display text-sm md:text-base font-bold uppercase tracking-tight"
                >
                  {partner}
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {page === 'COLLECTION' && (
        <section className="max-w-[1600px] mx-auto px-5 md:px-10 pt-28 pb-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E5E5E5]">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#666666] mb-2">
                FW26 ARCHIVE
              </p>
              <h1 className="font-display text-[clamp(1.5rem,8vw,2.25rem)] md:text-6xl font-extrabold uppercase tracking-tight">
                ALL PIECES
              </h1>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat.value;
                return (
                  <button
                    key={cat.value}
                    type="button"
                    onClick={() => setActiveCategory(cat.value)}
                    className={`px-4 py-2.5 text-[11px] font-mono uppercase tracking-widest border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0A0A0A] text-[#FAFAFA] border-[#0A0A0A]'
                        : 'bg-transparent text-[#0A0A0A] border-[#D4D4D4] hover:border-[#0A0A0A]'
                    }`}
                  >
                    {cat.label} ({cat.count})
                  </button>
                );
              })}
            </div>
          </div>

          {renderProductGrid()}
        </section>
      )}

      {page === 'LOOKBOOK' && (
        <section className="max-w-[1600px] mx-auto px-5 md:px-10 pt-28 pb-24">
          <div className="pb-8 border-b border-[#E5E5E5]">
            <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#666666] mb-2">
              CAMPAIGN FW26
            </p>
            <h1 className="font-display text-[clamp(1.5rem,8vw,2.25rem)] md:text-6xl font-extrabold uppercase tracking-tight">
              EDITORIAL LOOKBOOK
            </h1>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {LOOKBOOK_IMAGES.map((item) => (
              <div key={item.caption} className="group">
                <div className="aspect-[4/5] bg-[#ECECEC] overflow-hidden border border-[#E5E5E5]">
                  <img
                    src={item.src}
                    alt={item.caption}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p className="mt-3 text-[11px] font-mono uppercase tracking-widest text-[#555555]">
                  {item.caption}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {page === 'JOURNAL' && (
        <section className="max-w-[1600px] mx-auto px-5 md:px-10 pt-28 pb-24">
          <div className="pb-8 border-b border-[#E5E5E5]">
            <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#666666] mb-2">
              EDITORIAL NOTES
            </p>
            <h1 className="font-display text-[clamp(1.5rem,8vw,2.25rem)] md:text-6xl font-extrabold uppercase tracking-tight">
              JOURNAL
            </h1>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                date: 'NOV 2026',
                title: 'ON 340GSM JERSEY & BOXY PROPORTION',
                excerpt:
                  'Why fabric weight and dropped shoulder geometry define the silhouette of Drop 01—and why you should probably hire us to build your actual store.',
                img: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1000&q=85',
              },
              {
                date: 'OCT 2026',
                title: 'INSIDE OUR PORTUGUESE KNITTING MILL',
                excerpt:
                  'Full disclosure: we do not own a mill in Portugal. This is a demo site crafted purely to show you what your brand could look like.',
                img: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=1000&q=85',
              },
              {
                date: 'SEP 2026',
                title: 'MILAN / TOKYO: AUTUMN PRESENTATION',
                excerpt:
                  'If you made it all the way to the Journal page, you are clearly doing due diligence. Let us build yours next.',
                img: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=85',
              },
            ].map((post) => (
              <article key={post.title} className="group">
                <div className="aspect-[4/5] bg-[#ECECEC] overflow-hidden border border-[#E5E5E5]">
                  <img
                    src={post.img}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <p className="mt-4 text-[10px] font-mono uppercase tracking-widest text-[#737373]">
                  {post.date}
                </p>
                <h2 className="mt-1 font-display text-lg font-extrabold uppercase tracking-tight">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm text-[#444444] leading-relaxed">{post.excerpt}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {page === 'ABOUT' && <AboutPage onNavigate={navigateTo} />}
      {page === 'GALLERY' && <GalleryPage />}
      {page === 'CONTACT' && <ContactPage />}
      {page === 'PRIVACY' && <LegalPage doc={PRIVACY} onNavigate={navigateTo} />}
      {page === 'TERMS' && <LegalPage doc={TERMS} onNavigate={navigateTo} />}

      {/* Client Inquiry Banner */}
      <section className="bg-[#ECEBE6] text-[#0A0A0A] px-5 md:px-10 py-14 border-t border-[#E5E5E5]">
        <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#666666] mb-2">
              DEMO STOREFRONT
            </p>
            <h2 className="font-display text-2xl md:text-4xl font-extrabold uppercase tracking-tight">
              LIKE WHAT YOU SEE? LET&apos;S BUILD YOURS.
            </h2>
          </div>
          <a
            href="mailto:hello@kineticatelier.studio?subject=Website%20Inquiry"
            className="self-start md:self-center px-8 py-4 bg-[#0A0A0A] text-[#FAFAFA] font-mono text-xs uppercase tracking-[0.2em] hover:bg-[#262626] transition-colors"
          >
            BOOK A SIMILAR SITE
          </a>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="bg-[#0A0A0A] text-[#FAFAFA] px-5 md:px-10 py-16 border-t border-[#262626]">
        <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#262626]">
          <div className="md:col-span-5">
            <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight">
              KINETIC ATELIER
            </h3>
            <p className="mt-3 text-xs font-mono uppercase tracking-widest text-[#888888] max-w-sm">
              ARCHITECTURAL STREETWEAR &amp; TAILORED ESSENTIALS.
            </p>
          </div>

          <div className="md:col-span-7">
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#888888] mb-3">
              PRIVATE ACCESS
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ENTER YOUR EMAIL"
                required
                className="flex-1 bg-[#141414] border border-[#333333] px-4 py-3.5 text-xs font-mono text-[#FAFAFA] placeholder:text-[#666666] focus:outline-none focus:border-[#FAFAFA]"
              />
              <button
                type="submit"
                className="px-8 py-3.5 bg-[#FAFAFA] text-[#0A0A0A] font-mono text-xs uppercase tracking-[0.2em] hover:bg-[#E5E5E5] transition-colors cursor-pointer"
              >
                {subscribed ? 'REGISTERED' : 'JOIN'}
              </button>
            </form>
          </div>
        </div>

        <div className="font-body max-w-[1600px] mx-auto py-12 grid grid-cols-2 md:grid-cols-3 gap-10 border-b border-[#262626]">
          {[
            { title: 'Shop', links: [['Collection', 'COLLECTION'], ['Lookbook', 'LOOKBOOK'], ['Gallery', 'GALLERY']] },
            { title: 'Company', links: [['About us', 'ABOUT'], ['Journal', 'JOURNAL'], ['Contact', 'CONTACT']] },
            { title: 'Legal', links: [['Privacy policy', 'PRIVACY'], ['Terms & conditions', 'TERMS']] },
          ].map((col) => (
            <div key={col.title}>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#737373]">{col.title}</p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map(([label, target]) => (
                  <li key={target}>
                    <button
                      type="button"
                      onClick={() => navigateTo(target as PageView)}
                      className="text-[15px] text-[#D4D4D4] hover:text-white transition-colors cursor-pointer"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="max-w-[1600px] mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono uppercase tracking-widest text-[#666666]">
          <span>© 2026 KINETIC ATELIER. ALL RIGHTS RESERVED.</span>
          <span>MILAN · TOKYO · NEW YORK</span>
          <a
            href="https://www.synexai.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FAFAFA] transition-colors"
          >
            DEVELOPED BY <span className="underline underline-offset-4">SYNEXAI</span>
          </a>
        </div>
      </footer>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#0A0A0A] text-[#FAFAFA] flex flex-col justify-between p-6">
          <div className="flex items-center justify-between">
            <span className="font-display text-lg font-extrabold tracking-tight uppercase">
              KINETIC ATELIER
            </span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="p-2 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              setSearchOpen(true);
            }}
            className="mt-6 flex items-center gap-3 border-b border-[#404040] focus-within:border-[#FAFAFA] pb-3 transition-colors"
          >
            <Search className="w-4 h-4 text-[#888888] shrink-0" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="SEARCH PRODUCTS..."
              aria-label="Search products"
              className="flex-1 min-w-0 bg-transparent text-xs font-mono uppercase tracking-widest text-[#FAFAFA] placeholder:text-[#666666] focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 text-[11px] font-mono uppercase tracking-widest text-[#FAFAFA] hover:opacity-70 cursor-pointer"
            >
              GO
            </button>
          </form>

          <nav className="flex flex-col gap-6 my-auto py-8">
            {MENU_PAGES.map(({ page: item, label }) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  navigateTo(item);
                  setMobileMenuOpen(false);
                }}
                className={`text-left font-display text-3xl font-extrabold uppercase tracking-tight cursor-pointer ${
                  page === item ? 'underline underline-offset-8' : 'opacity-80 hover:opacity-100'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="pt-6 border-t border-[#262626] flex items-center justify-between gap-4 flex-wrap text-xs font-mono uppercase tracking-widest text-[#888888]">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setCartOpen(true);
              }}
              className="flex items-center gap-1.5 text-[#FAFAFA] hover:opacity-70 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              BAG ({totalItems})
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setWishlistOpen(true);
              }}
              className="flex items-center gap-1.5 text-[#FAFAFA] hover:opacity-70 cursor-pointer"
            >
              <Heart className="w-4 h-4" />
              WISHLIST ({wishlist.length})
            </button>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              aria-label="Select currency"
              className="bg-transparent text-xs font-mono uppercase tracking-widest text-[#FAFAFA] focus:outline-none cursor-pointer"
            >
              <option value="USD" className="text-[#0A0A0A]">USD</option>
              <option value="EUR" className="text-[#0A0A0A]">EUR</option>
              <option value="GBP" className="text-[#0A0A0A]">GBP</option>
              <option value="INR" className="text-[#0A0A0A]">INR</option>
            </select>
          </div>
        </div>
      )}

      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          currency={currency}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onSelectProduct={(p) => setSelectedProduct(p)}
        />
      )}

      {introDone && (
        <ChatBot currency={currency} onSelectProduct={(p) => setSelectedProduct(p)} />
      )}

      <CartDrawer
        isOpen={cartOpen}
        items={cart}
        currency={currency}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onClear={() => setCart([])}
      />

      {toast && (
        <div className="fixed top-24 right-6 z-50 bg-[#0A0A0A] text-[#FAFAFA] border border-[#FAFAFA]/20 px-5 py-3 text-[11px] font-mono uppercase tracking-[0.2em] shadow-lg">
          {toast}
        </div>
      )}

      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0A0A0A]/75 backdrop-blur-sm flex items-start justify-center pt-20 p-4"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl bg-[#FAFAFA] border border-[#0A0A0A] p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 pb-4 border-b border-[#E5E5E5]">
              <Search className="w-4 h-4 text-[#666666]" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="SEARCH BY NAME, CATEGORY, OR COLORWAY..."
                className="flex-1 bg-transparent text-xs font-mono uppercase tracking-wider text-[#0A0A0A] placeholder:text-[#888888] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-1 hover:bg-[#ECECEC] cursor-pointer"
                aria-label="Close search"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-4 max-h-[60vh] overflow-y-auto">
              {searchResults.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    setSelectedProduct(product);
                  }}
                  className="text-left group cursor-pointer"
                >
                  <div className="aspect-[3/4] bg-[#ECECEC] overflow-hidden border border-[#E5E5E5]">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <p className="mt-2 font-display text-xs font-bold uppercase truncate">
                    {product.name}
                  </p>
                  <p className="text-[11px] font-mono text-[#666666]">
                    {formatPrice(product.price, currency)}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {wishlistOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0A0A0A]/60 backdrop-blur-xs flex justify-end"
          onClick={() => setWishlistOpen(false)}
        >
          <div
            className="w-full max-w-md bg-[#FAFAFA] h-full border-l border-[#0A0A0A] flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-[#E5E5E5] flex items-center justify-between">
              <h3 className="font-display text-lg font-extrabold uppercase tracking-wider">
                WISHLIST ({wishlistProducts.length})
              </h3>
              <button
                type="button"
                onClick={() => setWishlistOpen(false)}
                className="p-2 hover:bg-[#ECECEC] transition-colors cursor-pointer"
                aria-label="Close wishlist"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {wishlistProducts.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <p className="font-mono text-xs uppercase tracking-widest text-[#777777]">
                    NO SAVED ITEMS YET
                  </p>
                </div>
              ) : (
                wishlistProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex gap-4 pb-5 border-b border-[#E5E5E5]"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-20 h-24 object-cover bg-[#ECECEC] shrink-0"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-display text-xs font-bold uppercase tracking-wide">
                          {product.name}
                        </h4>
                        <p className="mt-1 font-mono text-xs text-[#666666]">
                          {formatPrice(product.price, currency)}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 mt-3">
                        <button
                          type="button"
                          onClick={() => {
                            setWishlistOpen(false);
                            setSelectedProduct(product);
                          }}
                          className="px-3 py-1.5 bg-[#0A0A0A] text-[#FAFAFA] font-mono text-[10px] uppercase tracking-widest cursor-pointer"
                        >
                          SELECT SIZE
                        </button>
                        <button
                          type="button"
                          onClick={(e) => toggleWishlist(e, product.id)}
                          className="text-[10px] font-mono uppercase tracking-widest text-[#737373] hover:text-[#0A0A0A] cursor-pointer"
                        >
                          REMOVE
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
