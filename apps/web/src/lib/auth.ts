import { create } from 'zustand';
import type { UserProfile } from '@nagarseva/shared';

interface AuthState {
    user: UserProfile | null;
    token: string | null;
    setAuth: (user: UserProfile, token: string) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: typeof window !== 'undefined'
        ? JSON.parse(localStorage.getItem('nagarseva_user') || 'null')
        : null,
    token: typeof window !== 'undefined'
        ? localStorage.getItem('nagarseva_token')
        : null,

    setAuth: (user, token) => {
        localStorage.setItem('nagarseva_user', JSON.stringify(user));
        localStorage.setItem('nagarseva_token', token);
        set({ user, token });
    },

    logout: () => {
        localStorage.removeItem('nagarseva_user');
        localStorage.removeItem('nagarseva_token');
        set({ user: null, token: null });
    },
}));
