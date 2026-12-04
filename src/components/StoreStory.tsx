import { Award, BadgeIndianRupee, CheckCircle2, Store } from 'lucide-react';
import { SHOWROOM_IMAGE } from '../data/products';
import { ResilientImage } from './ResilientImage';

const VALUE_PILLARS = [
  {
    icon: CheckCircle2,
    title: 'Genuine Brands',
    description:
      '100% authentic bed and bath linen sourced directly from Welspun, Trident, and Spaces.',
  },
  {
    icon: Award,
    title: 'Premium Quality',
    description:
      'Breathable combed cotton, skin-safe dyes, and enduring weaves crafted for daily comfort.',
  },
  {
    icon: BadgeIndianRupee,
    title: 'Fair Store Pricing',
    description:
      'Honest everyday pricing with seasonal store offers at our Vikhroli East showroom.',
  },
  {
    icon: Store,
    title: 'Touch & Feel in Store',
    description:
      'Experience fabric weight, thread softness, and colour tones in person before you buy.',
  },
];

export function StoreStory() {
  return (
    <>
      {/* Value Pillars Strip */}
      <section className="bg-[#F3EFE9] py-16 md:py-20 border-y border-[#E8E2D9]">
        <div className="max-w-[1200px] w-[92%] mx-auto">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2
              className="font-display font-semibold text-[#2C2A26]"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)', textWrap: 'balance' }}
            >
              Why Shop at AAVRAN
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUE_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-xl p-6 border border-[#E8E2D9] text-left"
                >
                  <Icon className="w-6 h-6 text-[#8B5E3C] mb-4" strokeWidth={1.6} />
                  <h3 className="font-display text-lg font-semibold text-[#2C2A26] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#6B6560] leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section — Balanced 2-Column Split */}
      <section id="about" className="bg-[#FAF8F5] py-20 md:py-24">
        <div className="max-w-[1200px] w-[92%] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          <div className="flex flex-col justify-center py-2">
            <p className="text-sm font-medium text-[#8B5E3C] tracking-wide mb-3">
              आवरण — A covering of comfort
            </p>
            <h2
              className="font-display font-semibold text-[#2C2A26] mb-5"
              style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)', textWrap: 'balance' }}
            >
              About AAVRAN
            </h2>
            <p className="text-[#6B6560] text-base leading-relaxed mb-4">
              AAVRAN is a dedicated Bed &amp; Bath Linen store bringing tactile, long-lasting home textiles to modern Indian households. From crisp super-king cotton bedsheets to absorbent terry towels and anti-skid bath mats, every piece is chosen for comfort, durability, and quiet elegance.
            </p>
            <p className="text-[#6B6560] text-base leading-relaxed mb-6">
              Situated in the heart of Kannamwar Nagar, Vikhroli East, Mumbai, our showroom welcomes you to compare weaves, check shades in natural light, and find the right fit for your home.
            </p>
            <div className="pt-4 border-t border-[#E8E2D9] flex flex-wrap items-center justify-between gap-4 text-sm">
              <span className="text-[#2C2A26]">
                <strong className="font-semibold">Proprietor:</strong> Nihal N Mansuri
              </span>
              <span className="text-[#6B6560]">Vikhroli (East), Mumbai</span>
            </div>
          </div>

          <div className="rounded-xl overflow-hidden border border-[#E8E2D9] min-h-[340px] lg:h-full bg-[#F3EFE9]">
            <ResilientImage
              src={SHOWROOM_IMAGE}
              alt="Inside the AAVRAN bed and bath linen showroom in Vikhroli East, Mumbai"
              className="w-full h-full object-cover"
              fallbackLabel="AAVRAN Showroom"
            />
          </div>
        </div>
      </section>
    </>
  );
}
