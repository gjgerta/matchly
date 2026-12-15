import React, { useRef, useState } from 'react';
import { Award, MapPin } from 'lucide-react';
import { UserProfile } from '../types';

interface ProfileBottomSheetProps {
  user: UserProfile | null;
  onClose: () => void;
}

/** Pag. 7 — Pop-up Profilo Utente (Bottom Sheet with drag-to-dismiss) */
export const ProfileBottomSheet: React.FC<ProfileBottomSheetProps> = ({
  user,
  onClose,
}) => {
  const [dragY, setDragY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startYRef = useRef(0);
  const activePointerRef = useRef(false);

  if (!user) return null;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    startYRef.current = e.clientY;
    activePointerRef.current = true;
    setIsDragging(true);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!activePointerRef.current) return;
    const dy = e.clientY - startYRef.current;
    setDragY(Math.max(0, dy));
  };

  const handlePointerUp = () => {
    if (!activePointerRef.current) return;
    activePointerRef.current = false;
    setIsDragging(false);
    if (dragY > 110) {
      setDragY(0);
      onClose();
    } else {
      setDragY(0);
    }
  };

  return (
    <div
      className="absolute inset-0 z-50 flex flex-col justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={`Profilo di ${user.handle}`}
    >
      {/* Dimmed Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/40 backdrop-blur-[1px] transition-opacity cursor-pointer"
        style={{
          opacity: Math.max(0.15, 1 - dragY / 500),
        }}
      />

      {/* Bottom Sheet Panel */}
      <div
        className="relative z-10 w-full h-[88%] rounded-t-[28px] bg-white overflow-hidden flex flex-col shadow-[0_-12px_36px_rgba(0,0,0,0.22)]"
        style={{
          transform: `translate3d(0, ${dragY}px, 0)`,
          transition: isDragging
            ? 'none'
            : 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {/* Draggable Top Gray Header (Drag-to-dismiss handle + User info) */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="shrink-0 bg-[#DFDFDF] px-5 pt-3 pb-5 cursor-grab active:cursor-grabbing touch-none select-none"
        >
          {/* Centered Drag Pill Handle */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi profilo"
            className="mx-auto mb-5 block w-[86px] h-[7px] rounded-full bg-[#777777] hover:bg-[#5E5E5E] transition-colors cursor-pointer"
          />

          <div className="flex items-center gap-4">
            <div
              className="w-[84px] h-[84px] rounded-[20px] shrink-0"
              style={{ backgroundColor: user.avatarShade || '#6E6E6E' }}
            />
            <div className="min-w-0 flex-1">
              <h2 className="font-display text-[19px] font-extrabold text-black leading-tight truncate">
                {user.handle}
              </h2>
              <p className="text-[14px] text-[#3B3B3B] mt-1">
                {user.age}, {user.city}
              </p>
              <p className="text-[13px] text-[#666666] mt-1 leading-snug line-clamp-2">
                {user.bio}
              </p>
            </div>
          </div>
        </div>

        {/* Scrollable Sheet Body */}
        <div className="flex-1 overflow-y-auto no-scrollbar bg-white px-4 pt-3.5 pb-10">
          {/* Pronouns & Education Row */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-5 px-0.5">
            <div className="flex items-center gap-2">
              <span className="w-[24px] h-[24px] rounded-[6px] bg-[#9E9E9E] flex items-center justify-center shrink-0">
                <MapPin className="w-3.5 h-3.5 text-[#333333] stroke-[2.2]" />
              </span>
              <span className="text-[12px] text-[#333333]">{user.pronouns}</span>
            </div>

            <div className="flex items-center gap-2 min-w-0">
              <span className="w-[24px] h-[24px] rounded-[6px] bg-[#9E9E9E] flex items-center justify-center shrink-0">
                <Award className="w-3.5 h-3.5 text-[#333333] stroke-[2.2]" />
              </span>
              <span className="text-[12px] text-[#333333] truncate">
                {user.education}
              </span>
            </div>
          </div>

          {/* Il mio carattere */}
          <p className="text-center text-[13px] text-[#9A9A9A] mb-2">
            Il mio carattere
          </p>
          <div className="w-full rounded-[16px] bg-[#F4F4F4] border border-[#E7E7E7] px-2.5 py-3.5 grid grid-cols-5 gap-1.5 mb-5">
            {user.traits.slice(0, 5).map((trait) => (
              <div key={trait} className="flex flex-col items-center gap-1.5">
                <div className="w-[52px] h-[52px] rounded-full bg-[#DCDCDC]" />
                <span className="text-[11px] font-medium text-black text-center leading-tight truncate max-w-full">
                  {trait}
                </span>
              </div>
            ))}
          </div>

          {/* I miei hobby */}
          <p className="text-center text-[13px] text-[#9A9A9A] mb-2">
            I miei hobby
          </p>
          <div className="w-full rounded-[16px] bg-[#F4F4F4] border border-[#E7E7E7] px-2.5 py-3.5 grid grid-cols-5 gap-1.5 mb-6">
            {user.hobbies.slice(0, 5).map((hobby) => (
              <div key={hobby} className="flex flex-col items-center gap-1.5">
                <div className="w-[52px] h-[52px] rounded-full bg-[#DCDCDC]" />
                <span className="text-[11px] font-medium text-black text-center leading-tight line-clamp-2">
                  {hobby}
                </span>
              </div>
            ))}
          </div>

          {/* Post horizontal row */}
          <h3 className="text-[15px] font-medium text-black mb-2.5 px-0.5">
            Post
          </h3>
          <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-2">
            {user.posts.map((post) => (
              <div
                key={post.id}
                className="w-[138px] h-[176px] rounded-[12px] bg-[#DCDCDC] shrink-0 p-3 flex items-end"
              >
                <span className="text-[12px] font-medium text-black">
                  {post.description}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
