import { create } from 'zustand';
import { AuthState } from '../types/auth.types';

const useAuthStore = create<AuthState>((set) => ({
    user: null,
    loading: false,
    error: null,

    setUser: (user) => set({ user }),
    setLoading: (loading) => set({ loading }),
    setError: (error) => set({ error }),
}));

export default useAuthStore;