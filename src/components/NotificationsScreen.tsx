import React from 'react';
import { Heart, Link2 } from 'lucide-react';
import { NotificationItem } from '../types';
import { SwipeableTabs } from './SwipeableTabs';

interface NotificationsScreenProps {
  activeSubTab: 0 | 1; // 0 = Like (Pag. 15), 1 = Match (Pag. 16)
  onChangeSubTab: (idx: 0 | 1) => void;
  notifications: NotificationItem[];
  onOpenProfile: (userId: string) => void;
  onOpenChatByUser: (userId: string) => void;
}

/** Pag. 15 (Like) & Pag. 16 (Match) — Notifiche with Instagram-style horizontal swipe */
export const NotificationsScreen: React.FC<NotificationsScreenProps> = ({
  activeSubTab,
  onChangeSubTab,
  notifications,
  onOpenProfile,
  onOpenChatByUser,
}) => {
  const likes = notifications.filter((n) => n.type === 'like');
  const matches = notifications.filter((n) => n.type === 'match');

  return (
    <div className="flex-1 w-full bg-white flex flex-col overflow-hidden">
      {/* Header + Segmented Pill Toggle */}
      <div className="shrink-0 px-4 pt-3 pb-4 bg-white z-10">
        <h1 className="font-display text-[22px] font-extrabold text-black mb-4 px-0.5">
          Notifiche
        </h1>

        <div className="relative w-full h-[42px] rounded-full bg-[#B4B4B4] p-0.5 grid grid-cols-2">
          {/* Animated sliding indicator */}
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
            className="relative z-10 flex items-center justify-center gap-2.5 text-[14.5px] font-medium text-black cursor-pointer whitespace-nowrap"
          >
            <Heart className="w-[18px] h-[18px] stroke-[1.9]" />
            <span>Like</span>
          </button>

          <button
            type="button"
            onClick={() => onChangeSubTab(1)}
            className="relative z-10 flex items-center justify-center gap-2.5 text-[14.5px] font-medium text-black cursor-pointer whitespace-nowrap"
          >
            <Link2 className="w-[19px] h-[19px] stroke-[2] -rotate-45" />
            <span>Match</span>
          </button>
        </div>
      </div>

      {/* Swipeable Panes */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-28">
        <SwipeableTabs
          activeIndex={activeSubTab}
          onChangeIndex={onChangeSubTab}
          leftPane={
            /* Pag. 15 — Like List */
            <div className="px-4 pt-2 pb-4 flex flex-col gap-3.5">
              {likes.map((item) => (
                <div
                  key={item.id}
                  onClick={() => onOpenChatByUser(item.userId)}
                  className="relative w-full rounded-[14px] bg-[#DCDCDC] px-3.5 py-3.5 flex items-center justify-between gap-3 cursor-pointer active:scale-[0.99] transition-transform"
                >
                  {/* Unread overlapping Heart badge top-left matching Pag. 15 */}
                  {item.unread && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-2 -left-1.5 text-[#666666]"
                    >
                      <Heart className="w-[22px] h-[22px] fill-[#666666] stroke-[#666666]" />
                    </span>
                  )}

                  <div className="flex items-center gap-3.5 min-w-0 flex-1">
                    <button
                      type="button"
                      aria-label={`Apri profilo di ${item.name}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenProfile(item.userId);
                      }}
                      className="w-[50px] h-[50px] rounded-full bg-[#6E6E6E] hover:opacity-90 active:scale-95 shrink-0 transition-all cursor-pointer"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-display text-[15.5px] font-bold text-black truncate">
                          {item.name}
                        </span>
                        <span className="text-[11px] text-[#8E8E8E] whitespace-nowrap shrink-0">
                          {item.timeAgo}, {item.city}
                        </span>
                      </div>
                      <p className="text-[13px] text-[#333333] mt-1 truncate">
                        {item.preview}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenProfile(item.userId);
                    }}
                    className="h-[28px] px-4 rounded-full bg-[#666666] hover:bg-[#525252] active:scale-95 text-[12.5px] font-medium text-white transition-all shrink-0 cursor-pointer"
                  >
                    Profilo
                  </button>
                </div>
              ))}
            </div>
          }
          rightPane={
            /* Pag. 16 — Match List */
            <div className="px-4 pt-2 pb-4 flex flex-col gap-3.5">
              {matches.map((item) => (
                <div
                  key={item.id}
                  onClick={() => onOpenChatByUser(item.userId)}
                  className="relative w-full rounded-[14px] bg-[#DCDCDC] px-3.5 py-3.5 flex items-center justify-between gap-3 cursor-pointer active:scale-[0.99] transition-transform"
                >
                  {/* Unread overlapping Chain badge top-left matching Pag. 16 */}
                  {item.unread && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-2.5 -left-1.5 text-black"
                    >
                      <Link2 className="w-[24px] h-[24px] stroke-[2.2] -rotate-45" />
                    </span>
                  )}

                  <div className="flex items-center gap-3.5 min-w-0 flex-1">
                    <button
                      type="button"
                      aria-label={`Apri profilo di ${item.name}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenProfile(item.userId);
                      }}
                      className="w-[50px] h-[50px] rounded-full bg-[#6E6E6E] hover:opacity-90 active:scale-95 shrink-0 transition-all cursor-pointer"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-display text-[15.5px] font-bold text-black truncate">
                          {item.name}
                        </span>
                        <span className="text-[11px] text-[#8E8E8E] whitespace-nowrap shrink-0">
                          {item.timeAgo}, {item.city}
                        </span>
                      </div>
                      <p className="text-[13px] text-[#333333] mt-1 truncate">
                        {item.preview}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenChatByUser(item.userId);
                    }}
                    className="h-[28px] px-4 rounded-full bg-[#666666] hover:bg-[#525252] active:scale-95 text-[12.5px] font-medium text-white transition-all shrink-0 cursor-pointer"
                  >
                    Chat
                  </button>
                </div>
              ))}
            </div>
          }
        />
      </div>
    </div>
  );
};
