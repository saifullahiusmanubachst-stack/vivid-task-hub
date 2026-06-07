export interface User {
  id: string;
  fullName: string;
  username: string;
  email: string;
  profilePhoto?: string;
  bio?: string;
  onlineStatus: 'online' | 'offline' | 'away';
  lastSeen: string;
  accountStatus: 'active' | 'suspended' | 'banned';
  createdDate: string;
}

export interface Conversation {
  id: string;
  participants: string[];
  conversationType: 'private' | 'group';
  lastMessage?: string;
  lastActivity: string;
  createdDate: string;
}

export interface Message {
  id: string;
  sender: string;
  receiver?: string; // For private
  conversation: string;
  content: string;
  messageType: 'text' | 'image' | 'voice' | 'video' | 'document';
  attachments?: string[];
  reactions?: MessageReaction[];
  timestamp: string;
  deliveredStatus: boolean;
  readStatus: boolean;
  editedStatus: boolean;
}

export interface Group {
  id: string;
  name: string;
  description?: string;
  coverImage?: string;
  members: string[];
  administrators: string[];
  createdBy: string;
  createdDate: string;
}

export interface PublicRoom {
  id: string;
  name: string;
  description?: string;
  coverImage?: string;
  moderators: string[];
  memberCount: number;
  visibility: 'public' | 'private';
  createdDate: string;
}

export interface FriendRequest {
  id: string;
  sender: string;
  receiver: string;
  status: 'pending' | 'accepted' | 'rejected';
  timestamp: string;
}

export interface Notification {
  id: string;
  user: string;
  type: 'message' | 'friend_request' | 'reaction' | 'mention' | 'call';
  content: string;
  readStatus: boolean;
  timestamp: string;
}

export interface Report {
  id: string;
  reporter: string;
  reportedUser: string;
  reason: string;
  description?: string;
  status: 'pending' | 'reviewed' | 'resolved';
  reviewedBy?: string;
  timestamp: string;
}

export interface MediaFile {
  id: string;
  uploadedBy: string;
  fileUrl: string;
  fileType: string;
  fileSize: number;
  uploadDate: string;
}

export interface UserBlock {
  id: string;
  blocker: string;
  blockedUser: string;
  timestamp: string;
}

export interface MessageReaction {
  id: string;
  messageId: string;
  userId: string;
  emoji: string;
  timestamp: string;
}

export interface Call {
  id: string;
  callType: 'voice' | 'video';
  caller: string;
  participants: string[];
  status: 'ongoing' | 'completed' | 'missed' | 'declined';
  startTime: string;
  endTime?: string;
  duration?: number;
  roomId?: string;
}

export interface CallHistory {
  id: string;
  user: string;
  callId: string;
  callType: 'voice' | 'video';
  participants: string[];
  duration: number;
  timestamp: string;
  status: string;
}

export interface Story {
  id: string;
  user: string;
  mediaUrl: string;
  storyType: 'image' | 'video' | 'text';
  caption?: string;
  viewers: string[];
  createdDate: string;
  expiresAt: string;
}
