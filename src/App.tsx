/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import {
  ActiveModal,
  AdItem,
  CategoryName,
  ChatConversation,
  MainTab,
  NotificationItem,
  ScreenName,
} from './types';
import {
  INITIAL_CHATS,
  INITIAL_FEED_ADS,
  INITIAL_MY_ADS,
  INITIAL_NOTIFICATIONS,
  INITIAL_USERS,
} from './data/initialData';
import { IPhoneFrame } from './components/IPhoneFrame';
import { BottomBar } from './components/BottomBar';
import {
  LoginScreen,
  SplashScreen,
  WelcomeScreen,
} from './components/OnboardingScreens';
import {
  AdDetailScreen,
  FeedScreen,
  HomeCategoriesScreen,
} from './components/HomeAndFeedScreens';
import { ProfileBottomSheet } from './components/ProfileBottomSheet';
import { CreateAdModal } from './components/CreateAdModal';
import { ConfirmModals } from './components/ConfirmModals';
import { NotificationsScreen } from './components/NotificationsScreen';
import { ChatListScreen, ChatRoomScreen } from './components/ChatScreens';
import {
  ProfileScreen,
  SettingsScreen,
} from './components/ProfileAndSettingsScreens';

const BASE_CATEGORY_COUNTS: Record<CategoryName, number> = {
  'Cerca coinquilini': 200,
  Eventi: 84,
  'Uscita flash': 42,
  Affinità: 128,
  'Scambio culturale': 65,
};

function cloneInitialChats(): ChatConversation[] {
  return INITIAL_CHATS.map((chat) => ({
    ...chat,
    messages: chat.messages.map((m) => ({ ...m })),
  }));
}

export default function App() {
  // Navigation state
  const [screen, setScreen] = useState<ScreenName>('splash');
  const [userName, setUserName] = useState<string>('nome');
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryName>('Cerca coinquilini');
  const [selectedAdId, setSelectedAdId] = useState<string | null>(null);

  // Sub-tabs (Instagram-style swipeable tabs)
  const [notifSubTab, setNotifSubTab] = useState<0 | 1>(0);     // 0=Like (15), 1=Match (16)
  const [chatSubTab, setChatSubTab] = useState<0 | 1>(0);       // 0=In corso (19), 1=Bloccate (20)
  const [profileSubTab, setProfileSubTab] = useState<0 | 1>(0); // 0=Post (28), 1=Annunci creati (29)

  // Chat navigation memory
  const [activeChatId, setActiveChatId] = useState<string>('c1');
  const [chatReturnScreen, setChatReturnScreen] =
    useState<ScreenName>('chatList');

  // Session data states
  const [feedAds, setFeedAds] = useState<AdItem[]>(() => [...INITIAL_FEED_ADS]);
  const [myAds, setMyAds] = useState<AdItem[]>(() => [...INITIAL_MY_ADS]);
  const [dismissedAdIds, setDismissedAdIds] = useState<string[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>(() => [
    ...INITIAL_NOTIFICATIONS,
  ]);
  const [chats, setChats] = useState<ChatConversation[]>(cloneInitialChats);

  // Overlays: Pag. 7 Bottom Sheet & Centered/Create Modals
  const [sheetUserId, setSheetUserId] = useState<string | null>(null);
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);

  // Filtered ads for the currently active category
  const visibleCategoryAds = useMemo(
    () =>
      feedAds.filter(
        (ad) =>
          ad.category === selectedCategory && !dismissedAdIds.includes(ad.id)
      ),
    [feedAds, selectedCategory, dismissedAdIds]
  );

  const dismissedInCategoryCount = useMemo(
    () =>
      feedAds.filter(
        (ad) =>
          ad.category === selectedCategory && dismissedAdIds.includes(ad.id)
      ).length,
    [feedAds, selectedCategory, dismissedAdIds]
  );

  const currentDetailIndex = useMemo(() => {
    if (!selectedAdId) return -1;
    return visibleCategoryAds.findIndex((a) => a.id === selectedAdId);
  }, [visibleCategoryAds, selectedAdId]);

  const currentDetailAd =
    currentDetailIndex >= 0 ? visibleCategoryAds[currentDetailIndex] : null;

  const activeChat = useMemo(
    () => chats.find((c) => c.id === activeChatId) ?? chats[0],
    [chats, activeChatId]
  );

  const editingAd = useMemo(() => {
    if (activeModal?.type !== 'editAd') return null;
    return myAds.find((a) => a.id === activeModal.adId) ?? null;
  }, [activeModal, myAds]);

  // Reset entire prototype back to Pag. 1
  const handleResetPrototype = () => {
    setScreen('splash');
    setUserName('nome');
    setSelectedCategory('Cerca coinquilini');
    setSelectedAdId(null);
    setNotifSubTab(0);
    setChatSubTab(0);
    setProfileSubTab(0);
    setActiveChatId('c1');
    setChatReturnScreen('chatList');
    setFeedAds([...INITIAL_FEED_ADS]);
    setMyAds([...INITIAL_MY_ADS]);
    setDismissedAdIds([]);
    setNotifications([...INITIAL_NOTIFICATIONS]);
    setChats(cloneInitialChats());
    setSheetUserId(null);
    setActiveModal(null);
  };

  // Bottom bar tab routing
  const activeMainTab: MainTab =
    screen === 'notifications'
      ? 'notifications'
      : screen === 'chatList' || screen === 'chatRoom'
      ? 'chatList'
      : screen === 'profile' || screen === 'settings'
      ? 'profile'
      : 'home';

  const showBottomBar =
    screen === 'home' ||
    screen === 'feed' ||
    screen === 'notifications' ||
    screen === 'chatList' ||
    screen === 'profile';

  const handleSelectMainTab = (tab: MainTab) => {
    setSheetUserId(null);
    if (tab === 'home') {
      setScreen('home');
    } else if (tab === 'notifications') {
      setScreen('notifications');
    } else if (tab === 'chatList') {
      setScreen('chatList');
    } else if (tab === 'profile') {
      setScreen('profile');
    }
  };

  // Feed / Detail Actions
  const handleDismissFromFeed = (adId: string) => {
    setDismissedAdIds((prev) => (prev.includes(adId) ? prev : [...prev, adId]));
  };

  const handleDismissFromDetail = () => {
    if (!currentDetailAd) return;
    const currentIdx = currentDetailIndex;
    const remaining = visibleCategoryAds.filter(
      (a) => a.id !== currentDetailAd.id
    );
    setDismissedAdIds((prev) =>
      prev.includes(currentDetailAd.id) ? prev : [...prev, currentDetailAd.id]
    );
    if (remaining.length > 0) {
      const nextIdx = Math.min(currentIdx, remaining.length - 1);
      setSelectedAdId(remaining[nextIdx].id);
    } else {
      setSelectedAdId(null);
      setScreen('feed');
    }
  };

  const handleLikeAd = (ad: AdItem) => {
    setActiveModal({ type: 'likeMatch', adTitle: ad.title });
  };

  const handleRestoreCategory = () => {
    const categoryIds = new Set(
      feedAds.filter((a) => a.category === selectedCategory).map((a) => a.id)
    );
    setDismissedAdIds((prev) => prev.filter((id) => !categoryIds.has(id)));
  };

  // Create / Edit / Delete Ad Handlers
  const handlePublishAd = (data: {
    category: CategoryName;
    title: string;
    description: string;
    location: string;
    traits: string[];
    hasCustomImage: boolean;
    imageSourceLabel?: string;
  }) => {
    if (activeModal?.type === 'editAd') {
      const targetId = activeModal.adId;
      const updateItem = (ad: AdItem): AdItem =>
        ad.id === targetId
          ? {
              ...ad,
              category: data.category,
              title: data.title,
              description: data.description,
              fullDescription: data.description,
              location: data.location,
              traits: data.traits,
              hasCustomImage: data.hasCustomImage,
              imageSourceLabel: data.imageSourceLabel,
              timeAgo: 'Modificato ora',
            }
          : ad;

      setMyAds((prev) => prev.map(updateItem));
      setFeedAds((prev) => prev.map(updateItem));
      setActiveModal({ type: 'adEdited' });
      return;
    }

    // Create new ad
    const newAd: AdItem = {
      id: `my-ad-${Date.now()}`,
      category: data.category,
      title: data.title,
      timeAgo: 'Adesso',
      location: data.location,
      description: data.description,
      fullDescription: data.description,
      traits: data.traits,
      authorId: 'me',
      slideCount: 4,
      hasCustomImage: data.hasCustomImage,
      imageSourceLabel: data.imageSourceLabel,
      isMine: true,
    };

    setMyAds((prev) => [newAd, ...prev]);
    setFeedAds((prev) => [newAd, ...prev]);
    setActiveModal({ type: 'adCreated' });
  };

  const handleConfirmDeleteAd = (adId: string) => {
    setMyAds((prev) => prev.filter((a) => a.id !== adId));
    setFeedAds((prev) => prev.filter((a) => a.id !== adId));
    setActiveModal(null);
  };

  // Notifications -> Open Chat
  const handleOpenChatByUser = (userId: string) => {
    // Mark related notifications as read
    setNotifications((prev) =>
      prev.map((n) => (n.userId === userId ? { ...n, unread: false } : n))
    );

    const existing = chats.find((c) => c.userId === userId && !c.blocked);
    if (existing) {
      setActiveChatId(existing.id);
    } else {
      const user = INITIAL_USERS[userId] ?? INITIAL_USERS.u1;
      const newChat: ChatConversation = {
        id: `c-${Date.now()}`,
        userId: user.id,
        name: user.displayName,
        handle: user.handle,
        status: 'Online',
        preview: 'Ciao!',
        blocked: false,
        messages: [
          {
            id: `m-${Date.now()}-1`,
            sender: 'other',
            type: 'text',
            content: 'Ciao!',
            timestamp: 'Adesso',
          },
        ],
      };
      setChats((prev) => [newChat, ...prev]);
      setActiveChatId(newChat.id);
    }
    setChatReturnScreen('notifications');
    setScreen('chatRoom');
  };

  const handleOpenChatFromList = (chatId: string) => {
    setActiveChatId(chatId);
    setChatReturnScreen('chatList');
    setScreen('chatRoom');
  };

  // Chat Messaging & Management
  const handleSendMessage = (
    chatId: string,
    type: 'text' | 'photo' | 'voice',
    content: string,
    duration?: string
  ) => {
    const newMsg = {
      id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      sender: 'me' as const,
      type,
      content,
      duration,
      timestamp: 'Adesso',
    };
    const previewText =
      type === 'photo'
        ? 'Foto'
        : type === 'voice'
        ? 'Messaggio vocale'
        : content;

    setChats((prev) =>
      prev.map((c) =>
        c.id === chatId
          ? {
              ...c,
              preview: previewText,
              messages: [...c.messages, newMsg],
            }
          : c
      )
    );
  };

  const handleToggleChatFlag = (
    chatId: string,
    flag: 'favorite' | 'pinned' | 'muted'
  ) => {
    setChats((prev) =>
      prev.map((c) => (c.id === chatId ? { ...c, [flag]: !c[flag] } : c))
    );
  };

  const handleConfirmUnblock = (chatId: string) => {
    setChats((prev) =>
      prev.map((c) =>
        c.id === chatId ? { ...c, blocked: false, status: 'Online' } : c
      )
    );
    setActiveModal(null);
  };

  const handleConfirmBlock = (chatId: string) => {
    setChats((prev) =>
      prev.map((c) =>
        c.id === chatId ? { ...c, blocked: true, pinned: false } : c
      )
    );
    setScreen('chatList');
    setChatSubTab(1);
    setActiveModal({ type: 'userBlocked' });
  };

  const handleDeleteBlockedChat = (chatId: string) => {
    setChats((prev) => prev.filter((c) => c.id !== chatId));
  };

  const sheetUser = sheetUserId
    ? INITIAL_USERS[sheetUserId] ?? INITIAL_USERS.u1
    : null;

  const myProfile = useMemo(
    () => ({
      ...INITIAL_USERS.me,
      displayName: userName,
    }),
    [userName]
  );

  return (
    <IPhoneFrame
      onReset={handleResetPrototype}
      statusBarDark={screen !== 'profile'}
      statusBarBgClass={screen === 'profile' ? 'bg-[#9E9E9E]' : 'bg-white'}
    >
      {/* Pag. 1 — Splash Screen */}
      {screen === 'splash' && (
        <SplashScreen onContinue={() => setScreen('login')} />
      )}

      {/* Pag. 2 — Login */}
      {screen === 'login' && (
        <LoginScreen
          onLogin={(name) => {
            setUserName(name);
            setScreen('welcome');
          }}
        />
      )}

      {/* Pag. 3 — Benvenuto */}
      {screen === 'welcome' && (
        <WelcomeScreen
          userName={userName}
          onStart={() => setScreen('home')}
        />
      )}

      {/* Pag. 4 — Home / Categorie */}
      {screen === 'home' && (
        <HomeCategoriesScreen
          onSelectCategory={(cat) => {
            setSelectedCategory(cat);
            setScreen('feed');
          }}
        />
      )}

      {/* Pag. 5 — Feed Annunci */}
      {screen === 'feed' && (
        <FeedScreen
          category={selectedCategory}
          ads={visibleCategoryAds}
          baseCount={BASE_CATEGORY_COUNTS[selectedCategory]}
          dismissedCount={dismissedInCategoryCount}
          onBack={() => setScreen('home')}
          onDismissAd={handleDismissFromFeed}
          onLikeAd={handleLikeAd}
          onOpenAd={(adId) => {
            setSelectedAdId(adId);
            setScreen('adDetail');
          }}
          onRestoreCategory={handleRestoreCategory}
        />
      )}

      {/* Pag. 6 — Ispeziona Annuncio */}
      {screen === 'adDetail' && currentDetailAd && (
        <AdDetailScreen
          ad={currentDetailAd}
          author={
            INITIAL_USERS[currentDetailAd.authorId] ?? INITIAL_USERS.u1
          }
          currentIndex={currentDetailIndex}
          totalCount={visibleCategoryAds.length}
          onBack={() => setScreen('feed')}
          onPrev={() => {
            if (currentDetailIndex > 0) {
              setSelectedAdId(visibleCategoryAds[currentDetailIndex - 1].id);
            }
          }}
          onNext={() => {
            if (currentDetailIndex < visibleCategoryAds.length - 1) {
              setSelectedAdId(visibleCategoryAds[currentDetailIndex + 1].id);
            }
          }}
          onDismiss={handleDismissFromDetail}
          onLike={() => handleLikeAd(currentDetailAd)}
          onViewProfile={(uid) => setSheetUserId(uid)}
        />
      )}

      {/* Pag. 15 & Pag. 16 — Notifiche */}
      {screen === 'notifications' && (
        <NotificationsScreen
          activeSubTab={notifSubTab}
          onChangeSubTab={setNotifSubTab}
          notifications={notifications}
          onOpenProfile={(uid) => setSheetUserId(uid)}
          onOpenChatByUser={handleOpenChatByUser}
        />
      )}

      {/* Pag. 19 & Pag. 20 — Lista Chat */}
      {screen === 'chatList' && (
        <ChatListScreen
          activeSubTab={chatSubTab}
          onChangeSubTab={setChatSubTab}
          chats={chats}
          onOpenChat={handleOpenChatFromList}
          onOpenProfile={(uid) => setSheetUserId(uid)}
          onRequestUnblock={(chatId) =>
            setActiveModal({ type: 'confirmUnblock', chatId })
          }
          onDeleteBlockedChat={handleDeleteBlockedChat}
        />
      )}

      {/* Pag. 21 - 25 — Conversazione Aperta */}
      {screen === 'chatRoom' && activeChat && (
        <ChatRoomScreen
          chat={activeChat}
          onBack={() => setScreen(chatReturnScreen)}
          onOpenProfile={(uid) => setSheetUserId(uid)}
          onSendMessage={handleSendMessage}
          onToggleFavorite={(id) => handleToggleChatFlag(id, 'favorite')}
          onTogglePinned={(id) => handleToggleChatFlag(id, 'pinned')}
          onToggleMuted={(id) => handleToggleChatFlag(id, 'muted')}
          onRequestBlock={(chatId) =>
            setActiveModal({ type: 'confirmBlock', chatId })
          }
        />
      )}

      {/* Pag. 28 & Pag. 29 — Profilo Personale */}
      {screen === 'profile' && (
        <ProfileScreen
          user={myProfile}
          myAds={myAds}
          activeSubTab={profileSubTab}
          onChangeSubTab={setProfileSubTab}
          onOpenSettings={() => setScreen('settings')}
          onRequestEditAd={(adId) =>
            setActiveModal({ type: 'confirmEditAd', adId })
          }
        />
      )}

      {/* Pag. 30 — Impostazioni */}
      {screen === 'settings' && (
        <SettingsScreen
          onBack={() => setScreen('profile')}
          onRequestLogout={() => setActiveModal({ type: 'confirmLogout' })}
          onRequestDeleteAccount={() =>
            setActiveModal({ type: 'confirmDeleteAccount' })
          }
        />
      )}

      {/* Fixed Bottom Navigation Bar */}
      {showBottomBar && (
        <BottomBar
          activeTab={activeMainTab}
          onSelectTab={handleSelectMainTab}
          onOpenCreate={() => setActiveModal({ type: 'createAd' })}
        />
      )}

      {/* Pag. 7 — Pop-up Profilo Utente (Bottom Sheet with drag-to-dismiss) */}
      <ProfileBottomSheet
        user={sheetUser}
        onClose={() => setSheetUserId(null)}
      />

      {/* Pag. 9, 10, 11, 12 — Pop-up Crea / Modifica Annuncio */}
      {(activeModal?.type === 'createAd' || activeModal?.type === 'editAd') && (
        <CreateAdModal
          initialAd={editingAd}
          onClose={() => setActiveModal(null)}
          onPublish={handlePublishAd}
          onRequestDelete={(adId) =>
            setActiveModal({ type: 'confirmDeleteAd', adId })
          }
        />
      )}

      {/* Pag. 8, 13, 14, 17, 18, 26, 27, 31, 32, 33 — Confirmation & Feedback Modals */}
      <ConfirmModals
        modal={activeModal}
        onClose={() => setActiveModal(null)}
        onViewProfileAds={() => {
          setActiveModal(null);
          setProfileSubTab(1);
          setScreen('profile');
        }}
        onConfirmDeleteAd={handleConfirmDeleteAd}
        onConfirmEditAd={(adId) => setActiveModal({ type: 'editAd', adId })}
        onConfirmUnblock={handleConfirmUnblock}
        onConfirmBlock={handleConfirmBlock}
        onAfterUserBlocked={() => {
          setActiveModal(null);
          setScreen('home');
        }}
        onConfirmLogout={() => {
          setActiveModal(null);
          setScreen('login');
        }}
        onConfirmDeleteAccount={handleResetPrototype}
      />
    </IPhoneFrame>
  );
}
