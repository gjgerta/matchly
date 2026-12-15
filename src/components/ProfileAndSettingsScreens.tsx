import React, { useState } from 'react';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  MapPin,
  MoreVertical,
  SquarePen,
} from 'lucide-react';
import { AdItem, UserProfile } from '../types';
import { SwipeableTabs } from './SwipeableTabs';

interface ProfileScreenProps {
  user: UserProfile;
  myAds: AdItem[];
  activeSubTab: 0 | 1; // 0 = Post (Pag. 28), 1 = Annunci creati (Pag. 29)
  onChangeSubTab: (idx: 0 | 1) => void;
  onOpenSettings: () => void;
  onRequestEditAd: (adId: string) => void;
}

/** Pag. 28 (Post) & Pag. 29 (Annunci creati) — Profilo Personale with horizontal swipe */
export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  user,
  myAds,
  activeSubTab,
  onChangeSubTab,
  onOpenSettings,
  onRequestEditAd,
}) => {
  const [slideMap, setSlideMap] = useState<Record<string, number>>({});

  return (
    <div className="flex-1 w-full bg-white flex flex-col overflow-hidden">
      {/* Scrollable Profile Container */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-28">
        {/* Top Gray Cover Header with 3 dots (Pag. 28) */}
        <div className="relative w-full h-[96px] bg-[#9E9E9E]">
          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="Impostazioni"
            className="absolute top-3 right-3 w-[38px] h-[38px] rounded-full hover:bg-black/15 active:scale-90 flex items-center justify-center text-white transition-all cursor-pointer"
          >
            <MoreVertical className="w-5 h-5 stroke-[2.2]" />
          </button>

          {/* Overlapping Centered Rounded-Square Avatar */}
          <div className="absolute -bottom-[40px] left-1/2 -translate-x-1/2 w-[82px] h-[82px] rounded-[20px] bg-[#6E6E6E] shadow-sm" />
        </div>

        {/* User Info Block */}
        <div className="px-4 pt-12 pb-4">
          <div className="text-center mb-5">
            <h1 className="font-display text-[20px] font-extrabold text-black">
              {user.handle}
            </h1>
            <p className="text-[13.5px] text-[#555555] mt-0.5">
              {user.age}, {user.city}
            </p>
            <p className="text-[13px] text-[#7A7A7A] mt-1">{user.bio}</p>
          </div>

          {/* Pronouns & Education */}
          <div className="flex flex-col gap-2 mb-5 px-0.5">
            <div className="flex items-center gap-2.5">
              <span className="w-[24px] h-[24px] rounded-full bg-[#A6A6A6] flex items-center justify-center shrink-0">
                <MapPin className="w-3.5 h-3.5 text-[#333333] stroke-[2.2]" />
              </span>
              <span className="text-[12.5px] text-[#333333]">{user.pronouns}</span>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="w-[24px] h-[24px] rounded-full bg-[#A6A6A6] flex items-center justify-center shrink-0">
                <Award className="w-3.5 h-3.5 text-[#333333] stroke-[2.2]" />
              </span>
              <span className="text-[12.5px] text-[#333333]">
                {user.education}
              </span>
            </div>
          </div>

          {/* Il mio carattere */}
          <p className="text-[11.5px] text-[#8E8E8E] mb-2 px-0.5">
            Il mio carattere
          </p>
          <div className="grid grid-cols-5 gap-2 mb-5">
            {user.traits.slice(0, 5).map((trait) => (
              <div key={trait} className="flex flex-col items-center gap-1.5">
                <div className="w-[56px] h-[56px] rounded-full bg-[#DCDCDC]" />
                <span className="text-[11.5px] text-[#555555] text-center leading-tight truncate max-w-full">
                  {trait}
                </span>
              </div>
            ))}
          </div>

          {/* I miei hobby */}
          <p className="text-[11.5px] text-[#8E8E8E] mb-2 px-0.5">
            I miei hobby
          </p>
          <div className="grid grid-cols-5 gap-2 mb-6">
            {user.hobbies.slice(0, 5).map((hobby) => (
              <div key={hobby} className="flex flex-col items-center gap-1.5">
                <div className="w-[56px] h-[56px] rounded-full bg-[#DCDCDC]" />
                <span className="text-[11.5px] text-[#555555] text-center leading-tight line-clamp-2">
                  {hobby}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Sticky Segmented Tab Bar: Post (Pag. 28) / Annunci creati (Pag. 29) */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-xs px-4 py-2">
          <div className="relative w-full h-[36px] rounded-full bg-[#B4B4B4] p-0.5 grid grid-cols-2">
            <div
              className="absolute top-0.5 bottom-0.5 w-[calc(50%-2px)] rounded-full bg-[#808080] transition-transform duration-200 ease-out"
              style={{
                transform: `translate3d(${activeSubTab === 0 ? '0%' : '100%'}, 0, 0)`,
                left: '2px',
              }}
            />

            <button
              type="button"
              onClick={() => onChangeSubTab(0)}
              className="relative z-10 text-[13.5px] font-medium text-black flex items-center justify-center cursor-pointer whitespace-nowrap"
            >
              Post
            </button>

            <button
              type="button"
              onClick={() => onChangeSubTab(1)}
              className="relative z-10 text-[13.5px] font-medium text-black flex items-center justify-center cursor-pointer whitespace-nowrap"
            >
              Annunci creati
            </button>
          </div>
        </div>

        {/* Swipeable Content Panes (Pag. 28 <-> Pag. 29) */}
        <SwipeableTabs
          activeIndex={activeSubTab}
          onChangeIndex={onChangeSubTab}
          leftPane={
            /* Pag. 28 — 2-column Post Grid */
            <div className="px-4 pt-2 pb-4 grid grid-cols-2 gap-3">
              {user.posts.map((post) => (
                <div
                  key={post.id}
                  className="h-[205px] rounded-[12px] bg-[#DCDCDC] p-3 flex items-end"
                >
                  <span className="text-[12px] font-semibold text-black">
                    {post.description}
                  </span>
                </div>
              ))}
            </div>
          }
          rightPane={
            /* Pag. 29 — Annunci creati list with pen edit icon */
            <div className="px-4 pt-2 pb-4 flex flex-col gap-4">
              {myAds.length === 0 ? (
                <div className="rounded-2xl bg-[#F2F2F2] p-6 text-center text-[13.5px] text-[#7A7A7A]">
                  Non hai ancora creato nessun annuncio. Tocca &quot;+&quot; in
                  basso per pubblicarne uno!
                </div>
              ) : (
                myAds.map((ad) => {
                  const activeSlide = slideMap[ad.id] ?? 2;
                  return (
                    <article
                      key={ad.id}
                      className="w-full rounded-[16px] bg-[#E3E3E3] p-2.5 wireframe-card-shadow"
                    >
                      {/* Media box */}
                      <div className="relative w-full h-[176px] rounded-[11px] bg-[#B3B3B3] flex flex-col justify-end p-2.5">
                        {ad.hasCustomImage && (
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <span className="text-[12px] font-medium text-white/90 bg-black/25 px-3 py-1 rounded-full">
                              {ad.imageSourceLabel || 'Immagine caricata'}
                            </span>
                          </div>
                        )}

                        <div className="flex items-center justify-center gap-1.5 z-10">
                          {Array.from({ length: ad.slideCount }).map((_, idx) => (
                            <button
                              key={idx}
                              type="button"
                              aria-label={`Slide ${idx + 1}`}
                              onClick={() =>
                                setSlideMap((prev) => ({
                                  ...prev,
                                  [ad.id]: idx,
                                }))
                              }
                              className={`w-[8px] h-[8px] rounded-full cursor-pointer ${
                                activeSlide === idx
                                  ? 'bg-[#7A7A7A]'
                                  : 'bg-[#DCDCDC]'
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      {/* Info + Pen Edit Icon bottom-right (triggers Pag. 32) */}
                      <div className="pt-2.5 pb-0.5 px-1 flex items-end justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline gap-2.5">
                            <h2 className="font-display text-[17px] font-bold text-black truncate">
                              {ad.title}
                            </h2>
                            <span className="text-[11px] text-[#8E8E8E] whitespace-nowrap shrink-0">
                              {ad.timeAgo}, {ad.location}
                            </span>
                          </div>
                          <p className="text-[13px] text-[#222222] mt-1 line-clamp-2">
                            {ad.description}
                          </p>
                        </div>

                        <button
                          type="button"
                          aria-label={`Modifica ${ad.title}`}
                          onClick={() => onRequestEditAd(ad.id)}
                          className="w-[34px] h-[34px] rounded-lg hover:bg-black/10 active:scale-90 flex items-center justify-center text-[#444444] shrink-0 transition-all cursor-pointer"
                        >
                          <SquarePen className="w-[19px] h-[19px] stroke-[1.9]" />
                        </button>
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          }
        />
      </div>
    </div>
  );
};

/* ---------- PAG. 30 — IMPOSTAZIONI ---------- */

interface SettingsScreenProps {
  onBack: () => void;
  onRequestLogout: () => void;
  onRequestDeleteAccount: () => void;
}

type SettingsDetailKey =
  | null
  | 'profileData'
  | 'security'
  | 'visibility'
  | 'push';

/** Pag. 30 — Impostazioni */
export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  onBack,
  onRequestLogout,
  onRequestDeleteAccount,
}) => {
  const [detailKey, setDetailKey] = useState<SettingsDetailKey>(null);
  const [publicProfile, setPublicProfile] = useState(true);
  const [showOnlineStatus, setShowOnlineStatus] = useState(true);
  const [pushMatches, setPushMatches] = useState(true);
  const [pushMessages, setPushMessages] = useState(true);

  if (detailKey) {
    const titles: Record<Exclude<SettingsDetailKey, null>, string> = {
      profileData: 'Dati profilo',
      security: 'Sicurezza e account',
      visibility: 'Visibilità profilo',
      push: 'Notifiche push e match',
    };

    return (
      <div className="flex-1 w-full bg-white flex flex-col px-4 pt-3 pb-10">
        <header className="flex items-center gap-3 mb-7">
          <button
            type="button"
            onClick={() => setDetailKey(null)}
            aria-label="Torna a Impostazioni"
            className="w-[42px] h-[42px] rounded-full bg-[#DFDFDF] hover:bg-[#D2D2D2] active:scale-95 wireframe-circle-shadow flex items-center justify-center transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 text-black stroke-[2.6]" />
          </button>
          <h1 className="font-display text-[20px] font-extrabold text-black">
            {titles[detailKey]}
          </h1>
        </header>

        {detailKey === 'profileData' && (
          <div className="rounded-[14px] bg-[#EFEFEF] p-4 flex flex-col gap-3 text-[14px]">
            <div className="flex justify-between py-1 border-b border-black/5">
              <span className="text-[#7A7A7A]">Username</span>
              <span className="font-medium text-black">@name</span>
            </div>
            <div className="flex justify-between py-1 border-b border-black/5">
              <span className="text-[#7A7A7A]">Città</span>
              <span className="font-medium text-black">Milano</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-[#7A7A7A]">Università</span>
              <span className="font-medium text-black">Naba, Graphic design</span>
            </div>
          </div>
        )}

        {detailKey === 'security' && (
          <div className="rounded-[14px] bg-[#EFEFEF] p-4 flex flex-col gap-3 text-[14px]">
            <div className="flex justify-between py-1 border-b border-black/5">
              <span className="text-[#7A7A7A]">E-mail</span>
              <span className="font-medium text-black">
                name.surname@gmail.com
              </span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-[#7A7A7A]">Password</span>
              <span className="font-medium text-black">••••••••</span>
            </div>
          </div>
        )}

        {detailKey === 'visibility' && (
          <div className="rounded-[14px] bg-[#EFEFEF] p-4 flex flex-col gap-4">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-[14.5px] text-black">Profilo visibile</span>
              <button
                type="button"
                onClick={() => setPublicProfile((v) => !v)}
                className={`w-[46px] h-[26px] rounded-full p-0.5 transition-colors cursor-pointer ${
                  publicProfile ? 'bg-[#5B5B5B]' : 'bg-[#CCCCCC]'
                }`}
              >
                <span
                  className={`block w-[22px] h-[22px] rounded-full bg-white transition-transform ${
                    publicProfile ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-[14.5px] text-black">
                Mostra stato Online
              </span>
              <button
                type="button"
                onClick={() => setShowOnlineStatus((v) => !v)}
                className={`w-[46px] h-[26px] rounded-full p-0.5 transition-colors cursor-pointer ${
                  showOnlineStatus ? 'bg-[#5B5B5B]' : 'bg-[#CCCCCC]'
                }`}
              >
                <span
                  className={`block w-[22px] h-[22px] rounded-full bg-white transition-transform ${
                    showOnlineStatus ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </label>
          </div>
        )}

        {detailKey === 'push' && (
          <div className="rounded-[14px] bg-[#EFEFEF] p-4 flex flex-col gap-4">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-[14.5px] text-black">Nuovi Match & Like</span>
              <button
                type="button"
                onClick={() => setPushMatches((v) => !v)}
                className={`w-[46px] h-[26px] rounded-full p-0.5 transition-colors cursor-pointer ${
                  pushMatches ? 'bg-[#5B5B5B]' : 'bg-[#CCCCCC]'
                }`}
              >
                <span
                  className={`block w-[22px] h-[22px] rounded-full bg-white transition-transform ${
                    pushMatches ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-[14.5px] text-black">Messaggi in chat</span>
              <button
                type="button"
                onClick={() => setPushMessages((v) => !v)}
                className={`w-[46px] h-[26px] rounded-full p-0.5 transition-colors cursor-pointer ${
                  pushMessages ? 'bg-[#5B5B5B]' : 'bg-[#CCCCCC]'
                }`}
              >
                <span
                  className={`block w-[22px] h-[22px] rounded-full bg-white transition-transform ${
                    pushMessages ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </label>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex-1 w-full bg-white flex flex-col justify-between px-4 pt-3 pb-14 overflow-y-auto no-scrollbar">
      <div>
        {/* Top Bar */}
        <header className="flex items-center gap-3 mb-9">
          <button
            type="button"
            onClick={onBack}
            aria-label="Torna al profilo"
            className="w-[42px] h-[42px] rounded-full bg-[#DFDFDF] hover:bg-[#D2D2D2] active:scale-95 wireframe-circle-shadow flex items-center justify-center transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 text-black stroke-[2.6]" />
          </button>
          <h1 className="font-display text-[21px] font-extrabold text-black">
            Impostazioni
          </h1>
        </header>

        {/* Account Section */}
        <div className="mb-6">
          <p className="text-[13px] text-[#8E8E8E] mb-2 px-1">Account</p>
          <div className="rounded-[12px] bg-[#EFEFEF] overflow-hidden flex flex-col">
            <button
              type="button"
              onClick={() => setDetailKey('profileData')}
              className="w-full px-4 py-3.5 flex items-center justify-between text-[15.5px] text-black hover:bg-black/5 transition-colors cursor-pointer"
            >
              <span>Dati profilo</span>
              <ChevronRight className="w-4 h-4 text-[#333333]" />
            </button>
            <button
              type="button"
              onClick={() => setDetailKey('security')}
              className="w-full px-4 py-3.5 flex items-center justify-between text-[15.5px] text-black hover:bg-black/5 transition-colors cursor-pointer"
            >
              <span>Sicurezza e account</span>
              <ChevronRight className="w-4 h-4 text-[#333333]" />
            </button>
          </div>
        </div>

        {/* Privacy Section */}
        <div className="mb-6">
          <p className="text-[13px] text-[#8E8E8E] mb-2 px-1">Privacy</p>
          <div className="rounded-[12px] bg-[#EFEFEF] overflow-hidden">
            <button
              type="button"
              onClick={() => setDetailKey('visibility')}
              className="w-full px-4 py-3.5 flex items-center justify-between text-[15.5px] text-black hover:bg-black/5 transition-colors cursor-pointer"
            >
              <span>Visibilità profilo</span>
              <ChevronRight className="w-4 h-4 text-[#333333]" />
            </button>
          </div>
        </div>

        {/* Notifiche Section */}
        <div className="mb-8">
          <p className="text-[13px] text-[#8E8E8E] mb-2 px-1">Notifiche</p>
          <div className="rounded-[12px] bg-[#EFEFEF] overflow-hidden">
            <button
              type="button"
              onClick={() => setDetailKey('push')}
              className="w-full px-4 py-3.5 flex items-center justify-between text-[15.5px] text-black hover:bg-black/5 transition-colors cursor-pointer"
            >
              <span>Notifiche push e match</span>
              <ChevronRight className="w-4 h-4 text-[#333333]" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Logout & Elimina Pills */}
      <div className="flex flex-col items-center gap-3 pt-4">
        <button
          type="button"
          onClick={onRequestLogout}
          className="w-[116px] h-[40px] rounded-full bg-[#9B9B9B] hover:bg-[#858585] active:scale-95 text-white font-display font-bold text-[17px] transition-all cursor-pointer"
        >
          Logout
        </button>
        <button
          type="button"
          onClick={onRequestDeleteAccount}
          className="w-[116px] h-[40px] rounded-full bg-[#CCCCCC] hover:bg-[#BDBDBD] active:scale-95 text-white font-display font-bold text-[17px] transition-all cursor-pointer"
        >
          Elimina
        </button>
      </div>
    </div>
  );
};
