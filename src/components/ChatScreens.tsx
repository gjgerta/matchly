import React, { useEffect, useRef, useState } from 'react';
import {
  Ban,
  ChevronLeft,
  Cloud,
  Delete,
  Globe,
  Image as ImageIcon,
  Keyboard,
  Mic,
  MoreVertical,
  Pin,
  Plus,
  Radio,
  Smile,
  Star,
  Trash2,
  VolumeX,
  ArrowUp,
  CornerDownLeft,
  Check,
} from 'lucide-react';
import { ChatConversation } from '../types';
import { SwipeableTabs } from './SwipeableTabs';

interface ChatListScreenProps {
  activeSubTab: 0 | 1; // 0 = In corso (Pag. 19), 1 = Bloccate (Pag. 20)
  onChangeSubTab: (idx: 0 | 1) => void;
  chats: ChatConversation[];
  onOpenChat: (chatId: string) => void;
  onOpenProfile: (userId: string) => void;
  onRequestUnblock: (chatId: string) => void;
  onDeleteBlockedChat: (chatId: string) => void;
}

/** Pag. 19 (In corso) & Pag. 20 (Bloccate) — Lista Chat with horizontal swipe */
export const ChatListScreen: React.FC<ChatListScreenProps> = ({
  activeSubTab,
  onChangeSubTab,
  chats,
  onOpenChat,
  onOpenProfile,
  onRequestUnblock,
  onDeleteBlockedChat,
}) => {
  const activeChats = chats
    .filter((c) => !c.blocked)
    .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));
  const blockedChats = chats.filter((c) => c.blocked);

  return (
    <div className="flex-1 w-full bg-white flex flex-col overflow-hidden">
      {/* Header + Segmented Pill Toggle */}
      <div className="shrink-0 px-4 pt-3 pb-4 bg-white z-10">
        <h1 className="font-display text-[22px] font-extrabold text-black mb-4 px-0.5">
          Chat
        </h1>

        <div className="relative w-full h-[42px] rounded-full bg-[#B4B4B4] p-0.5 grid grid-cols-2">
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
            <Cloud className="w-[18px] h-[18px] stroke-[1.9]" />
            <span>In corso</span>
          </button>

          <button
            type="button"
            onClick={() => onChangeSubTab(1)}
            className="relative z-10 flex items-center justify-center gap-2.5 text-[14.5px] font-medium text-black cursor-pointer whitespace-nowrap"
          >
            <Ban className="w-[18px] h-[18px] stroke-[2]" />
            <span>Bloccate</span>
          </button>
        </div>
      </div>

      {/* Swipeable Panes */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-28">
        <SwipeableTabs
          activeIndex={activeSubTab}
          onChangeIndex={onChangeSubTab}
          leftPane={
            /* Pag. 19 — Active Chats */
            <div className="px-4 pt-2 pb-4 flex flex-col gap-3.5">
              {activeChats.length === 0 ? (
                <div className="rounded-2xl bg-[#F2F2F2] p-6 text-center text-[13.5px] text-[#7A7A7A]">
                  Nessuna conversazione attiva al momento.
                </div>
              ) : (
                activeChats.map((chat) => (
                  <div
                    key={chat.id}
                    onClick={() => onOpenChat(chat.id)}
                    className="w-full rounded-[14px] bg-[#DCDCDC] px-4 py-3.5 flex items-center justify-between gap-3 cursor-pointer active:scale-[0.99] transition-transform"
                  >
                    <div className="flex items-center gap-4 min-w-0 flex-1">
                      <button
                        type="button"
                        aria-label={`Profilo di ${chat.name}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenProfile(chat.userId);
                        }}
                        className="w-[50px] h-[50px] rounded-full bg-[#6E6E6E] hover:opacity-90 active:scale-95 shrink-0 transition-all cursor-pointer"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline gap-2.5">
                          <span className="font-display text-[15.5px] font-bold text-black truncate">
                            {chat.name}
                          </span>
                          <span className="text-[11px] text-[#8E8E8E] whitespace-nowrap shrink-0">
                            {chat.status}
                          </span>
                        </div>
                        <p className="text-[13px] text-[#333333] mt-1 truncate">
                          {chat.preview}
                        </p>
                      </div>
                    </div>

                    {/* Subtle state icons if pinned / favorite / muted */}
                    {(chat.pinned || chat.favorite || chat.muted) && (
                      <div className="flex items-center gap-1.5 text-[#666666] shrink-0">
                        {chat.pinned && <Pin className="w-3.5 h-3.5" />}
                        {chat.favorite && <Star className="w-3.5 h-3.5 fill-[#666666]" />}
                        {chat.muted && <VolumeX className="w-3.5 h-3.5" />}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          }
          rightPane={
            /* Pag. 20 — Blocked Chats */
            <div className="px-4 pt-2 pb-4 flex flex-col gap-3.5">
              {blockedChats.length === 0 ? (
                <div className="rounded-2xl bg-[#F2F2F2] p-6 text-center text-[13.5px] text-[#7A7A7A]">
                  Nessun utente bloccato.
                </div>
              ) : (
                blockedChats.map((chat) => (
                  <div
                    key={chat.id}
                    className="w-full rounded-[14px] bg-[#DCDCDC] px-4 py-3.5 flex items-center justify-between gap-2.5"
                  >
                    <div className="flex items-center gap-3.5 min-w-0 flex-1">
                      <button
                        type="button"
                        aria-label={`Profilo di ${chat.name}`}
                        onClick={() => onOpenProfile(chat.userId)}
                        className="w-[50px] h-[50px] rounded-full bg-[#6E6E6E] hover:opacity-90 active:scale-95 shrink-0 transition-all cursor-pointer"
                      />
                      <div className="min-w-0 flex-1">
                        <span className="block font-display text-[15.5px] font-bold text-black truncate">
                          {chat.name}
                        </span>
                        <p className="text-[13px] text-[#333333] mt-1 truncate">
                          {chat.preview}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onRequestUnblock(chat.id)}
                        className="h-[28px] px-3.5 rounded-full bg-[#666666] hover:bg-[#525252] active:scale-95 text-[12.5px] font-medium text-white transition-all cursor-pointer"
                      >
                        Sblocca
                      </button>
                      <button
                        type="button"
                        aria-label="Elimina chat bloccata"
                        onClick={() => onDeleteBlockedChat(chat.id)}
                        className="w-[32px] h-[32px] rounded-full hover:bg-black/10 active:scale-90 flex items-center justify-center text-[#222222] transition-all cursor-pointer"
                      >
                        <Trash2 className="w-[17px] h-[17px] stroke-[1.8]" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          }
        />
      </div>
    </div>
  );
};

/* ---------- PAG. 21, 22, 23, 24, 25 — CONVERSAZIONE APERTA ---------- */

interface ChatRoomScreenProps {
  chat: ChatConversation;
  onBack: () => void;
  onOpenProfile: (userId: string) => void;
  onSendMessage: (
    chatId: string,
    type: 'text' | 'photo' | 'voice',
    content: string,
    duration?: string
  ) => void;
  onToggleFavorite: (chatId: string) => void;
  onTogglePinned: (chatId: string) => void;
  onToggleMuted: (chatId: string) => void;
  onRequestBlock: (chatId: string) => void;
}

const KEY_ROWS_UPPER = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
];

const KEY_ROWS_LOWER = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm'],
];

const KEY_ROWS_NUM = [
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
  ['-', '/', ':', ';', '(', ')', '€', '&', '@'],
  ['.', ',', '?', '!', "'", '"', '#'],
];

const QUICK_EMOJIS = ['😊', '👋', '❤️', '🙌', '😂', '✨', '☕', '🏠'];

/** Pag. 21, 22, 23, 24, 25 — Interactive Chat Conversation */
export const ChatRoomScreen: React.FC<ChatRoomScreenProps> = ({
  chat,
  onBack,
  onOpenProfile,
  onSendMessage,
  onToggleFavorite,
  onTogglePinned,
  onToggleMuted,
  onRequestBlock,
}) => {
  // Interactive states corresponding to Pag. 21-25
  const [inputMode, setInputMode] = useState<'text' | 'voice'>('text'); // Pag. 21 vs Pag. 22
  const [keyboardOpen, setKeyboardOpen] = useState(false);              // Pag. 23 / 24
  const [isUppercase, setIsUppercase] = useState(true);                 // Pag. 23 (Upper) vs Pag. 24 (Lower)
  const [isNumeric, setIsNumeric] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);                      // Pag. 25
  const [emojiTrayOpen, setEmojiTrayOpen] = useState(false);
  const [attachTrayOpen, setAttachTrayOpen] = useState(false);

  const [draft, setDraft] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [playingVoiceId, setPlayingVoiceId] = useState<string | null>(null);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chat.messages.length, keyboardOpen, emojiTrayOpen, attachTrayOpen]);

  useEffect(() => {
    if (!isRecording) return;
    const timer = window.setInterval(() => {
      setRecordSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRecording]);

  const showToast = (msg: string) => {
    setActionFeedback(msg);
    window.setTimeout(() => setActionFeedback(null), 1900);
  };

  const handleSendText = () => {
    const clean = draft.trim();
    if (!clean) return;
    onSendMessage(chat.id, 'text', clean);
    setDraft('');
    setIsUppercase(true);
  };

  const handleVirtualKey = (key: string) => {
    setDraft((prev) => prev + key);
    if (isUppercase && !isNumeric) {
      setIsUppercase(false); // Realistic iOS auto-lowercase after first char (Pag. 23 -> Pag. 24!)
    }
  };

  const handleBackspace = () => {
    setDraft((prev) => prev.slice(0, -1));
  };

  const handleVoicePillClick = () => {
    if (!isRecording) {
      setIsRecording(true);
      setRecordSeconds(1);
    } else {
      const secs = Math.max(1, recordSeconds);
      const formatted = `0:${secs < 10 ? `0${secs}` : secs}`;
      setIsRecording(false);
      setRecordSeconds(0);
      onSendMessage(chat.id, 'voice', 'Messaggio vocale', formatted);
    }
  };

  const handlePlayVoice = (id: string) => {
    setPlayingVoiceId(id);
    window.setTimeout(() => {
      setPlayingVoiceId((curr) => (curr === id ? null : curr));
    }, 1800);
  };

  const keyRows = isNumeric
    ? KEY_ROWS_NUM
    : isUppercase
    ? KEY_ROWS_UPPER
    : KEY_ROWS_LOWER;

  return (
    <div className="relative flex-1 w-full bg-white flex flex-col overflow-hidden">
      {/* Top Chat Header */}
      <header className="relative shrink-0 px-4 pt-3 pb-3 flex items-center justify-between bg-white z-30">
        <button
          type="button"
          onClick={onBack}
          aria-label="Torna alle chat"
          className="w-[42px] h-[42px] rounded-full bg-[#DFDFDF] hover:bg-[#D2D2D2] active:scale-95 wireframe-circle-shadow flex items-center justify-center transition-all cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5 text-black stroke-[2.6]" />
        </button>

        <button
          type="button"
          onClick={() => onOpenProfile(chat.userId)}
          className="font-display text-[19px] font-extrabold text-black hover:opacity-75 transition-opacity cursor-pointer"
        >
          {chat.handle}
        </button>

        <button
          type="button"
          onClick={() => {
            setMenuOpen((o) => !o);
            setKeyboardOpen(false);
            setEmojiTrayOpen(false);
            setAttachTrayOpen(false);
          }}
          aria-label="Opzioni chat"
          className="w-[38px] h-[38px] rounded-full hover:bg-black/5 active:scale-90 flex items-center justify-center text-[#555555] transition-all cursor-pointer"
        >
          <MoreVertical className="w-5 h-5" />
        </button>

        {/* Pag. 25 — Three-Dots Dropdown Popover */}
        {menuOpen && (
          <>
            <div
              className="fixed inset-0 z-30"
              onClick={() => setMenuOpen(false)}
            />
            <div className="absolute right-4 top-[58px] z-40 w-[200px] rounded-[18px] bg-white shadow-[0_12px_32px_rgba(0,0,0,0.2)] border border-black/5 p-3 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  onToggleFavorite(chat.id);
                  setMenuOpen(false);
                  showToast(
                    chat.favorite
                      ? 'Rimosso dai preferiti'
                      : 'Aggiunto ai preferiti'
                  );
                }}
                className="w-full h-[32px] px-3 rounded-full bg-[#C8C8C8] hover:bg-[#B8B8B8] active:scale-[0.98] text-[12.5px] font-medium text-[#222222] flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                {chat.favorite && <Check className="w-3.5 h-3.5" />}
                <span>Aggiungi ai preferiti</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onTogglePinned(chat.id);
                  setMenuOpen(false);
                  showToast(chat.pinned ? 'Chat rimossa dai pin' : 'Chat pinnata');
                }}
                className="w-full h-[32px] px-3 rounded-full bg-[#C8C8C8] hover:bg-[#B8B8B8] active:scale-[0.98] text-[12.5px] font-medium text-[#222222] flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                {chat.pinned && <Check className="w-3.5 h-3.5" />}
                <span>Pinna la chat</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onToggleMuted(chat.id);
                  setMenuOpen(false);
                  showToast(
                    chat.muted ? 'Notifiche riattivate' : 'Notifiche silenziate'
                  );
                }}
                className="w-full h-[32px] px-3 rounded-full bg-[#C8C8C8] hover:bg-[#B8B8B8] active:scale-[0.98] text-[12.5px] font-medium text-[#222222] flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                {chat.muted && <Check className="w-3.5 h-3.5" />}
                <span>Silenzia le notifiche</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onRequestBlock(chat.id);
                }}
                className="w-full h-[32px] px-3 rounded-full bg-[#C8C8C8] hover:bg-[#B8B8B8] active:scale-[0.98] text-[12.5px] font-medium text-[#222222] flex items-center justify-center transition-all cursor-pointer"
              >
                Blocca
              </button>
            </div>
          </>
        )}
      </header>

      {/* Subtle status feedback banner */}
      {actionFeedback && (
        <div className="mx-auto mb-1 px-3.5 py-1 rounded-full bg-[#5B5B5B] text-white text-[11.5px] font-medium shadow">
          {actionFeedback}
        </div>
      )}

      {/* Scrollable Messages Area */}
      <div
        onClick={() => {
          setKeyboardOpen(false);
          setEmojiTrayOpen(false);
          setAttachTrayOpen(false);
        }}
        className="flex-1 overflow-y-auto no-scrollbar px-4 pt-4 pb-4 flex flex-col gap-3.5"
      >
        {chat.messages.map((msg, idx) => {
          const prevMsg = idx > 0 ? chat.messages[idx - 1] : null;
          const showAvatar = !prevMsg || prevMsg.sender !== msg.sender;

          if (msg.sender === 'other') {
            return (
              <div key={msg.id} className="flex items-start gap-3 max-w-[85%]">
                {showAvatar ? (
                  <button
                    type="button"
                    aria-label="Apri profilo"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenProfile(chat.userId);
                    }}
                    className="w-[38px] h-[38px] rounded-[11px] bg-[#6E6E6E] shrink-0 cursor-pointer hover:opacity-90"
                  />
                ) : (
                  <div className="w-[38px] shrink-0" />
                )}

                {msg.type === 'photo' ? (
                  <div className="relative w-[196px] h-[116px] rounded-[10px] rounded-tl-[2px] bg-[#DCDCDC] flex items-center justify-center text-[15px] text-black">
                    {msg.content || 'Foto'}
                  </div>
                ) : (
                  <div className="relative rounded-[16px] rounded-tl-[4px] bg-[#DCDCDC] px-3.5 py-2 text-[15px] text-black leading-snug">
                    {msg.content}
                  </div>
                )}
              </div>
            );
          }

          // Sent by 'me' (right-aligned)
          return (
            <div
              key={msg.id}
              className="flex items-start justify-end gap-3 ml-auto max-w-[85%]"
            >
              {msg.type === 'photo' ? (
                <div className="w-[178px] h-[104px] rounded-[10px] rounded-tr-[2px] bg-[#DCDCDC] flex items-center justify-center text-[14px] text-black">
                  {msg.content || 'Foto'}
                </div>
              ) : msg.type === 'voice' ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePlayVoice(msg.id);
                  }}
                  className={`min-w-[106px] h-[32px] rounded-[16px] rounded-tr-[4px] px-3 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    playingVoiceId === msg.id
                      ? 'bg-[#BDBDBD]'
                      : 'bg-[#DCDCDC] hover:bg-[#D0D0D0]'
                  }`}
                >
                  <span className="text-[11px] text-[#555555] tabular-nums">
                    {playingVoiceId === msg.id
                      ? 'In riproduzione...'
                      : msg.duration || '0:08'}
                  </span>
                  <Radio
                    className={`w-4 h-4 text-black ${
                      playingVoiceId === msg.id ? 'animate-pulse' : ''
                    }`}
                  />
                </button>
              ) : (
                <div className="rounded-[16px] rounded-tr-[4px] bg-[#DCDCDC] px-3.5 py-2 text-[15px] text-black leading-snug">
                  {msg.content}
                </div>
              )}

              {showAvatar ? (
                <div className="w-[38px] h-[38px] rounded-[11px] bg-[#6E6E6E] shrink-0" />
              ) : (
                <div className="w-[38px] shrink-0" />
              )}
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Emoji Tray */}
      {emojiTrayOpen && (
        <div className="shrink-0 mx-4 mb-2 px-3 py-2 rounded-2xl bg-[#F3F3F3] border border-black/5 flex items-center justify-between">
          {QUICK_EMOJIS.map((emoji) => (
            <button
              key={emoji}
              type="button"
              onClick={() => {
                setDraft((d) => d + emoji);
                setInputMode('text');
              }}
              className="w-[34px] h-[34px] rounded-full hover:bg-black/10 active:scale-90 text-[18px] flex items-center justify-center transition-all cursor-pointer"
            >
              {emoji}
            </button>
          ))}
        </div>
      )}

      {/* Quick Attachment Tray (+ button) */}
      {attachTrayOpen && (
        <div className="shrink-0 mx-4 mb-2 p-2.5 rounded-2xl bg-[#F3F3F3] border border-black/5 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              onSendMessage(chat.id, 'photo', 'Foto');
              setAttachTrayOpen(false);
            }}
            className="flex-1 h-[38px] rounded-xl bg-white hover:bg-[#EAEAEA] text-[13px] font-medium text-[#222222] flex items-center justify-center gap-2 shadow-xs cursor-pointer"
          >
            <ImageIcon className="w-4 h-4" />
            <span>Invia Foto</span>
          </button>
          <button
            type="button"
            onClick={() => {
              onSendMessage(chat.id, 'voice', 'Messaggio vocale', '0:05');
              setAttachTrayOpen(false);
            }}
            className="flex-1 h-[38px] rounded-xl bg-white hover:bg-[#EAEAEA] text-[13px] font-medium text-[#222222] flex items-center justify-center gap-2 shadow-xs cursor-pointer"
          >
            <Mic className="w-4 h-4" />
            <span>Vocale rapido</span>
          </button>
        </div>
      )}

      {/* Bottom Input Bar (Pag. 21 Text Mode / Pag. 22 Voice Mode) */}
      <div
        className={`shrink-0 px-3.5 pt-2 bg-white flex items-center gap-2 ${
          keyboardOpen ? 'pb-2' : 'pb-6'
        }`}
      >
        {/* Left Circle: Audio-Wave (Pag. 21) <-> Keyboard (Pag. 22) */}
        <button
          type="button"
          aria-label={
            inputMode === 'text' ? 'Passa a messaggio vocale' : 'Passa a tastiera'
          }
          onClick={() => {
            if (inputMode === 'text') {
              setInputMode('voice');
              setKeyboardOpen(false);
              setEmojiTrayOpen(false);
              setAttachTrayOpen(false);
            } else {
              setInputMode('text');
              setIsRecording(false);
              setRecordSeconds(0);
            }
          }}
          className="w-[38px] h-[38px] rounded-full bg-[#A6A6A6] hover:bg-[#939393] active:scale-95 text-white flex items-center justify-center shrink-0 transition-all cursor-pointer"
        >
          {inputMode === 'text' ? (
            <Radio className="w-[20px] h-[20px] stroke-[2]" />
          ) : (
            <Keyboard className="w-[19px] h-[19px] stroke-[2]" />
          )}
        </button>

        {/* Center Input Pill: "Chatting..." (Pag. 21/23/24) or "Voice..." (Pag. 22) */}
        {inputMode === 'text' ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendText();
            }}
            className="flex-1 h-[38px] rounded-full bg-[#A6A6A6] px-4 flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={draft}
              onFocus={() => {
                setKeyboardOpen(true);
                setEmojiTrayOpen(false);
                setAttachTrayOpen(false);
              }}
              onClick={() => {
                setKeyboardOpen(true);
                setEmojiTrayOpen(false);
                setAttachTrayOpen(false);
              }}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Chatting..."
              className="w-full bg-transparent text-[15px] text-white placeholder:text-white/85 outline-none"
            />
            {draft.trim().length > 0 && (
              <button
                type="submit"
                aria-label="Invia messaggio"
                className="text-white font-semibold text-[12px] px-2 py-0.5 rounded-full bg-black/25 hover:bg-black/35 cursor-pointer shrink-0"
              >
                Invia
              </button>
            )}
          </form>
        ) : (
          <button
            type="button"
            onClick={handleVoicePillClick}
            className={`flex-1 h-[38px] rounded-full px-4 flex items-center justify-between text-[15px] text-white transition-all cursor-pointer ${
              isRecording
                ? 'bg-[#636363] animate-pulse'
                : 'bg-[#A6A6A6] hover:bg-[#959595]'
            }`}
          >
            <span>
              {isRecording
                ? `Registrazione 0:${recordSeconds < 10 ? `0${recordSeconds}` : recordSeconds} · Tocca per inviare`
                : 'Voice...'}
            </span>
            {isRecording && <Mic className="w-4 h-4 text-white shrink-0" />}
          </button>
        )}

        {/* Right Smiley Button */}
        <button
          type="button"
          aria-label="Emoji"
          onClick={() => {
            setEmojiTrayOpen((o) => !o);
            setAttachTrayOpen(false);
          }}
          className="w-[38px] h-[38px] rounded-full bg-[#A6A6A6] hover:bg-[#939393] active:scale-95 text-white flex items-center justify-center shrink-0 transition-all cursor-pointer"
        >
          <Smile className="w-[21px] h-[21px] stroke-[2]" />
        </button>

        {/* Right + Attachment Button */}
        <button
          type="button"
          aria-label="Allega foto o vocale"
          onClick={() => {
            setAttachTrayOpen((o) => !o);
            setEmojiTrayOpen(false);
          }}
          className="w-[38px] h-[38px] rounded-full bg-[#A6A6A6] hover:bg-[#939393] active:scale-95 text-white flex items-center justify-center shrink-0 transition-all cursor-pointer"
        >
          <Plus className="w-[22px] h-[22px] stroke-[2.2]" />
        </button>
      </div>

      {/* Pag. 23 & Pag. 24 — Virtual Italian iOS QWERTY Keyboard */}
      {keyboardOpen && inputMode === 'text' && (
        <div className="shrink-0 w-full bg-[#F5F5F5] border-t border-black/5 px-1.5 pt-2.5 pb-6 flex flex-col gap-2 select-none">
          {/* Row 1 (10 keys) */}
          <div className="grid grid-cols-10 gap-1">
            {keyRows[0].map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => handleVirtualKey(k)}
                className="h-[42px] rounded-[9px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.16)] active:bg-[#E2E2E2] text-[17px] font-normal text-black flex items-center justify-center cursor-pointer"
              >
                {k}
              </button>
            ))}
          </div>

          {/* Row 2 (9 keys centered) */}
          <div className="px-4 grid grid-cols-9 gap-1">
            {keyRows[1].map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => handleVirtualKey(k)}
                className="h-[42px] rounded-[9px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.16)] active:bg-[#E2E2E2] text-[17px] font-normal text-black flex items-center justify-center cursor-pointer"
              >
                {k}
              </button>
            ))}
          </div>

          {/* Row 3 (Shift + 7 keys + Backspace) */}
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Maiuscole/Minuscole"
              onClick={() => {
                if (isNumeric) {
                  setIsNumeric(false);
                } else {
                  setIsUppercase((u) => !u);
                }
              }}
              className={`w-[42px] h-[42px] rounded-[9px] shadow-[0_1px_2px_rgba(0,0,0,0.16)] flex items-center justify-center cursor-pointer ${
                isUppercase && !isNumeric
                  ? 'bg-[#DCDCDC] text-black'
                  : 'bg-white text-[#333333]'
              }`}
            >
              <ArrowUp className="w-4 h-4 stroke-[2.2]" />
            </button>

            <div className="flex-1 grid grid-cols-7 gap-1">
              {keyRows[2].map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => handleVirtualKey(k)}
                  className="h-[42px] rounded-[9px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.16)] active:bg-[#E2E2E2] text-[17px] font-normal text-black flex items-center justify-center cursor-pointer"
                >
                  {k}
                </button>
              ))}
            </div>

            <button
              type="button"
              aria-label="Cancella"
              onClick={handleBackspace}
              className="w-[42px] h-[42px] rounded-[9px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.16)] active:bg-[#E2E2E2] text-black flex items-center justify-center cursor-pointer"
            >
              <Delete className="w-4 h-4 stroke-[1.9]" />
            </button>
          </div>

          {/* Row 4 (123, Emoji, Space IT, Return) */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsNumeric((n) => !n)}
              className="w-[46px] h-[42px] rounded-[9px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.16)] active:bg-[#E2E2E2] text-[13px] font-medium text-black flex items-center justify-center cursor-pointer"
            >
              {isNumeric ? 'ABC' : '123'}
            </button>

            <button
              type="button"
              aria-label="Emoji tastiera"
              onClick={() => setEmojiTrayOpen((o) => !o)}
              className="w-[42px] h-[42px] rounded-[9px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.16)] active:bg-[#E2E2E2] text-black flex items-center justify-center cursor-pointer"
            >
              <Smile className="w-5 h-5 stroke-[1.7]" />
            </button>

            <button
              type="button"
              onClick={() => setDraft((d) => d + ' ')}
              className="relative flex-1 h-[42px] rounded-[9px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.16)] active:bg-[#E2E2E2] flex items-center justify-end pr-2.5 cursor-pointer"
            >
              <span className="text-[11px] font-medium text-[#555555]">IT</span>
            </button>

            <button
              type="button"
              aria-label="Invia"
              onClick={handleSendText}
              className="w-[82px] h-[42px] rounded-[9px] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.16)] active:bg-[#DCDCDC] text-black flex items-center justify-center cursor-pointer"
            >
              <CornerDownLeft className="w-5 h-5 stroke-[1.8]" />
            </button>
          </div>

          {/* Row 5 (Globe & Mic matching Pag. 23/24) */}
          <div className="flex items-center justify-between px-8 pt-1 text-[#666666]">
            <button
              type="button"
              aria-label="Cambia lingua"
              onClick={() => setIsUppercase((u) => !u)}
              className="p-1.5 hover:text-black cursor-pointer"
            >
              <Globe className="w-5 h-5 stroke-[1.6]" />
            </button>
            <button
              type="button"
              aria-label="Passa a vocale"
              onClick={() => {
                setKeyboardOpen(false);
                setInputMode('voice');
              }}
              className="p-1.5 hover:text-black cursor-pointer"
            >
              <Mic className="w-5 h-5 stroke-[1.6]" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
