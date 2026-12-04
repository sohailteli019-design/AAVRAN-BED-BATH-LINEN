import { useState } from 'react';
import { ChevronLeft, ChevronRight, Images, X } from 'lucide-react';
import { CollectionItem, COLLECTIONS, ProductCategory } from '../data/products';
import { ResilientImage } from './ResilientImage';

interface CollectionsProps {
  onSelectCategory: (category: ProductCategory) => void;
}

export function Collections({ onSelectCategory }: CollectionsProps) {
  const [slideIndexes, setSlideIndexes] = useState<Record<string, number>>({});
  const [lightboxCollection, setLightboxCollection] = useState<CollectionItem | null>(null);
  const [lightboxPhotoIdx, setLightboxPhotoIdx] = useState(0);

  const handleCardSelect = (category: ProductCategory) => {
    onSelectCategory(category);
    const el = document.getElementById('products');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const stepCardPhoto = (
    e: React.MouseEvent,
    collection: CollectionItem,
    direction: -1 | 1
  ) => {
    e.stopPropagation();
    const total = collection.gallery.length;
    setSlideIndexes((prev) => {
      const current = prev[collection.id] ?? 0;
      const next = (current + direction + total) % total;
      return { ...prev, [collection.id]: next };
    });
  };

  const openGalleryLightbox = (
    e: React.MouseEvent,
    collection: CollectionItem,
    startIndex: number
  ) => {
    e.stopPropagation();
    setLightboxCollection(collection);
    setLightboxPhotoIdx(startIndex);
  };

  return (
    <section id="collections" className="bg-[#F3EFE9] py-20 md:py-24">
      <div className="max-w-[1200px] w-[92%] mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2
            className="font-display font-semibold text-[#2C2A26] mb-2"
            style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)', textWrap: 'balance' }}
          >
            Our Collections
          </h2>
          <p className="text-[#6B6560] text-base">
            Twelve curated collections including headboards, sofas, mattresses, curtains &amp; bed linen — browse up to 9 photos per category
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {COLLECTIONS.map((col) => {
            const activeIndex = slideIndexes[col.id] ?? 0;
            const activePhoto = col.gallery[activeIndex] ?? {
              src: col.image,
              caption: col.title,
            };

            return (
              <div
                key={col.id}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-[#E8E2D9] border border-[#E8E2D9]"
              >
                <button
                  type="button"
                  onClick={() => handleCardSelect(col.id)}
                  aria-label={`Browse ${col.title} collection`}
                  className="w-full h-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E3C] block"
                >
                  <ResilientImage
                    src={activePhoto.src}
                    alt={activePhoto.caption}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    fallbackLabel={col.title}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1E1C19]/85 via-[#1E1C19]/25 to-transparent"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <h3 className="font-display text-lg font-semibold leading-snug mb-0.5">
                      {col.title}
                    </h3>
                    <p className="text-xs tracking-wide text-white/85">
                      {col.subtitle} · {activeIndex + 1}/{col.gallery.length}
                    </p>
                  </div>
                </button>

                {/* Photo Gallery & Switcher Controls */}
                <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
                  {col.gallery.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={(e) => stepCardPhoto(e, col, -1)}
                        aria-label={`Previous photo in ${col.title}`}
                        className="w-8 h-8 rounded-full bg-[#1E1C19]/65 hover:bg-[#1E1C19]/90 text-white flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => stepCardPhoto(e, col, 1)}
                        aria-label={`Next photo in ${col.title}`}
                        className="w-8 h-8 rounded-full bg-[#1E1C19]/65 hover:bg-[#1E1C19]/90 text-white flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={(e) => openGalleryLightbox(e, col, activeIndex)}
                    aria-label={`View all ${col.gallery.length} photos in ${col.title}`}
                    className="w-8 h-8 rounded-full bg-[#1E1C19]/65 hover:bg-[#8B5E3C] text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Images className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Collection Photo Gallery Modal */}
      {lightboxCollection && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C2A26]/70 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="collection-gallery-title"
          onClick={() => setLightboxCollection(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl border border-[#E8E2D9]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E8E2D9]">
              <div>
                <h3
                  id="collection-gallery-title"
                  className="font-display text-xl font-semibold text-[#2C2A26]"
                >
                  {lightboxCollection.title} Gallery
                </h3>
                <p className="text-xs text-[#6B6560]">
                  {lightboxCollection.subtitle} · Photo {lightboxPhotoIdx + 1} of{' '}
                  {lightboxCollection.gallery.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxCollection(null)}
                aria-label="Close gallery"
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#6B6560] hover:bg-[#F3EFE9] hover:text-[#2C2A26] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-[4/3] bg-[#F3EFE9]">
              <ResilientImage
                src={lightboxCollection.gallery[lightboxPhotoIdx].src}
                alt={lightboxCollection.gallery[lightboxPhotoIdx].caption}
                className="w-full h-full object-cover"
                fallbackLabel={lightboxCollection.title}
              />
              {lightboxCollection.gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxPhotoIdx(
                        (idx) =>
                          (idx - 1 + lightboxCollection.gallery.length) %
                          lightboxCollection.gallery.length
                      )
                    }
                    aria-label="Previous gallery photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#2C2A26] shadow-md flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxPhotoIdx(
                        (idx) => (idx + 1) % lightboxCollection.gallery.length
                      )
                    }
                    aria-label="Next gallery photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#2C2A26] shadow-md flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[#2C2A26] mb-2.5">
                  {lightboxCollection.gallery[lightboxPhotoIdx].caption}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {lightboxCollection.gallery.map((photo, idx) => (
                    <button
                      key={photo.src + idx}
                      type="button"
                      onClick={() => setLightboxPhotoIdx(idx)}
                      aria-label={`View photo ${idx + 1}`}
                      className={`w-14 h-10 rounded-md overflow-hidden border-2 cursor-pointer transition-opacity ${
                        idx === lightboxPhotoIdx
                          ? 'border-[#8B5E3C] opacity-100'
                          : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <ResilientImage
                        src={photo.src}
                        alt={photo.caption}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  const target = lightboxCollection.id;
                  setLightboxCollection(null);
                  handleCardSelect(target);
                }}
                className="px-6 py-2.5 min-h-[42px] rounded-full bg-[#8B5E3C] hover:bg-[#6D4A2F] text-white text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                Shop {lightboxCollection.title}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
