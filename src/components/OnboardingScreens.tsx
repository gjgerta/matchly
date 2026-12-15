import React, { useState } from 'react';
import { Check } from 'lucide-react';

interface SplashScreenProps {
  onContinue: () => void;
}

/** Pag. 1 — Splash Screen */
export const SplashScreen: React.FC<SplashScreenProps> = ({ onContinue }) => {
  return (
    <button
      type="button"
      onClick={onContinue}
      aria-label="Inizia matchly"
      className="flex-1 w-full h-full bg-white flex flex-col items-center justify-center cursor-pointer active:opacity-90 transition-opacity focus:outline-none"
    >
      <span className="font-display text-[44px] font-extrabold tracking-[-0.04em] text-black select-none">
        matchly
      </span>
    </button>
  );
};

interface LoginScreenProps {
  onLogin: (userName: string) => void;
}

/** Pag. 2 — Login */
export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('name.surname@gmail.com');
  const [password, setPassword] = useState('password');
  const [rememberMe, setRememberMe] = useState(false);
  const [forgotNotice, setForgotNotice] = useState(false);

  const deriveDisplayName = (rawEmail: string) => {
    const clean = rawEmail.trim();
    if (!clean || clean === 'name.surname@gmail.com') return 'nome';
    const local = clean.split('@')[0].split('.')[0];
    if (!local) return 'nome';
    return local.charAt(0).toUpperCase() + local.slice(1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(deriveDisplayName(email));
  };

  return (
    <div className="flex-1 w-full bg-white flex flex-col justify-between px-10 pt-16 pb-12 overflow-y-auto no-scrollbar">
      {/* Top logo */}
      <div className="flex flex-col items-center">
        <h1 className="font-display text-[40px] font-extrabold tracking-[-0.04em] text-black mb-14">
          matchly
        </h1>

        <form onSubmit={handleSubmit} className="w-full flex flex-col">
          {/* E-mail */}
          <label className="text-[13px] text-[#7A7A7A] mb-1">e-mail</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name.surname@gmail.com"
            className="w-full text-[18px] text-black bg-transparent border-b border-transparent focus:border-[#BDBDBD] pb-1.5 mb-6 outline-none transition-colors"
          />

          {/* Password */}
          <label className="text-[13px] text-[#7A7A7A] mb-1">password</label>
          <input
            type="text"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="password"
            className="w-full text-[18px] text-black bg-transparent border-b border-transparent focus:border-[#BDBDBD] pb-1.5 mb-6 outline-none transition-colors"
          />

          {/* Remember & Forgot */}
          <div className="flex items-center justify-between mb-9">
            <button
              type="button"
              onClick={() => setRememberMe((r) => !r)}
              className="flex items-center gap-2 text-[13px] text-[#7A7A7A] cursor-pointer py-1"
            >
              <span
                className={`w-[17px] h-[17px] rounded-[4px] border flex items-center justify-center transition-colors ${
                  rememberMe
                    ? 'bg-[#636363] border-[#636363] text-white'
                    : 'border-[#8C8C8C] bg-white'
                }`}
              >
                {rememberMe && <Check className="w-3 h-3 stroke-[3]" />}
              </span>
              <span>Ricordami</span>
            </button>

            <button
              type="button"
              onClick={() => setForgotNotice(true)}
              className="text-[12.5px] text-[#A3A3A3] hover:text-[#666666] transition-colors cursor-pointer py-1"
            >
              Password dimenticata?
            </button>
          </div>

          {forgotNotice && (
            <div className="mb-5 rounded-xl bg-[#F2F2F2] px-3.5 py-2.5 text-[12px] text-[#555555] flex items-center justify-between gap-2">
              <span>Link di recupero inviato a {email || 'la tua e-mail'}.</span>
              <button
                type="button"
                onClick={() => setForgotNotice(false)}
                className="font-semibold text-[#333333] underline cursor-pointer shrink-0"
              >
                OK
              </button>
            </div>
          )}

          {/* Primary Login Button */}
          <div className="flex justify-center">
            <button
              type="submit"
              className="min-w-[104px] h-[38px] px-7 rounded-full bg-[#636363] hover:bg-[#525252] active:scale-[0.97] text-white font-display font-bold text-[16px] transition-all cursor-pointer"
            >
              Log in
            </button>
          </div>
        </form>
      </div>

      {/* Bottom social + Create account */}
      <div className="flex flex-col items-center mt-10">
        <p className="text-[14px] text-[#8E8E8E] mb-6">Log in with</p>

        <div className="flex items-center justify-center gap-10 mb-12">
          {['Google', 'Apple', 'Facebook'].map((provider) => (
            <button
              key={provider}
              type="button"
              aria-label={`Accedi con ${provider}`}
              onClick={() => onLogin(deriveDisplayName(email))}
              className="w-[44px] h-[44px] rounded-full bg-[#D9D9D9] hover:bg-[#C8C8C8] active:scale-95 transition-all cursor-pointer"
            />
          ))}
        </div>

        <p className="text-[14px] text-[#7A7A7A] mb-3">Non hai un account?</p>
        <button
          type="button"
          onClick={() => onLogin(deriveDisplayName(email))}
          className="w-[186px] h-[38px] rounded-full bg-[#636363] hover:bg-[#525252] active:scale-[0.97] text-white font-display font-bold text-[15px] transition-all cursor-pointer"
        >
          Crea account
        </button>
      </div>
    </div>
  );
};

interface WelcomeScreenProps {
  userName: string;
  onStart: () => void;
}

/** Pag. 3 — Benvenuto / Intro */
export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ userName, onStart }) => {
  return (
    <div className="flex-1 w-full bg-white flex flex-col items-center justify-between px-8 pt-20 pb-14">
      <div />
      <div className="text-center">
        <h1 className="font-display text-[36px] leading-[1.18] font-extrabold tracking-[-0.02em] text-black">
          Benvenuto
          <br />
          {userName || 'nome'}
        </h1>
      </div>

      <button
        type="button"
        onClick={onStart}
        className="w-[128px] h-[38px] rounded-full bg-[#636363] hover:bg-[#525252] active:scale-[0.97] text-white font-display font-bold text-[16px] transition-all cursor-pointer"
      >
        Inizia
      </button>
    </div>
  );
};
