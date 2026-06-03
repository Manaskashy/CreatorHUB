import { firestore } from '../config/firebase';
import { Post } from '../types/feed.types';

interface CreatePostData {
    uid: string;
    userName: string;
    userPhoto: string | null;
    text: string;
    imageURL: string | null;
}

export const createPost = async (data: CreatePostData): Promise<void> => {
    await firestore().collection('posts').add({
        ...data,
        likes: [],
        createdAt: firestore.FieldValue.serverTimestamp(),
    });
};

export const toggleLike = async (postId: string, uid: string): Promise<void> => {
    const postRef = firestore().collection('posts').doc(postId);
    const postDoc = await postRef.get();
    
    if (!postDoc.exists) return;
    
    const likes = postDoc.data()?.likes || [];
    if (likes.includes(uid)) {
        await postRef.update({
            likes: firestore.FieldValue.arrayRemove(uid),
        });
    } else {
        await postRef.update({
            likes: firestore.FieldValue.arrayUnion(uid),
        });
    }
};

export const subscribeToPosts = (callback: (posts: Post[]) => void): (() => void) => {
    return firestore()
        .collection('posts')
        .orderBy('createdAt', 'desc')
        .onSnapshot(
            (snapshot) => {
                if (!snapshot) {
                    callback([]);
                    return;
                }
                const postsList: Post[] = [];
                snapshot.forEach((doc) => {
                    const data = doc.data();
                    postsList.push({
                        id: doc.id,
                        uid: data.uid,
                        userName: data.userName,
                        userPhoto: data.userPhoto || null,
                        text: data.text || '',
                        imageURL: data.imageURL || null,
                        likes: data.likes || [],
                        createdAt: data.createdAt,
                    });
                });
                callback(postsList);
            },
            (error) => {
                console.error('Error fetching posts:', error);
                callback([]);
            }
        );
};
