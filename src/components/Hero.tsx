import { ArrowRight, MapPin } from 'lucide-react';
import { HERO_IMAGE } from '../data/products';
import { ResilientImage } from './ResilientImage';

export function Hero() {
  return (
    <section
      id="home"
      className="relative mt-16 md:mt-[72px] min-h-[560px] h-[86vh] max-h-[820px] flex items-center overflow-hidden bg-[#2C2A26]"
    >
      <ResilientImage
        src={HERO_IMAGE}
        alt="Serene modern Indian bedroom dressed in AAVRAN ivory and warm sand cotton bedsheets"
        className="absolute inset-0 w-full h-full object-cover"
        fallbackLabel="AAVRAN Bed & Bath Linen"
      />

      {/* Measured contrast scrim for WCAG AA text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#2C2A26]/82 via-[#2C2A26]/52 to-[#2C2A26]/15"
      />

      <div className="relative z-10 max-w-[1200px] w-[92%] mx-auto py-16">
        <div className="max-w-xl text-white">
          <p className="text-xs sm:text-sm font-medium tracking-[0.2em] uppercase text-[#E8D5B7] mb-4">
            Premium Bed &amp; Bath Linen · Vikhroli East, Mumbai
          </p>
          <h1
            className="font-display font-semibold text-white mb-5"
            style={{
              fontSize: 'clamp(2.45rem, 5vw, 4rem)',
              lineHeight: 1.12,
              textWrap: 'balance',
            }}
          >
            For a Beautiful Home
          </h1>
          <p className="text-base sm:text-lg text-white/90 leading-relaxed mb-8 max-w-md">
            Discover breathable cotton bedsheets, plush bath towels, and tactile home textiles curated from Welspun, Trident, and Spaces.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#products"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 min-h-[44px] rounded-full bg-[#8B5E3C] hover:bg-[#6D4A2F] text-white text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Shop Collection</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 min-h-[44px] rounded-full border border-white/80 text-white hover:bg-white hover:text-[#2C2A26] text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <MapPin className="w-4 h-4" strokeWidth={1.8} />
              <span>Visit Our Store</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
