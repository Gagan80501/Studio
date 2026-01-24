'use client';

import React, {
  createContext,
  useContext,
  useState,
  type ReactNode,
  useCallback,
} from 'react';

interface User {
  name: string;
  email: string;
  country: string;
}

interface UserContextType {
  user: User | null;
  updateUser: (newUser: Partial<User>) => void;
  login: (user: User) => void;
  logout: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const updateUser = useCallback((newUser: Partial<User>) => {
    setUser((prevUser) => (prevUser ? { ...prevUser, ...newUser } : null));
  }, []);

  const login = useCallback((user: User) => {
    setUser(user);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const value = { user, updateUser, login, logout };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
