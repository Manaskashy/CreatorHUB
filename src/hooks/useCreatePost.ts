import { useState } from 'react';
import { Alert } from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import useAuthStore from '../store/authStore';
import { uploadImage } from '../services/storageService';
import { createPost } from '../services/feedService';

const useCreatePost = () => {
    const { user } = useAuthStore();
    const [text, setText] = useState('');
    const [imageUri, setImageUri] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const pickImage = async () => {
        const result = await launchImageLibrary({
            mediaType: 'photo',
            quality: 0.8,
        });

        if (result.assets && result.assets.length > 0 && result.assets[0].uri) {
            setImageUri(result.assets[0].uri);
        }
    };

    const removeImage = () => {
        setImageUri(null);
    };

    const handleSubmit = async (onSuccess: () => void): Promise<void> => {
        if (!user) return;
        
        if (!text.trim()) {
            Alert.alert('Error', 'Please enter some text for your post.');
            return;
        }

        try {
            setLoading(true);
            let imageURL = null;

            if (imageUri) {
                const filename = `post_${Date.now()}.jpg`;
                imageURL = await uploadImage(imageUri, `posts/${user.uid}/${filename}`);
            }

            await createPost({
                uid: user.uid,
                userName: user.name || 'Anonymous Creator',
                userPhoto: user.photoURL,
                text: text.trim(),
                imageURL,
            });

            setText('');
            setImageUri(null);
            onSuccess();
        } catch (err: any) {
            console.error('Error creating post:', err);
            Alert.alert('Error', 'Failed to create post. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return {
        text,
        setText,
        imageUri,
        pickImage,
        removeImage,
        loading,
        handleSubmit,
    };
};

export default useCreatePost;
