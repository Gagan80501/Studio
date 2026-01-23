'use client';

import React, {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from 'react';

interface User {
  name: string;
  email: string;
  country: string;
}

interface UserContextType {
  user: User;
  updateUser: (newUser: Partial<User>) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

const initialUser: User = {
  name: 'Jane Doe',
  email: 'jane.doe@example.com',
  country: 'India',
};

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User>(initialUser);

  const updateUser = (newUser: Partial<User>) => {
    setUser((prevUser) => ({ ...prevUser, ...newUser }));
  };

  const value = { user, updateUser };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
