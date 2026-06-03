import { useState, useEffect } from 'react';
import useAuthStore from '../store/authStore';
import useChatStore from '../store/chatStore';
import { subscribeToMessages, sendMessage } from '../services/chatService';
import { Message } from '../types/chat.types';

const useChat = (chatId: string) => {
    const { user } = useAuthStore();
    const { messages, setMessages, setLoading } = useChatStore();
    const [optimisticMessages, setOptimisticMessages] = useState<Message[]>([]);

    useEffect(() => {
        setLoading(true);
        const unsubscribe = subscribeToMessages(chatId, (messagesList) => {
            setMessages(messagesList);
            setLoading(false);
        });

        return () => {
            unsubscribe();
            setMessages([]);
        };
    }, [chatId, setMessages, setLoading]);

    const handleSend = async (text: string): Promise<void> => {
        if (!text.trim() || !user) return;
        
        const tempId = `opt_${Date.now()}`;
        const newOptMsg: Message = {
            id: tempId,
            senderId: user.uid,
            text: text.trim(),
            createdAt: null,
            status: 'sending',
        };

        // Append message optimistically
        setOptimisticMessages((prev) => [...prev, newOptMsg]);

        try {
            await sendMessage(chatId, user.uid, text.trim());
        } catch (err: any) {
            console.error('Error sending message:', err);
        } finally {
            // Remove temp optimistic message once the real snapshot updates
            setOptimisticMessages((prev) => prev.filter((msg) => msg.id !== tempId));
        }
    };

    // Combine & reverse lists for the inverted FlatList (shows newest first)
    const sortedMessages = [
        ...[...optimisticMessages].reverse(),
        ...[...messages].reverse(),
    ];

    return {
        messages: sortedMessages,
        handleSend,
        currentUser: user,
    };
};

export default useChat;
