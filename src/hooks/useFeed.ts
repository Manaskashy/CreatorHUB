import { useEffect } from 'react';
import useAuthStore from '../store/authStore';
import useFeedStore from '../store/feedStore';
import { subscribeToPosts, toggleLike } from '../services/feedService';
import { Alert } from 'react-native';

const useFeed = () => {
    const { user } = useAuthStore();
    const { posts, loading, setLoading, setPosts, setError } = useFeedStore();

    useEffect(() => {
        setLoading(true);
        const unsubscribe = subscribeToPosts((postsList) => {
            setPosts(postsList);
            setLoading(false);
        });

        return () => unsubscribe();
    }, [setPosts, setLoading]);

    const handleLike = async (postId: string) => {
        if (!user) return;
        try {
            await toggleLike(postId, user.uid);
        } catch (err: any) {
            Alert.alert('Error', 'Failed to update like status');
        }
    };

    return {
        posts,
        loading,
        handleLike,
        currentUser: user,
    };
};

export default useFeed;
