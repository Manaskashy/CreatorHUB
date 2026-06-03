import { useState } from 'react';
import { Alert } from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import useAuthStore from '../store/authStore';
import { uploadImage } from '../services/storageService';
import { addProduct } from '../services/productService';

const useAddProduct = () => {
    const { user } = useAuthStore();
    const [title, setTitle] = useState('');
    const [price, setPrice] = useState('');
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

        if (!title.trim() || !price.trim()) {
            Alert.alert('Error', 'Please fill in all fields.');
            return;
        }

        const numericPrice = parseFloat(price);
        if (isNaN(numericPrice) || numericPrice <= 0) {
            Alert.alert('Error', 'Please enter a valid price.');
            return;
        }

        try {
            setLoading(true);
            let imageURL = null;

            if (imageUri) {
                const filename = `prod_${Date.now()}.jpg`;
                imageURL = await uploadImage(imageUri, `products/${user.uid}/${filename}`);
            }

            await addProduct({
                uid: user.uid,
                userName: user.name || 'Anonymous Seller',
                title: title.trim(),
                price: numericPrice,
                imageURL,
            });

            setTitle('');
            setPrice('');
            setImageUri(null);
            Alert.alert('Success', 'Product listed successfully! 🎉');
            onSuccess();
        } catch (err: any) {
            console.error('Error listing product:', err);
            Alert.alert('Error', 'Failed to add product. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return {
        title,
        setTitle,
        price,
        setPrice,
        imageUri,
        pickImage,
        removeImage,
        loading,
        handleSubmit,
    };
};

export default useAddProduct;
