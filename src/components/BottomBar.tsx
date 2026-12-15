import React from 'react';
import { Home, Bell, Plus, MessageCircle, User } from 'lucide-react';
import { MainTab } from '../types';

interface BottomBarProps {
  activeTab: MainTab;
  onSelectTab: (tab: MainTab) => void;
  onOpenCreate: () => void;
  unreadNotifications?: number;
}

export const BottomBar: React.FC<BottomBarProps> = ({
  activeTab,
  onSelectTab,
  onOpenCreate,
}) => {
  return (
    <div className="pointer-events-none absolute bottom-5 left-0 right-0 z-30 flex justify-center px-7">
      <nav
        aria-label="Navigazione principale"
        className="pointer-events-auto relative w-full max-w-[336px] h-[58px] rounded-full bg-[#7F7F7F] shadow-[0_8px_22px_rgba(0,0,0,0.22)] flex items-center justify-between px-2.5"
      >
        {/* Left pair: Home & Notifiche */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            aria-label="Home"
            className={`relative w-[56px] h-[46px] rounded-full flex items-center justify-center transition-all duration-150 cursor-pointer ${
              activeTab === 'home'
                ? 'bg-[#6A6A6A]/85 ring-1 ring-white/45 shadow-inner'
                : 'hover:bg-white/10 active:scale-95'
            }`}
          >
            <Home className="w-[24px] h-[24px] text-white stroke-[1.9]" />
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('notifications')}
            aria-label="Notifiche"
            className={`relative w-[56px] h-[46px] rounded-full flex items-center justify-center transition-all duration-150 cursor-pointer ${
              activeTab === 'notifications'
                ? 'bg-[#6A6A6A]/85 ring-1 ring-white/45 shadow-inner'
                : 'hover:bg-white/10 active:scale-95'
            }`}
          >
            <Bell className="w-[24px] h-[24px] text-white stroke-[1.9]" />
          </button>
        </div>

        {/* Center elevated + button */}
        <div className="w-[62px] flex items-center justify-center">
          <button
            type="button"
            onClick={onOpenCreate}
            aria-label="Crea annuncio"
            className="absolute -top-[18px] left-1/2 -translate-x-1/2 w-[64px] h-[64px] rounded-full bg-[#7F7F7F] border-[3px] border-white shadow-[0_4px_14px_rgba(0,0,0,0.22)] flex items-center justify-center hover:bg-[#6E6E6E] active:scale-95 transition-all duration-150 cursor-pointer"
          >
            <Plus className="w-[34px] h-[34px] text-white stroke-[2.2]" />
          </button>
        </div>

        {/* Right pair: Chat & Profilo */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onSelectTab('chatList')}
            aria-label="Chat"
            className={`relative w-[56px] h-[46px] rounded-full flex items-center justify-center transition-all duration-150 cursor-pointer ${
              activeTab === 'chatList'
                ? 'bg-[#6A6A6A]/85 ring-1 ring-white/45 shadow-inner'
                : 'hover:bg-white/10 active:scale-95'
            }`}
          >
            <MessageCircle className="w-[24px] h-[24px] text-white stroke-[1.9]" />
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('profile')}
            aria-label="Profilo"
            className={`relative w-[56px] h-[46px] rounded-full flex items-center justify-center transition-all duration-150 cursor-pointer ${
              activeTab === 'profile'
                ? 'bg-[#6A6A6A]/85 ring-1 ring-white/45 shadow-inner'
                : 'hover:bg-white/10 active:scale-95'
            }`}
          >
            <User className="w-[24px] h-[24px] text-white stroke-[1.9]" />
          </button>
        </div>
      </nav>
    </div>
  );
};
