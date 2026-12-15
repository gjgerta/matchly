import React, { useRef, useState } from 'react';

interface SwipeableTabsProps {
  activeIndex: 0 | 1;
  onChangeIndex: (index: 0 | 1) => void;
  leftPane: React.ReactNode;
  rightPane: React.ReactNode;
  className?: string;
}

/**
 * Instagram-style horizontal two-pane swipeable container.
 * Supports both touch swipe and desktop pointer drag without hijacking vertical scroll.
 */
export const SwipeableTabs: React.FC<SwipeableTabsProps> = ({
  activeIndex,
  onChangeIndex,
  leftPane,
  rightPane,
  className = '',
}) => {
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const directionLockedRef = useRef<'none' | 'horizontal' | 'vertical'>('none');
  const pointerActiveRef = useRef(false);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Do not intercept clicks on inputs/buttons when simply tapping
    startXRef.current = e.clientX;
    startYRef.current = e.clientY;
    directionLockedRef.current = 'none';
    pointerActiveRef.current = true;
    setDragOffset(0);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerActiveRef.current) return;
    const dx = e.clientX - startXRef.current;
    const dy = e.clientY - startYRef.current;

    if (directionLockedRef.current === 'none') {
      if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        directionLockedRef.current = 'horizontal';
        setIsDragging(true);
      } else if (Math.abs(dy) > 10) {
        directionLockedRef.current = 'vertical';
        pointerActiveRef.current = false;
        return;
      } else {
        return;
      }
    }

    if (directionLockedRef.current === 'horizontal') {
      // Apply gentle resistance at edges
      let offset = dx;
      if (activeIndex === 0 && dx > 0) offset = dx * 0.22;
      if (activeIndex === 1 && dx < 0) offset = dx * 0.22;
      setDragOffset(offset);
    }
  };

  const handlePointerEnd = () => {
    if (!pointerActiveRef.current) return;
    pointerActiveRef.current = false;

    if (directionLockedRef.current === 'horizontal') {
      const threshold = 52;
      if (activeIndex === 0 && dragOffset < -threshold) {
        onChangeIndex(1);
      } else if (activeIndex === 1 && dragOffset > threshold) {
        onChangeIndex(0);
      }
    }

    directionLockedRef.current = 'none';
    setIsDragging(false);
    setDragOffset(0);
  };

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onPointerLeave={handlePointerEnd}
      className={`relative w-full overflow-hidden touch-pan-y ${className}`}
    >
      <div
        className="flex w-[200%]"
        style={{
          transform: `translate3d(calc(${activeIndex === 0 ? '0%' : '-50%'} + ${dragOffset}px), 0, 0)`,
          transition: isDragging
            ? 'none'
            : 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <div className="w-1/2 shrink-0">{leftPane}</div>
        <div className="w-1/2 shrink-0">{rightPane}</div>
      </div>
    </div>
  );
};
