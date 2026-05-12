import { create } from 'zustand';
import type { UserProfile, Subscription } from '@/types';

interface UserState {
  token: string | null;
  user: UserProfile | null;
  subscription: Subscription | null;
  setAuth: (token: string, user: UserProfile) => void;
  setSubscription: (sub: Subscription) => void;
  clearAuth: () => void;
  isLoggedIn: () => boolean;
}

export const useUserStore = create<UserState>((set, get) => ({
  token: null,
  user: null,
  subscription: null,

  setAuth: (token, user) => set({ token, user }),

  setSubscription: (subscription) => set({ subscription }),

  clearAuth: () => set({ token: null, user: null, subscription: null }),

  isLoggedIn: () => !!get().token,
}));
