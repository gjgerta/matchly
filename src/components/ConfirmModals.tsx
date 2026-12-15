import React from 'react';
import { ActiveModal } from '../types';

interface ConfirmModalsProps {
  modal: ActiveModal;
  onClose: () => void;
  onViewProfileAds: () => void;
  onConfirmDeleteAd: (adId: string) => void;
  onConfirmEditAd: (adId: string) => void;
  onConfirmUnblock: (chatId: string) => void;
  onConfirmBlock: (chatId: string) => void;
  onAfterUserBlocked: () => void;
  onConfirmLogout: () => void;
  onConfirmDeleteAccount: () => void;
}

/**
 * Centered wireframe confirmation & success modals matching PDF pages:
 * Pag. 8, 13, 14, 17, 18, 26, 27, 31, 32, 33
 */
export const ConfirmModals: React.FC<ConfirmModalsProps> = ({
  modal,
  onClose,
  onViewProfileAds,
  onConfirmDeleteAd,
  onConfirmEditAd,
  onConfirmUnblock,
  onConfirmBlock,
  onAfterUserBlocked,
  onConfirmLogout,
  onConfirmDeleteAccount,
}) => {
  if (!modal || modal.type === 'createAd' || modal.type === 'editAd') {
    return null;
  }

  return (
    <div
      className="absolute inset-0 z-[60] bg-black/45 backdrop-blur-[1px] flex items-center justify-center px-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[336px] rounded-[28px] bg-white px-6 py-8 shadow-[0_20px_50px_rgba(0,0,0,0.28)] flex flex-col items-center text-center"
      >
        {/* Pag. 8 — Pop-up Like / Match */}
        {modal.type === 'likeMatch' && (
          <>
            <h2 className="font-display text-[26px] font-extrabold text-black tracking-[-0.02em] mb-4">
              COMPLIMENTI!
            </h2>
            <p className="font-display text-[21px] font-bold text-black leading-snug mb-7">
              Adesso incrociamo le dita
            </p>
            <button
              type="button"
              onClick={onClose}
              className="px-7 h-[44px] rounded-full bg-[#686868] hover:bg-[#555555] active:scale-95 text-white font-display font-bold text-[15px] transition-all cursor-pointer"
            >
              Continua la tua ricerca
            </button>
          </>
        )}

        {/* Pag. 13 — Conferma Elimina Annuncio */}
        {modal.type === 'confirmDeleteAd' && (
          <>
            <h2 className="font-display text-[22px] font-extrabold text-black leading-snug mb-7 text-balance">
              Sei sicur* di voler eliminare l’annuncio?
            </h2>
            <div className="flex items-center justify-center gap-4 w-full">
              <button
                type="button"
                onClick={() => onConfirmDeleteAd(modal.adId)}
                className="flex-1 h-[46px] rounded-full bg-[#CCCCCC] hover:bg-[#BDBDBD] active:scale-95 text-white font-display font-bold text-[16px] transition-all cursor-pointer"
              >
                Elimina
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 h-[46px] rounded-full bg-[#666666] hover:bg-[#525252] active:scale-95 text-white font-display font-bold text-[16px] transition-all cursor-pointer"
              >
                Annulla
              </button>
            </div>
          </>
        )}

        {/* Pag. 14 — Annuncio Pubblicato */}
        {modal.type === 'adCreated' && (
          <>
            <h2 className="font-display text-[24px] font-extrabold text-black tracking-[-0.02em] mb-4">
              CONGRATULAZIONI!
            </h2>
            <p className="font-display text-[19px] font-bold text-black leading-snug mb-7 text-balance">
              Il tuo annuncio è stato creato con successo
            </p>
            <button
              type="button"
              onClick={onViewProfileAds}
              className="px-7 h-[44px] rounded-full bg-[#686868] hover:bg-[#555555] active:scale-95 text-white font-display font-bold text-[15px] transition-all cursor-pointer"
            >
              Visualizza sul profilo
            </button>
          </>
        )}

        {/* Pag. 17 — Annuncio Modificato */}
        {modal.type === 'adEdited' && (
          <>
            <h2 className="font-display text-[24px] font-extrabold text-black tracking-[-0.02em] mb-4">
              CONGRATULAZIONI!
            </h2>
            <p className="font-display text-[19px] font-bold text-black leading-snug mb-7 text-balance">
              Il tuo annuncio è stato modificato con successo
            </p>
            <button
              type="button"
              onClick={onViewProfileAds}
              className="px-7 h-[44px] rounded-full bg-[#686868] hover:bg-[#555555] active:scale-95 text-white font-display font-bold text-[15px] transition-all cursor-pointer"
            >
              Visualizza sul profilo
            </button>
          </>
        )}

        {/* Pag. 18 — Sblocca Utente */}
        {modal.type === 'confirmUnblock' && (
          <>
            <div className="w-[104px] h-[104px] rounded-full bg-[#D9D9D9] mb-6" />
            <h2 className="font-display text-[21px] font-extrabold text-black leading-snug mb-7 text-balance">
              Sei sicuro di voler sbloccare questo utente?
            </h2>
            <div className="flex items-center justify-center gap-4 w-full">
              <button
                type="button"
                onClick={() => onConfirmUnblock(modal.chatId)}
                className="flex-1 h-[46px] rounded-full bg-[#CCCCCC] hover:bg-[#BDBDBD] active:scale-95 text-white font-display font-bold text-[16px] transition-all cursor-pointer"
              >
                Sblocca
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 h-[46px] rounded-full bg-[#666666] hover:bg-[#525252] active:scale-95 text-white font-display font-bold text-[16px] transition-all cursor-pointer"
              >
                Annulla
              </button>
            </div>
          </>
        )}

        {/* Pag. 26 — Blocca Utente */}
        {modal.type === 'confirmBlock' && (
          <>
            <div className="w-[104px] h-[104px] rounded-full bg-[#D9D9D9] mb-6" />
            <h2 className="font-display text-[21px] font-extrabold text-black leading-snug mb-7 text-balance">
              Sei sicuro di voler bloccare questo utente?
            </h2>
            <div className="flex items-center justify-center gap-4 w-full">
              <button
                type="button"
                onClick={() => onConfirmBlock(modal.chatId)}
                className="flex-1 h-[46px] rounded-full bg-[#CCCCCC] hover:bg-[#BDBDBD] active:scale-95 text-white font-display font-bold text-[16px] transition-all cursor-pointer"
              >
                Blocca
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 h-[46px] rounded-full bg-[#666666] hover:bg-[#525252] active:scale-95 text-white font-display font-bold text-[16px] transition-all cursor-pointer"
              >
                Annulla
              </button>
            </div>
          </>
        )}

        {/* Pag. 27 — Utente Bloccato */}
        {modal.type === 'userBlocked' && (
          <>
            <h2 className="font-display text-[24px] font-extrabold text-black tracking-[-0.02em] mb-4">
              UTENTE BLOCCATO
            </h2>
            <p className="font-display text-[19px] font-bold text-black leading-snug mb-7 text-balance">
              Ci dispiace che il tuo match non sia andato a buon fine
            </p>
            <button
              type="button"
              onClick={onAfterUserBlocked}
              className="px-7 h-[44px] rounded-full bg-[#686868] hover:bg-[#555555] active:scale-95 text-white font-display font-bold text-[15px] transition-all cursor-pointer"
            >
              Cerca nuovi amici
            </button>
          </>
        )}

        {/* Pag. 31 — Conferma Logout */}
        {modal.type === 'confirmLogout' && (
          <>
            <div className="w-[104px] h-[104px] rounded-full bg-[#D9D9D9] mb-6" />
            <h2 className="font-display text-[21px] font-extrabold text-black leading-snug mb-7 text-balance">
              Sei sicuro di voler uscire dall’account?
            </h2>
            <div className="flex items-center justify-center gap-4 w-full">
              <button
                type="button"
                onClick={onConfirmLogout}
                className="flex-1 h-[46px] rounded-full bg-[#CCCCCC] hover:bg-[#BDBDBD] active:scale-95 text-white font-display font-bold text-[16px] transition-all cursor-pointer"
              >
                Logout
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 h-[46px] rounded-full bg-[#666666] hover:bg-[#525252] active:scale-95 text-white font-display font-bold text-[16px] transition-all cursor-pointer"
              >
                Annulla
              </button>
            </div>
          </>
        )}

        {/* Pag. 32 — Conferma Modifica Annuncio */}
        {modal.type === 'confirmEditAd' && (
          <>
            <div className="w-[104px] h-[104px] rounded-full bg-[#D9D9D9] mb-6" />
            <h2 className="font-display text-[21px] font-extrabold text-black leading-snug mb-7 text-balance">
              Sei sicuro di voler modificare il tuo annuncio?
            </h2>
            <div className="flex items-center justify-center gap-4 w-full">
              <button
                type="button"
                onClick={() => onConfirmEditAd(modal.adId)}
                className="flex-1 h-[46px] rounded-full bg-[#CCCCCC] hover:bg-[#BDBDBD] active:scale-95 text-white font-display font-bold text-[16px] transition-all cursor-pointer"
              >
                Modifica
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 h-[46px] rounded-full bg-[#666666] hover:bg-[#525252] active:scale-95 text-white font-display font-bold text-[16px] transition-all cursor-pointer"
              >
                Annulla
              </button>
            </div>
          </>
        )}

        {/* Pag. 33 — Conferma Elimina Account */}
        {modal.type === 'confirmDeleteAccount' && (
          <>
            <div className="w-[104px] h-[104px] rounded-full bg-[#D9D9D9] mb-6" />
            <h2 className="font-display text-[21px] font-extrabold text-black leading-snug mb-7 text-balance">
              Sei sicuro di voler eliminare l’account?
            </h2>
            <div className="flex items-center justify-center gap-4 w-full">
              <button
                type="button"
                onClick={onConfirmDeleteAccount}
                className="flex-1 h-[46px] rounded-full bg-[#CCCCCC] hover:bg-[#BDBDBD] active:scale-95 text-white font-display font-bold text-[16px] transition-all cursor-pointer"
              >
                Elimina
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 h-[46px] rounded-full bg-[#666666] hover:bg-[#525252] active:scale-95 text-white font-display font-bold text-[16px] transition-all cursor-pointer"
              >
                Annulla
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
