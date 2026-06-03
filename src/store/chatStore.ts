import { create } from 'zustand';
import { Message, ChatUser } from '../types/chat.types';

interface ChatStoreState {
    messages: Message[];
    users: ChatUser[];
    loading: boolean;
    setMessages: (messages: Message[]) => void;
    setUsers: (users: ChatUser[]) => void;
    setLoading: (loading: boolean) => void;
}

const useChatStore = create<ChatStoreState>((set) => ({
    messages: [],
    users: [],
    loading: false,
    setMessages: (messages) => set({ messages }),
    setUsers: (users) => set({ users }),
    setLoading: (loading) => set({ loading }),
}));

export default useChatStore;
