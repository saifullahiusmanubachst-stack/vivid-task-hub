import { User, Conversation, Message, Group, PublicRoom, FriendRequest, Notification, Report, MediaFile, UserBlock, MessageReaction, Call, CallHistory, Story } from '../types/database';

const STORAGE_KEYS = {
  USERS: 'naija_connect_users',
  CONVERSATIONS: 'naija_connect_conversations',
  MESSAGES: 'naija_connect_messages',
  GROUPS: 'naija_connect_groups',
  PUBLIC_ROOMS: 'naija_connect_public_rooms',
  FRIEND_REQUESTS: 'naija_connect_friend_requests',
  NOTIFICATIONS: 'naija_connect_notifications',
  REPORTS: 'naija_connect_reports',
  MEDIA_FILES: 'naija_connect_media_files',
  USER_BLOCKS: 'naija_connect_user_blocks',
  MESSAGE_REACTIONS: 'naija_connect_message_reactions',
  CALLS: 'naija_connect_calls',
  CALL_HISTORY: 'naija_connect_call_history',
  STORIES: 'naija_connect_stories',
  CURRENT_USER: 'naija_connect_current_user',
};

export const storage = {
  get: <T>(key: string, defaultValue: T): T => {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  },
  set: <T>(key: string, value: T): void => {
    localStorage.setItem(key, JSON.stringify(value));
  },
  
  // Auth
  getCurrentUser: (): User | null => storage.get<User | null>(STORAGE_KEYS.CURRENT_USER, null),
  setCurrentUser: (user: User | null) => storage.set(STORAGE_KEYS.CURRENT_USER, user),
  
  // Users
  getUsers: () => storage.get<User[]>(STORAGE_KEYS.USERS, []),
  saveUser: (user: User) => {
    const users = storage.getUsers();
    const index = users.findIndex(u => u.id === user.id);
    if (index >= 0) {
      users[index] = user;
    } else {
      users.push(user);
    }
    storage.set(STORAGE_KEYS.USERS, users);
  },
  
  // Messages
  getMessages: (conversationId: string) => {
    const allMessages = storage.get<Message[]>(STORAGE_KEYS.MESSAGES, []);
    return allMessages.filter(m => m.conversation === conversationId);
  },
  saveMessage: (message: Message) => {
    const messages = storage.get<Message[]>(STORAGE_KEYS.MESSAGES, []);
    messages.push(message);
    storage.set(STORAGE_KEYS.MESSAGES, messages);
  },
  
  // Conversations
  getConversations: (userId: string) => {
    const all = storage.get<Conversation[]>(STORAGE_KEYS.CONVERSATIONS, []);
    return all.filter(c => c.participants.includes(userId));
  },
  
  // Initialize with some mock data if empty
  init: () => {
    if (storage.getUsers().length === 0) {
      const mockUser: User = {
        id: '1',
        fullName: 'Chidi Okoro',
        username: 'chidi_vibes',
        email: 'chidi@example.com',
        profilePhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
        bio: 'Tech enthusiast and music lover 🇳🇬',
        onlineStatus: 'online',
        lastSeen: new Date().toISOString(),
        accountStatus: 'active',
        createdDate: new Date().toISOString(),
      };
      storage.saveUser(mockUser);
      
      const mockPublicRoom: PublicRoom = {
        id: 'p1',
        name: 'Tech Lagos',
        description: 'Discussing the tech scene in Lagos and beyond.',
        coverImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&h=400&fit=crop',
        moderators: ['1'],
        memberCount: 1200,
        visibility: 'public',
        createdDate: new Date().toISOString(),
      };
      storage.set(STORAGE_KEYS.PUBLIC_ROOMS, [mockPublicRoom]);
    }
  }
};
