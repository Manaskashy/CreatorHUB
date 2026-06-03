import { firestore } from '../config/firebase';
import { Product } from '../types/product.types';

interface AddProductData {
    uid: string;
    userName: string;
    title: string;
    price: number;
    imageURL: string | null;
}

export const addProduct = async (data: AddProductData): Promise<void> => {
    await firestore().collection('products').add({
        ...data,
        createdAt: firestore.FieldValue.serverTimestamp(),
    });
};

export const subscribeToProducts = (callback: (products: Product[]) => void): (() => void) => {
    return firestore()
        .collection('products')
        .orderBy('createdAt', 'desc')
        .onSnapshot(
            (snapshot) => {
                if (!snapshot) {
                    callback([]);
                    return;
                }
                const productsList: Product[] = [];
                snapshot.forEach((doc) => {
                    const data = doc.data();
                    productsList.push({
                        id: doc.id,
                        uid: data.uid,
                        userName: data.userName,
                        title: data.title || '',
                        price: data.price || 0,
                        imageURL: data.imageURL || null,
                        createdAt: data.createdAt,
                    });
                });
                callback(productsList);
            },
            (error) => {
                console.error('Error fetching products:', error);
                callback([]);
            }
        );
};
