import React, { useEffect, useState } from 'react';
import { RotateCcw, Wifi, Signal } from 'lucide-react';

interface IPhoneFrameProps {
  children: React.ReactNode;
  onReset: () => void;
  statusBarDark?: boolean;
  statusBarBgClass?: string;
}

export const IPhoneFrame: React.FC<IPhoneFrameProps> = ({
  children,
  onReset,
  statusBarDark = true,
  statusBarBgClass = 'bg-white',
}) => {
  const [scale, setScale] = useState(1);
  const [isMobileViewport, setIsMobileViewport] = useState(false);

  useEffect(() => {
    const updateScale = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      if (vw <= 480) {
        setIsMobileViewport(true);
        setScale(1);
        return;
      }
      setIsMobileViewport(false);
      // iPhone 17 frame outer size: 422 x 880
      const targetW = 422;
      const targetH = 880;
      const paddingY = 48;
      const paddingX = 32;
      const s = Math.min(1, (vh - paddingY) / targetH, (vw - paddingX) / targetW);
      setScale(Math.max(0.62, s));
    };
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  if (isMobileViewport) {
    return (
      <div className="relative h-[100dvh] w-full overflow-hidden bg-white flex flex-col">
        <button
          type="button"
          onClick={onReset}
          aria-label="Reset Prototipo"
          title="Reset Prototipo"
          className="fixed top-2 right-2 z-[90] flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-[#555555] shadow-sm border border-black/10 backdrop-blur-sm active:scale-95 transition-transform"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
        <div className="relative flex-1 w-full overflow-hidden flex flex-col">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#EAEAEA] flex items-center justify-center p-4 select-none">
      {/* Subtle ambient background surface */}
      <div
        className="pointer-events-none fixed inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, #F8F8F8 0%, #E5E5E5 60%, #DCDCDC 100%)',
        }}
      />

      {/* Discreet Reset Prototipo button external to the iPhone frame */}
      <button
        type="button"
        onClick={onReset}
        className="fixed top-5 right-6 z-[90] inline-flex items-center gap-2 rounded-full bg-white/90 hover:bg-white px-4 py-2 text-xs font-medium text-[#3A3A3A] shadow-sm border border-black/10 backdrop-blur-md transition-all duration-150 hover:shadow active:scale-95 cursor-pointer"
      >
        <RotateCcw className="w-3.5 h-3.5 text-[#555555]" />
        <span className="whitespace-nowrap">Reset Prototipo</span>
      </button>

      {/* Scaled iPhone 17 Device Frame */}
      <div
        className="relative flex items-center justify-center transition-transform duration-200"
        style={{
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
        }}
      >
        {/* Side Hardware Buttons */}
        {/* Action button */}
        <div className="absolute -left-[3px] top-[148px] w-[3px] h-[28px] bg-[#2D2D30] rounded-l-sm" />
        {/* Volume Up */}
        <div className="absolute -left-[3px] top-[198px] w-[3px] h-[54px] bg-[#2D2D30] rounded-l-sm" />
        {/* Volume Down */}
        <div className="absolute -left-[3px] top-[266px] w-[3px] h-[54px] bg-[#2D2D30] rounded-l-sm" />
        {/* Power Button */}
        <div className="absolute -right-[3px] top-[214px] w-[3px] h-[82px] bg-[#2D2D30] rounded-r-sm" />

        {/* Outer Titanium Bezel */}
        <div className="relative w-[416px] h-[874px] rounded-[58px] bg-[#1D1D1F] p-[11px] shadow-[0_32px_70px_-15px_rgba(0,0,0,0.38),0_0_0_1px_rgba(255,255,255,0.12)_inset,0_0_0_2px_#3A3A3D]">
          {/* Inner Display Screen (394 x 852 — iPhone 17 logical proportions) */}
          <div className="relative w-full h-full rounded-[47px] bg-white overflow-hidden flex flex-col">
            {/* iOS Status Bar + Dynamic Island */}
            <div
              className={`relative z-40 shrink-0 h-[50px] w-full px-7 flex items-center justify-between pointer-events-none select-none transition-colors duration-150 ${statusBarBgClass} ${
                statusBarDark ? 'text-[#111111]' : 'text-white'
              }`}
            >
              <span className="text-[14px] font-semibold tracking-tight tabular-nums pl-1">
                9:41
              </span>

              {/* Dynamic Island */}
              <div className="absolute left-1/2 -translate-x-1/2 top-[11px] w-[114px] h-[32px] bg-[#0B0B0C] rounded-full flex items-center justify-end pr-3 shadow-inner">
                <div className="w-[10px] h-[10px] rounded-full bg-[#1C2130] ring-1 ring-white/10" />
              </div>

              <div className="flex items-center gap-1.5 pr-0.5">
                <Signal className="w-3.5 h-3.5 stroke-[2.2]" />
                <Wifi className="w-3.5 h-3.5 stroke-[2.2]" />
                {/* Battery icon */}
                <div className="flex items-center gap-[1.5px]">
                  <div
                    className={`w-[22px] h-[11px] rounded-[3.5px] border p-[1.5px] flex items-center ${
                      statusBarDark ? 'border-[#111111]/80' : 'border-white/80'
                    }`}
                  >
                    <div
                      className={`h-full w-[82%] rounded-[1.5px] ${
                        statusBarDark ? 'bg-[#111111]' : 'bg-white'
                      }`}
                    />
                  </div>
                  <div
                    className={`w-[1.5px] h-[4px] rounded-r-full ${
                      statusBarDark ? 'bg-[#111111]/70' : 'bg-white/70'
                    }`}
                  />
                </div>
              </div>
            </div>

            {/* App Screen Viewport */}
            <div className="relative flex-1 w-full overflow-hidden flex flex-col">
              {children}
            </div>

            {/* Home Indicator Safe Area Overlay */}
            <div className="pointer-events-none absolute bottom-1.5 left-1/2 -translate-x-1/2 z-50 w-[134px] h-[4.5px] rounded-full bg-[#111111]/85" />
          </div>
        </div>
      </div>
    </div>
  );
};
