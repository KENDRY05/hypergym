import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  age: number;
  gender: string;
  role: 'user' | 'admin';
  plan: 'basic' | 'premium' | 'family';
  subscriptionStatus: 'active' | 'inactive';
  subscriptionEnd: Date;
  memberCode: string;
  photo?: string;
}

interface CheckIn {
  id: string;
  userId: string;
  userName: string;
  timestamp: Date;
  type: 'entry' | 'exit';
}

interface AuthContextType {
  user: User | null;
  users: User[];
  checkIns: CheckIn[];
  login: (email: string, password: string) => boolean;
  logout: () => void;
  register: (userData: Omit<User, 'id' | 'memberCode' | 'subscriptionEnd' | 'subscriptionStatus' | 'role'>) => User;
  updateUser: (userId: string, userData: Partial<User>) => void;
  deleteUser: (userId: string) => void;
  addCheckIn: (memberCode: string) => CheckIn | null;
  renewSubscription: (userId: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock data inicial
const mockUsers: User[] = [
  {
    id: '1',
    name: 'Juan Pérez',
    email: 'juan@email.com',
    age: 28,
    gender: 'Masculino',
    role: 'user',
    plan: 'premium',
    subscriptionStatus: 'active',
    subscriptionEnd: new Date('2026-06-14'),
    memberCode: 'GYM001234',
  },
  {
    id: '2',
    name: 'María García',
    email: 'maria@email.com',
    age: 32,
    gender: 'Femenino',
    role: 'user',
    plan: 'basic',
    subscriptionStatus: 'active',
    subscriptionEnd: new Date('2026-05-20'),
    memberCode: 'GYM001235',
  },
  {
    id: 'admin',
    name: 'Admin Gym',
    email: 'admin@gym.com',
    age: 35,
    gender: 'Otro',
    role: 'admin',
    plan: 'premium',
    subscriptionStatus: 'active',
    subscriptionEnd: new Date('2027-12-31'),
    memberCode: 'GYM000000',
  },
];

const mockCheckIns: CheckIn[] = [
  { id: '1', userId: '1', userName: 'Juan Pérez', timestamp: new Date('2026-03-14T08:30:00'), type: 'entry' },
  { id: '2', userId: '1', userName: 'Juan Pérez', timestamp: new Date('2026-03-14T10:30:00'), type: 'exit' },
  { id: '3', userId: '2', userName: 'María García', timestamp: new Date('2026-03-14T09:15:00'), type: 'entry' },
  { id: '4', userId: '2', userName: 'María García', timestamp: new Date('2026-03-14T11:00:00'), type: 'exit' },
  { id: '5', userId: '1', userName: 'Juan Pérez', timestamp: new Date('2026-03-13T18:00:00'), type: 'entry' },
  { id: '6', userId: '1', userName: 'Juan Pérez', timestamp: new Date('2026-03-13T19:30:00'), type: 'exit' },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [checkIns, setCheckIns] = useState<CheckIn[]>(mockCheckIns);

  const login = (email: string, password: string): boolean => {
    const foundUser = users.find((u) => u.email === email);
    if (foundUser) {
      setUser(foundUser);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  const register = (userData: Omit<User, 'id' | 'memberCode' | 'subscriptionEnd' | 'subscriptionStatus' | 'role'>): User => {
    const newUser: User = {
      ...userData,
      id: `user-${Date.now()}`,
      role: 'user',
      subscriptionStatus: 'active',
      subscriptionEnd: new Date(new Date().setFullYear(new Date().getFullYear() + 1)),
      memberCode: `GYM${Math.floor(100000 + Math.random() * 900000)}`,
    };
    setUsers([...users, newUser]);
    setUser(newUser);
    return newUser;
  };

  const updateUser = (userId: string, userData: Partial<User>) => {
    setUsers(users.map(u => u.id === userId ? { ...u, ...userData } : u));
    if (user?.id === userId) {
      setUser({ ...user, ...userData });
    }
  };

  const deleteUser = (userId: string) => {
    setUsers(users.filter(u => u.id !== userId));
  };

  const addCheckIn = (memberCode: string): CheckIn | null => {
    const foundUser = users.find(u => u.memberCode === memberCode);
    if (!foundUser) return null;

    const lastCheckIn = checkIns
      .filter(c => c.userId === foundUser.id)
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())[0];

    const type: 'entry' | 'exit' = lastCheckIn?.type === 'entry' ? 'exit' : 'entry';

    const newCheckIn: CheckIn = {
      id: `checkin-${Date.now()}`,
      userId: foundUser.id,
      userName: foundUser.name,
      timestamp: new Date(),
      type,
    };

    setCheckIns([...checkIns, newCheckIn]);
    return newCheckIn;
  };

  const renewSubscription = (userId: string) => {
    const userToRenew = users.find(u => u.id === userId);
    if (userToRenew) {
      const newEndDate = new Date(userToRenew.subscriptionEnd);
      newEndDate.setFullYear(newEndDate.getFullYear() + 1);
      updateUser(userId, {
        subscriptionStatus: 'active',
        subscriptionEnd: newEndDate,
      });
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        users,
        checkIns,
        login,
        logout,
        register,
        updateUser,
        deleteUser,
        addCheckIn,
        renewSubscription,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
