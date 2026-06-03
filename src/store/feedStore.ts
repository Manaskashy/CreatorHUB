import { create } from 'zustand';
import { Post } from '../types/feed.types';

interface FeedStoreState {
    posts: Post[];
    loading: boolean;
    error: string | null;
    setPosts: (posts: Post[]) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
}

const useFeedStore = create<FeedStoreState>((set) => ({
    posts: [],
    loading: false,
    error: null,
    setPosts: (posts) => set({ posts }),
    setLoading: (loading) => set({ loading }),
    setError: (error) => set({ error }),
}));

export default useFeedStore;
