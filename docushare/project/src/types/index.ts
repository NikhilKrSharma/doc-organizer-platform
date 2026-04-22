export interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
  createdAt: Date;
  profileImage?: string;
  phone?: string;
  dateOfBirth?: Date;
  gender?: 'male' | 'female' | 'other' | 'prefer-not-to-say';
  address?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  lastLogin?: Date;
  loginLocation?: string;
  isBlacklisted?: boolean;
  blacklistedAt?: Date;
  blacklistedBy?: string;
  loginHistory?: LoginRecord[];
}

export interface LoginRecord {
  id: string;
  timestamp: Date;
  location: string;
  ipAddress: string;
  userAgent: string;
  success: boolean;
}

export interface Document {
  id: string;
  name: string;
  type: 'pdf' | 'image';
  mimeType: string;
  size: number;
  url: string;
  thumbnailUrl?: string;
  tags: string[];
  extractedText?: string;
  uploadedAt: Date;
  uploadedBy: string;
  isPublic: boolean;
  shareSettings?: ShareSettings;
  isDeleted?: boolean;
  deletedAt?: Date;
}

export interface ShareSettings {
  id: string;
  documentId: string;
  accessType: 'view' | 'view-once' | 'edit';
  expiresAt?: Date;
  maxViews?: number;
  currentViews: number;
  shareUrl: string;
  createdAt: Date;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => Promise<void>;
  isLoading: boolean;
}

export interface AdminContextType {
  users: User[];
  blacklistedEmails: string[];
  addUser: (user: Omit<User, 'id' | 'createdAt'>) => void;
  removeUser: (userId: string) => void;
  blacklistUser: (userId: string, reason?: string) => void;
  unblacklistUser: (userId: string) => void;
  blacklistEmail: (email: string) => void;
  unblacklistEmail: (email: string) => void;
  getUserLoginHistory: (userId: string) => LoginRecord[];
  isLoading: boolean;
}