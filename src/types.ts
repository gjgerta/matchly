export type CategoryName =
  | 'Cerca coinquilini'
  | 'Eventi'
  | 'Uscita flash'
  | 'Affinità'
  | 'Scambio culturale';

export type ScreenName =
  | 'splash'        // Pag. 1
  | 'login'         // Pag. 2
  | 'welcome'       // Pag. 3
  | 'home'          // Pag. 4
  | 'feed'          // Pag. 5
  | 'adDetail'      // Pag. 6
  | 'notifications' // Pag. 15 / 16
  | 'chatList'      // Pag. 19 / 20
  | 'chatRoom'      // Pag. 21 - 25
  | 'profile'       // Pag. 28 / 29
  | 'settings';     // Pag. 30

export type MainTab = 'home' | 'notifications' | 'chatList' | 'profile';

export interface UserProfile {
  id: string;
  handle: string;
  displayName: string;
  age: number;
  city: string;
  bio: string;
  pronouns: string;
  education: string;
  traits: string[];
  hobbies: string[];
  posts: { id: string; description: string }[];
  avatarShade: string;
}

export interface AdItem {
  id: string;
  category: CategoryName;
  title: string;
  timeAgo: string;
  location: string;
  description: string;
  fullDescription: string;
  traits: string[];
  authorId: string;
  slideCount: number;
  hasCustomImage?: boolean;
  imageSourceLabel?: string;
  isMine?: boolean;
}

export interface NotificationItem {
  id: string;
  type: 'like' | 'match';
  userId: string;
  name: string;
  timeAgo: string;
  city: string;
  preview: string;
  unread: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'other' | 'me';
  type: 'text' | 'photo' | 'voice';
  content: string;
  duration?: string;
  timestamp: string;
}

export interface ChatConversation {
  id: string;
  userId: string;
  name: string;
  handle: string;
  status: 'Online' | 'Offline';
  preview: string;
  blocked: boolean;
  favorite?: boolean;
  pinned?: boolean;
  muted?: boolean;
  messages: ChatMessage[];
}

export type ActiveModal =
  | null
  | { type: 'likeMatch'; adTitle: string }                     // Pag. 8
  | { type: 'createAd' }                                       // Pag. 9 - 12
  | { type: 'editAd'; adId: string }                           // Pag. 9 - 12 (edit)
  | { type: 'confirmDeleteAd'; adId: string }                  // Pag. 13
  | { type: 'adCreated' }                                      // Pag. 14
  | { type: 'adEdited' }                                       // Pag. 17
  | { type: 'confirmUnblock'; chatId: string }                 // Pag. 18
  | { type: 'confirmBlock'; chatId: string }                   // Pag. 26
  | { type: 'userBlocked' }                                    // Pag. 27
  | { type: 'confirmLogout' }                                  // Pag. 31
  | { type: 'confirmEditAd'; adId: string }                    // Pag. 32
  | { type: 'confirmDeleteAccount' };                          // Pag. 33
