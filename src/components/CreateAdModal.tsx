import React, { useState } from 'react';
import { X, ChevronDown, ChevronUp, Search, Upload, Camera, Check, Trash2 } from 'lucide-react';
import { AdItem, CategoryName } from '../types';
import { CATEGORIES, CHARACTERISTICS_LEFT, CHARACTERISTICS_RIGHT } from '../data/initialData';

interface CreateAdModalProps {
  initialAd?: AdItem | null;
  onClose: () => void;
  onPublish: (data: {
    category: CategoryName;
    title: string;
    description: string;
    location: string;
    traits: string[];
    hasCustomImage: boolean;
    imageSourceLabel?: string;
  }) => void;
  onRequestDelete?: (adId: string) => void;
}

const CITY_SUGGESTIONS = ['Milano', 'Roma', 'Bologna', 'Torino', 'Firenze', 'Ancona'];

/** Pag. 9, 10, 11, 12 — Pop-up Crea / Modifica Annuncio (vertically scrollable) */
export const CreateAdModal: React.FC<CreateAdModalProps> = ({
  initialAd,
  onClose,
  onPublish,
  onRequestDelete,
}) => {
  const isEditing = Boolean(initialAd);

  const [category, setCategory] = useState<CategoryName | ''>(
    initialAd?.category ?? ''
  );
  const [categoryOpen, setCategoryOpen] = useState(false);

  const [title, setTitle] = useState(initialAd?.title ?? '');
  const [description, setDescription] = useState(
    initialAd ? initialAd.fullDescription || initialAd.description : ''
  );

  // Pag. 11 image upload popover
  const [imagePopoverOpen, setImagePopoverOpen] = useState(false);
  const [hasCustomImage, setHasCustomImage] = useState(
    Boolean(initialAd?.hasCustomImage)
  );
  const [imageSourceLabel, setImageSourceLabel] = useState(
    initialAd?.imageSourceLabel ?? ''
  );

  // Location search
  const [locationQuery, setLocationQuery] = useState(initialAd?.location ?? '');

  // Pag. 12 characteristics accordion (max 3)
  const [traitsOpen, setTraitsOpen] = useState(false);
  const [selectedTraits, setSelectedTraits] = useState<string[]>(
    initialAd?.traits ?? []
  );

  const toggleTrait = (trait: string) => {
    setSelectedTraits((prev) => {
      if (prev.includes(trait)) {
        return prev.filter((t) => t !== trait);
      }
      if (prev.length >= 3) {
        return prev;
      }
      return [...prev, trait];
    });
  };

  const handleSelectImageSource = (label: string) => {
    setHasCustomImage(true);
    setImageSourceLabel(label);
    setImagePopoverOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalCategory: CategoryName = category || 'Cerca coinquilini';
    const finalTitle = title.trim() || 'Nuovo annuncio';
    const finalDesc = description.trim() || 'Descrizione del mio nuovo annuncio';
    const finalLoc = locationQuery.trim() || 'Milano';

    onPublish({
      category: finalCategory,
      title: finalTitle,
      description: finalDesc,
      location: finalLoc,
      traits:
        selectedTraits.length > 0
          ? selectedTraits
          : ['simpatica', 'tranquilla', 'ordinata'],
      hasCustomImage,
      imageSourceLabel: imageSourceLabel || undefined,
    });
  };

  const filteredCities = locationQuery.trim()
    ? CITY_SUGGESTIONS.filter((c) =>
        c.toLowerCase().includes(locationQuery.trim().toLowerCase())
      )
    : CITY_SUGGESTIONS.slice(0, 4);

  return (
    <div
      className="absolute inset-0 z-50 bg-black/45 flex flex-col justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={isEditing ? 'Modifica annuncio' : 'Crea annuncio'}
    >
      {/* Modal Card — fills almost full height, scrollable vertically */}
      <div className="relative w-full h-[94%] rounded-t-[28px] bg-white flex flex-col overflow-hidden shadow-2xl">
        {/* Sticky Top Header */}
        <div className="shrink-0 px-6 pt-5 pb-3 flex items-center justify-between bg-white z-20">
          <h2 className="font-display text-[24px] font-extrabold text-[#2E2E2E] tracking-[-0.02em]">
            {isEditing ? 'Modifica annuncio' : 'Crea annuncio'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi"
            className="w-[34px] h-[34px] rounded-full bg-[#D8D8D8] hover:bg-[#C6C6C6] active:scale-90 flex items-center justify-center transition-all cursor-pointer"
          >
            <X className="w-5 h-5 text-black stroke-[2.3]" />
          </button>
        </div>

        {/* Vertically Scrollable Form Body */}
        <form
          onSubmit={handleSubmit}
          className="flex-1 overflow-y-auto no-scrollbar px-6 pt-2 pb-12 flex flex-col gap-4"
        >
          {/* 1. Categoria (Pag. 9 collapsed / Pag. 10 expanded) */}
          <div className="relative">
            <label className="block text-[12.5px] text-[#8E8E8E] mb-1.5">
              Categoria
            </label>
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setCategoryOpen((o) => !o);
                  setImagePopoverOpen(false);
                }}
                className="w-full h-[46px] px-4 rounded-[14px] bg-[#DCDCDC] flex items-center justify-between text-[15px] text-[#4A4A4A] cursor-pointer"
              >
                <span className={category ? 'text-[#111111] font-medium' : 'text-[#5C5C5C]'}>
                  {category || 'Seleziona categoria'}
                </span>
                {categoryOpen ? (
                  <ChevronUp className="w-4 h-4 text-[#4A4A4A]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#4A4A4A]" />
                )}
              </button>

              {/* Pag. 10 Expanded Dropdown Overlay */}
              {categoryOpen && (
                <div className="absolute left-0 right-0 top-0 z-30 rounded-[14px] bg-[#DCDCDC] shadow-[0_12px_28px_rgba(0,0,0,0.22)] overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setCategoryOpen(false)}
                    className="w-full h-[46px] px-4 flex items-center justify-between text-[15px] text-[#5C5C5C] border-b border-black/5 cursor-pointer"
                  >
                    <span>Seleziona categoria</span>
                    <ChevronUp className="w-4 h-4 text-[#4A4A4A]" />
                  </button>
                  <div className="py-1.5 flex flex-col">
                    {CATEGORIES.map((cat) => {
                      const active = category === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => {
                            setCategory(cat);
                            setCategoryOpen(false);
                          }}
                          className={`w-full px-4 py-2.5 text-left text-[15px] flex items-center justify-between transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#C8C8C8] text-black font-semibold'
                              : 'text-[#5A5A5A] hover:bg-black/5'
                          }`}
                        >
                          <span>{cat}</span>
                          {active && <Check className="w-4 h-4 text-[#333333]" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 2. Titolo annuncio */}
          <div>
            <label className="block text-[12.5px] text-[#8E8E8E] mb-1.5">
              Titolo annuncio
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Inserisci un titolo..."
              className="w-full h-[46px] px-4 rounded-[14px] bg-[#DCDCDC] text-[15px] text-[#111111] placeholder:text-[#666666] outline-none focus:ring-2 focus:ring-[#7A7A7A]/40 transition-shadow"
            />
          </div>

          {/* 3. Descrizione */}
          <div>
            <label className="block text-[12.5px] text-[#8E8E8E] mb-1.5">
              Descrizione
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Inserisci la tua descrizione..."
              rows={4}
              className="w-full p-4 rounded-[14px] bg-[#DCDCDC] text-[15px] text-[#111111] placeholder:text-[#666666] outline-none focus:ring-2 focus:ring-[#7A7A7A]/40 resize-none transition-shadow"
            />
          </div>

          {/* 4. Two-column Immagine & Luogo */}
          <div className="grid grid-cols-2 gap-3.5 relative">
            {/* Immagine (with Pag. 11 Popover) */}
            <div className="relative">
              <label className="block text-[12.5px] text-[#8E8E8E] mb-1.5">
                Immagine
              </label>

              {/* Pag. 11 Speech-bubble Popover */}
              {imagePopoverOpen && (
                <div className="absolute -top-[88px] left-0 z-30 w-[215px] rounded-[16px] bg-white shadow-[0_10px_28px_rgba(0,0,0,0.22)] border border-black/5 p-2.5 flex flex-col gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleSelectImageSource('Foto dalla galleria')}
                    className="flex items-center gap-2.5 px-2 py-2 rounded-xl hover:bg-[#F2F2F2] active:scale-[0.98] text-left transition-all cursor-pointer"
                  >
                    <span className="w-[30px] h-[30px] rounded-full border-[1.6px] border-[#333333] flex items-center justify-center shrink-0">
                      <Upload className="w-4 h-4 text-[#222222]" />
                    </span>
                    <span className="text-[13px] text-[#222222] leading-tight">
                      carica foto da galleria
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectImageSource('Foto scattata')}
                    className="flex items-center gap-2.5 px-2 py-2 rounded-xl hover:bg-[#F2F2F2] active:scale-[0.98] text-left transition-all cursor-pointer"
                  >
                    <span className="w-[30px] h-[30px] rounded-full border-[1.6px] border-[#333333] flex items-center justify-center shrink-0">
                      <Camera className="w-4 h-4 text-[#222222]" />
                    </span>
                    <span className="text-[13px] text-[#222222] leading-tight">
                      scatta foto
                    </span>
                  </button>
                  {/* Speech bubble caret */}
                  <div className="absolute -bottom-2 left-8 w-4 h-4 bg-white rotate-45 border-r border-b border-black/5" />
                </div>
              )}

              <button
                type="button"
                onClick={() => setImagePopoverOpen((v) => !v)}
                className={`w-full h-[156px] rounded-[14px] flex flex-col items-center justify-center px-3 text-center transition-all cursor-pointer ${
                  hasCustomImage
                    ? 'bg-[#A6A6A6] text-white'
                    : 'bg-[#DCDCDC] hover:bg-[#D2D2D2] text-[#4A4A4A]'
                }`}
              >
                {hasCustomImage ? (
                  <>
                    <Check className="w-7 h-7 mb-1.5" />
                    <span className="text-[13px] font-semibold">
                      {imageSourceLabel || 'Immagine pronta'}
                    </span>
                    <span className="text-[11px] opacity-80 mt-1">
                      Tocca per cambiare
                    </span>
                  </>
                ) : (
                  <span className="text-[14px] font-medium">
                    [+] carica immagine
                  </span>
                )}
              </button>
            </div>

            {/* Luogo */}
            <div>
              <label className="block text-[12.5px] text-[#8E8E8E] mb-1.5">
                Luogo
              </label>
              <div className="w-full h-[156px] rounded-[14px] bg-[#DCDCDC] p-2.5 flex flex-col justify-between">
                <div className="flex items-center gap-1.5 bg-[#F2F2F2] rounded-full px-2.5 h-[30px]">
                  <Search className="w-3.5 h-3.5 text-[#555555] shrink-0" />
                  <input
                    type="text"
                    value={locationQuery}
                    onChange={(e) => setLocationQuery(e.target.value)}
                    placeholder="Cerca"
                    className="w-full bg-transparent text-[12.5px] text-[#111111] placeholder:text-[#7A7A7A] outline-none"
                  />
                </div>

                <div className="flex flex-wrap gap-1.5 mt-2 overflow-y-auto no-scrollbar">
                  {filteredCities.map((city) => {
                    const selected =
                      locationQuery.toLowerCase() === city.toLowerCase();
                    return (
                      <button
                        key={city}
                        type="button"
                        onClick={() => setLocationQuery(city)}
                        className={`px-2.5 py-1 rounded-full text-[11px] transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#5B5B5B] text-white font-medium'
                            : 'bg-white/75 text-[#4A4A4A] hover:bg-white'
                        }`}
                      >
                        {city}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* 5. Caratteristiche che cerco (Pag. 9 collapsed / Pag. 12 expanded) */}
          <div>
            <label className="block text-[12.5px] text-[#8E8E8E] mb-1.5">
              Caratteristiche che cerco
            </label>

            <div className="rounded-[14px] bg-[#DCDCDC] overflow-hidden">
              <button
                type="button"
                onClick={() => setTraitsOpen((v) => !v)}
                className="w-full min-h-[46px] px-4 py-2.5 flex items-center justify-between gap-2 text-left cursor-pointer"
              >
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 min-w-0">
                  <span className="text-[15px] text-[#4A4A4A]">
                    {selectedTraits.length > 0 && !traitsOpen
                      ? selectedTraits.join(', ')
                      : 'Seleziona categoria'}
                  </span>
                  {traitsOpen && (
                    <span className="text-[11px] text-[#808080]">
                      (seleziona al massimo 3 categorie)
                    </span>
                  )}
                </div>
                {traitsOpen ? (
                  <ChevronUp className="w-4 h-4 text-[#4A4A4A] shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#4A4A4A] shrink-0" />
                )}
              </button>

              {/* Pag. 12 Expanded Two-Column 48-Item Checklist */}
              {traitsOpen && (
                <div className="border-t border-black/15 px-3.5 py-3 grid grid-cols-2 gap-x-2 gap-y-2.5">
                  <div className="flex flex-col gap-2.5">
                    {CHARACTERISTICS_LEFT.map((trait) => {
                      const checked = selectedTraits.includes(trait);
                      const disabled = !checked && selectedTraits.length >= 3;
                      return (
                        <button
                          key={trait}
                          type="button"
                          onClick={() => toggleTrait(trait)}
                          disabled={disabled}
                          className={`flex items-center gap-2 text-left text-[12.5px] transition-opacity ${
                            disabled
                              ? 'opacity-40 cursor-not-allowed'
                              : 'cursor-pointer hover:text-black'
                          } ${checked ? 'text-black font-semibold' : 'text-[#4A4A4A]'}`}
                        >
                          <span
                            className={`w-[13px] h-[13px] rounded-full border-[1.5px] shrink-0 flex items-center justify-center ${
                              checked
                                ? 'border-[#333333] bg-[#5B5B5B]'
                                : 'border-[#555555] bg-transparent'
                            }`}
                          >
                            {checked && (
                              <span className="w-[5px] h-[5px] rounded-full bg-white" />
                            )}
                          </span>
                          <span className="leading-tight truncate">{trait}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-col gap-2.5">
                    {CHARACTERISTICS_RIGHT.map((trait) => {
                      const checked = selectedTraits.includes(trait);
                      const disabled = !checked && selectedTraits.length >= 3;
                      return (
                        <button
                          key={trait}
                          type="button"
                          onClick={() => toggleTrait(trait)}
                          disabled={disabled}
                          className={`flex items-center gap-2 text-left text-[12.5px] transition-opacity ${
                            disabled
                              ? 'opacity-40 cursor-not-allowed'
                              : 'cursor-pointer hover:text-black'
                          } ${checked ? 'text-black font-semibold' : 'text-[#4A4A4A]'}`}
                        >
                          <span
                            className={`w-[13px] h-[13px] rounded-full border-[1.5px] shrink-0 flex items-center justify-center ${
                              checked
                                ? 'border-[#333333] bg-[#5B5B5B]'
                                : 'border-[#555555] bg-transparent'
                            }`}
                          >
                            {checked && (
                              <span className="w-[5px] h-[5px] rounded-full bg-white" />
                            )}
                          </span>
                          <span className="leading-tight truncate">{trait}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Submit CTA + optional Delete when editing */}
          <div className="pt-3 pb-4 flex flex-col items-center gap-3">
            <button
              type="submit"
              className="w-[186px] h-[50px] rounded-full bg-[#595959] hover:bg-[#474747] active:scale-[0.97] text-white font-display font-bold text-[20px] transition-all cursor-pointer"
            >
              {isEditing ? 'Salva' : 'Pubblica'}
            </button>

            {isEditing && initialAd && onRequestDelete && (
              <button
                type="button"
                onClick={() => onRequestDelete(initialAd.id)}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#7A7A7A] hover:text-[#222222] py-1.5 px-3 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Elimina annuncio</span>
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
