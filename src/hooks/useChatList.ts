import { useEffect } from 'react';
import useAuthStore from '../store/authStore';
import useChatStore from '../store/chatStore';
import { getAllUsers } from '../services/chatService';

const useChatList = () => {
    const { user } = useAuthStore();
    const { users, loading, setUsers, setLoading } = useChatStore();

    useEffect(() => {
        const fetchUsers = async () => {
            if (!user) return;
            try {
                setLoading(true);
                const list = await getAllUsers(user.uid);
                setUsers(list);
            } catch (err: any) {
                console.error('Error fetching chat users:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, [user, setUsers, setLoading]);

    return {
        users,
        loading,
    };
};

export default useChatList;
