import React from 'react';
import { storage } from '../lib/storage';
import { User } from '../types/database';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (data: Partial<User>) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = React.createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<User | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    storage.init();
    const currentUser = storage.getCurrentUser();
    setUser(currentUser);
    setIsLoading(false);
  }, []);

  const login = async (email: string, _password: string) => {
    const users = storage.getUsers();
    const foundUser = users.find(u => u.email === email);
    if (foundUser) {
      storage.setCurrentUser(foundUser);
      setUser(foundUser);
    } else {
      throw new Error('User not found');
    }
  };

  const signup = async (data: Partial<User>) => {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      fullName: data.fullName || '',
      username: data.username || '',
      email: data.email || '',
      onlineStatus: 'online',
      lastSeen: new Date().toISOString(),
      accountStatus: 'active',
      createdDate: new Date().toISOString(),
      ...data,
    };
    storage.saveUser(newUser);
    storage.setCurrentUser(newUser);
    setUser(newUser);
  };

  const logout = () => {
    storage.setCurrentUser(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = React.useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
