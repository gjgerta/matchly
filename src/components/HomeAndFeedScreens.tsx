import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X, Heart, MapPin, ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import { AdItem, CategoryName, UserProfile } from '../types';
import { CATEGORIES } from '../data/initialData';

interface HomeCategoriesScreenProps {
  onSelectCategory: (category: CategoryName) => void;
}

/** Pag. 4 — Home / Categorie */
export const HomeCategoriesScreen: React.FC<HomeCategoriesScreenProps> = ({
  onSelectCategory,
}) => {
  return (
    <div className="flex-1 w-full bg-white flex flex-col px-8 pt-10 pb-28 overflow-y-auto no-scrollbar">
      <div className="text-center mb-10">
        <h1 className="font-display text-[24px] leading-[1.28] font-extrabold tracking-[-0.02em] text-black text-balance">
          Ciao!
          <br />
          Cosa preferisci fare oggi?
        </h1>
      </div>

      <div className="flex flex-col gap-5">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => onSelectCategory(category)}
            className="w-full h-[78px] rounded-[24px] bg-[#DFDFDF] hover:bg-[#D5D5D5] active:scale-[0.98] wireframe-pill-shadow flex items-center px-6 gap-7 transition-all duration-150 cursor-pointer text-left"
          >
            <span className="w-[54px] h-[54px] rounded-full bg-[#7A7A7A] shrink-0" />
            <span className="text-[17px] font-normal text-black tracking-[-0.01em] whitespace-nowrap truncate">
              {category}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

interface FeedScreenProps {
  category: CategoryName;
  ads: AdItem[];
  baseCount: number;
  dismissedCount: number;
  onBack: () => void;
  onDismissAd: (adId: string) => void;
  onLikeAd: (ad: AdItem) => void;
  onOpenAd: (adId: string) => void;
  onRestoreCategory?: () => void;
}

/** Pag. 5 — Feed Annunci */
export const FeedScreen: React.FC<FeedScreenProps> = ({
  category,
  ads,
  baseCount,
  dismissedCount,
  onBack,
  onDismissAd,
  onLikeAd,
  onOpenAd,
  onRestoreCategory,
}) => {
  const [slideMap, setSlideMap] = useState<Record<string, number>>({});
  const displayTotal = Math.max(ads.length, baseCount - dismissedCount);

  return (
    <div className="flex-1 w-full bg-white flex flex-col overflow-hidden">
      {/* Top Sticky Header */}
      <header className="shrink-0 px-4 pt-3 pb-3 flex items-center justify-between gap-2 bg-white z-20">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            aria-label="Torna alle categorie"
            className="w-[42px] h-[42px] rounded-full bg-[#E0E0E0] hover:bg-[#D2D2D2] active:scale-95 wireframe-circle-shadow flex items-center justify-center shrink-0 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 text-black stroke-[2.6]" />
          </button>
          <h1 className="font-display text-[20px] font-extrabold text-black truncate">
            {category}
          </h1>
        </div>
        <span className="text-[12px] text-[#9A9A9A] whitespace-nowrap shrink-0 tabular-nums">
          {displayTotal} risultati
        </span>
      </header>

      {/* Scrollable Feed */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 pt-2 pb-28 flex flex-col gap-4">
        {ads.length === 0 ? (
          <div className="my-12 rounded-2xl bg-[#F2F2F2] p-7 text-center flex flex-col items-center gap-3">
            <p className="font-display text-[17px] font-bold text-[#222222]">
              Nessun altro annuncio in questa categoria
            </p>
            <p className="text-[13px] text-[#7A7A7A]">
              Hai scartato tutti gli annunci mostrati per {category}.
            </p>
            <div className="flex items-center gap-2 mt-2">
              {onRestoreCategory && (
                <button
                  type="button"
                  onClick={onRestoreCategory}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#636363] text-white text-[13px] font-semibold active:scale-95 transition-transform cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Ripristina feed</span>
                </button>
              )}
              <button
                type="button"
                onClick={onBack}
                className="px-4 py-2 rounded-full bg-[#DCDCDC] text-[#222222] text-[13px] font-semibold active:scale-95 transition-transform cursor-pointer"
              >
                Categorie
              </button>
            </div>
          </div>
        ) : (
          ads.map((ad) => {
            const activeSlide = slideMap[ad.id] ?? 2;
            return (
              <article
                key={ad.id}
                onClick={() => onOpenAd(ad.id)}
                className="w-full rounded-[16px] bg-[#E3E3E3] p-2.5 wireframe-card-shadow cursor-pointer active:scale-[0.99] transition-transform"
              >
                {/* Media Placeholder Box */}
                <div className="relative w-full h-[182px] rounded-[11px] bg-[#B3B3B3] overflow-hidden flex flex-col justify-between p-2.5">
                  {/* Small rounded square badge top-left matching Pag. 5 */}
                  <div className="w-[34px] h-[34px] rounded-[9px] bg-[#8C8C8C]" />

                  {ad.hasCustomImage && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <span className="text-[12px] font-medium text-white/90 bg-black/25 px-3 py-1 rounded-full">
                        {ad.imageSourceLabel || 'Immagine caricata'}
                      </span>
                    </div>
                  )}

                  {/* 4 Carousel Dots */}
                  <div
                    className="flex items-center justify-center gap-1.5 pb-0.5 z-10"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {Array.from({ length: ad.slideCount }).map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        aria-label={`Slide ${idx + 1}`}
                        onClick={() =>
                          setSlideMap((prev) => ({ ...prev, [ad.id]: idx }))
                        }
                        className={`w-[8px] h-[8px] rounded-full transition-colors cursor-pointer ${
                          activeSlide === idx ? 'bg-[#7A7A7A]' : 'bg-[#DCDCDC]'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Bottom Info + X / Heart actions */}
                <div className="pt-2.5 pb-1 px-1 flex items-center justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-2.5">
                      <h2 className="font-display text-[17px] font-bold text-black truncate">
                        {ad.title}
                      </h2>
                      <span className="text-[11px] text-[#8E8E8E] whitespace-nowrap shrink-0">
                        {ad.timeAgo}, {ad.location}
                      </span>
                    </div>
                    <p className="text-[13px] text-[#222222] mt-1 truncate">
                      {ad.description}
                    </p>
                  </div>

                  {/* X and Heart circular buttons */}
                  <div
                    className="flex items-center gap-2.5 shrink-0"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      aria-label="Scarta annuncio"
                      onClick={() => onDismissAd(ad.id)}
                      className="w-[38px] h-[38px] rounded-full bg-[#CCCCCC] hover:bg-[#BDBDBD] active:scale-90 flex items-center justify-center transition-all cursor-pointer"
                    >
                      <X className="w-[20px] h-[20px] text-white stroke-[2.4]" />
                    </button>
                    <button
                      type="button"
                      aria-label="Mi piace"
                      onClick={() => onLikeAd(ad)}
                      className="w-[38px] h-[38px] rounded-full bg-[#7A7A7A] hover:bg-[#666666] active:scale-90 flex items-center justify-center transition-all cursor-pointer"
                    >
                      <Heart className="w-[19px] h-[19px] text-white stroke-[2]" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
};

interface AdDetailScreenProps {
  ad: AdItem;
  author: UserProfile;
  currentIndex: number;
  totalCount: number;
  onBack: () => void;
  onPrev: () => void;
  onNext: () => void;
  onDismiss: () => void;
  onLike: () => void;
  onViewProfile: (userId: string) => void;
}

/** Pag. 6 — Ispeziona Annuncio */
export const AdDetailScreen: React.FC<AdDetailScreenProps> = ({
  ad,
  author,
  currentIndex,
  totalCount,
  onBack,
  onPrev,
  onNext,
  onDismiss,
  onLike,
  onViewProfile,
}) => {
  const [activeSlide, setActiveSlide] = useState(2);
  const [expanded, setExpanded] = useState(false);
  const [showLocationPin, setShowLocationPin] = useState(false);

  const canPrev = currentIndex > 0;
  const canNext = currentIndex < totalCount - 1;
  const displayTraits = ad.traits.length > 0 ? ad.traits.slice(0, 3) : ['simpatica', 'tranquilla', 'ordinata'];

  return (
    <div className="flex-1 w-full bg-white flex flex-col overflow-y-auto no-scrollbar pb-10">
      {/* Top Bar: < on left, < > pill on right */}
      <header className="shrink-0 px-4 pt-3 pb-3 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          aria-label="Torna al feed"
          className="w-[44px] h-[44px] rounded-full bg-[#DFDFDF] hover:bg-[#D2D2D2] active:scale-95 wireframe-circle-shadow flex items-center justify-center transition-all cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5 text-black stroke-[2.6]" />
        </button>

        {/* Prev / Next Pill */}
        <div className="h-[44px] px-2 rounded-full bg-[#DFDFDF] wireframe-circle-shadow flex items-center gap-3">
          <button
            type="button"
            onClick={onPrev}
            disabled={!canPrev}
            aria-label="Annuncio precedente"
            className={`w-[36px] h-[36px] rounded-full flex items-center justify-center transition-all ${
              canPrev
                ? 'text-black hover:bg-black/5 active:scale-90 cursor-pointer'
                : 'text-[#A6A6A6] cursor-not-allowed'
            }`}
          >
            <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
          </button>
          <button
            type="button"
            onClick={onNext}
            disabled={!canNext}
            aria-label="Annuncio successivo"
            className={`w-[36px] h-[36px] rounded-full flex items-center justify-center transition-all ${
              canNext
                ? 'text-black hover:bg-black/5 active:scale-90 cursor-pointer'
                : 'text-[#A6A6A6] cursor-not-allowed'
            }`}
          >
            <ChevronRight className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="px-7 flex flex-col">
        {/* Large Hero Media Box */}
        <div className="relative w-full h-[220px] rounded-[20px] bg-[#7A7A7A] overflow-hidden flex items-center justify-center">
          {/* Location Pin Button Top Right */}
          <button
            type="button"
            onClick={() => setShowLocationPin((v) => !v)}
            aria-label="Mostra posizione"
            className="absolute top-3 right-3 w-[32px] h-[32px] rounded-full bg-white/95 shadow flex items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer"
          >
            <MapPin className="w-4 h-4 text-[#222222] stroke-[2.2]" />
          </button>

          {showLocationPin && (
            <div className="absolute top-13 right-3 bg-white/95 text-[#222222] text-[12px] font-medium px-3 py-1.5 rounded-xl shadow-md">
              {ad.location} · Zona centrale
            </div>
          )}

          {ad.hasCustomImage ? (
            <span className="text-[13px] font-medium text-white/90 bg-black/20 px-4 py-1.5 rounded-full">
              {ad.imageSourceLabel || 'Immagine annuncio'} · {activeSlide + 1}/{ad.slideCount}
            </span>
          ) : (
            <span className="text-[12px] text-white/45 select-none">
              Foto {activeSlide + 1} / {ad.slideCount}
            </span>
          )}
        </div>

        {/* Carousel Dots */}
        <div className="flex items-center justify-center gap-2 mt-3.5 mb-3">
          {Array.from({ length: ad.slideCount }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Immagine ${idx + 1}`}
              onClick={() => setActiveSlide(idx)}
              className={`w-[10px] h-[10px] rounded-full transition-colors cursor-pointer ${
                activeSlide === idx ? 'bg-[#7A7A7A]' : 'bg-[#D6D6D6]'
              }`}
            />
          ))}
        </div>

        {/* Centered X and Heart Buttons */}
        <div className="flex items-center justify-center gap-5 mb-4">
          <button
            type="button"
            aria-label="Scarta annuncio"
            onClick={onDismiss}
            className="w-[40px] h-[40px] rounded-full bg-[#D2D2D2] hover:bg-[#C2C2C2] active:scale-90 flex items-center justify-center transition-all cursor-pointer"
          >
            <X className="w-[22px] h-[22px] text-white stroke-[2.4]" />
          </button>
          <button
            type="button"
            aria-label="Mi piace"
            onClick={onLike}
            className="w-[40px] h-[40px] rounded-full bg-[#7A7A7A] hover:bg-[#666666] active:scale-90 flex items-center justify-center transition-all cursor-pointer"
          >
            <Heart className="w-[20px] h-[20px] text-white stroke-[2]" />
          </button>
        </div>

        {/* Title & Time */}
        <h2 className="font-display text-[20px] font-extrabold text-black leading-tight">
          {ad.title}
        </h2>
        <p className="text-[12px] text-[#7A7A7A] mb-2">
          {ad.timeAgo}, {ad.location}
        </p>

        {/* Description Box with Expand Arrow */}
        <div
          onClick={() => setExpanded((e) => !e)}
          className="relative w-full min-h-[76px] rounded-[12px] bg-[#DCDCDC] px-3.5 py-2.5 pb-7 border-b-2 border-[#BDBDBD] cursor-pointer transition-all"
        >
          <p className="text-[14px] text-[#222222] leading-snug">
            {expanded ? ad.fullDescription : ad.description}
          </p>
          <button
            type="button"
            aria-label={expanded ? 'Comprimi descrizione' : 'Espandi descrizione'}
            className="absolute bottom-2 right-2.5 w-[20px] h-[20px] rounded-full bg-[#7F7F7F] text-white flex items-center justify-center"
          >
            {expanded ? (
              <ChevronUp className="w-3.5 h-3.5 stroke-[2.5]" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 stroke-[2.5]" />
            )}
          </button>
        </div>

        {/* Traits Section */}
        <p className="text-center text-[13px] text-[#555555] mt-6 mb-2.5">
          cerco qualcuno che è...
        </p>

        <div className="w-full rounded-[18px] bg-[#F3F3F3] border border-[#E6E6E6] px-4 py-4 grid grid-cols-3 gap-2">
          {displayTraits.map((trait) => (
            <div key={trait} className="flex flex-col items-center gap-2">
              <div className="w-[62px] h-[62px] rounded-full bg-[#DBDBDB]" />
              <span className="text-[12.5px] text-[#555555] text-center leading-tight truncate max-w-full">
                {trait}
              </span>
            </div>
          ))}
        </div>

        {/* Author & Vedi Profilo */}
        <div className="flex flex-col items-center mt-5">
          <button
            type="button"
            onClick={() => onViewProfile(author.id)}
            className="w-[54px] h-[54px] rounded-[16px] bg-[#808080] hover:opacity-90 active:scale-95 transition-all cursor-pointer"
            aria-label={`Profilo di ${author.handle}`}
          />
          <span className="text-[12.5px] text-[#333333] mt-1.5 mb-2.5">
            {author.handle}
          </span>
          <button
            type="button"
            onClick={() => onViewProfile(author.id)}
            className="w-[132px] h-[34px] rounded-full bg-[#595959] hover:bg-[#474747] active:scale-95 text-white font-display font-bold text-[14px] transition-all cursor-pointer"
          >
            vedi profilo
          </button>
        </div>
      </div>
    </div>
  );
};
