import { firestore } from '../config/firebase';
import { Message, ChatUser } from '../types/chat.types';

// Deterministic ID for one-to-one chats
export const getChatId = (uid1: string, uid2: string): string => {
    return [uid1, uid2].sort().join('_');
};

export const sendMessage = async (chatId: string, senderId: string, text: string): Promise<void> => {
    const chatRef = firestore().collection('chats').doc(chatId);
    await chatRef.set(
        {
            participants: chatId.split('_'),
            lastMessage: text,
            lastUpdated: firestore.FieldValue.serverTimestamp(),
        },
        { merge: true }
    );

    await chatRef.collection('messages').add({
        senderId,
        text,
        createdAt: firestore.FieldValue.serverTimestamp(),
        status: 'sent',
    });
};

export const subscribeToMessages = (chatId: string, callback: (messages: Message[]) => void): (() => void) => {
    return firestore()
        .collection('chats')
        .doc(chatId)
        .collection('messages')
        .orderBy('createdAt', 'asc')
        .onSnapshot(
            (snapshot) => {
                if (!snapshot) {
                    callback([]);
                    return;
                }
                const messagesList: Message[] = [];
                snapshot.forEach((doc) => {
                    const data = doc.data();
                    messagesList.push({
                        id: doc.id,
                        senderId: data.senderId,
                        text: data.text || '',
                        createdAt: data.createdAt,
                        status: data.status || 'sent',
                    });
                });
                callback(messagesList);
            },
            (error) => {
                console.error('Error subscribing to messages:', error);
                callback([]);
            }
        );
};

export const getAllUsers = async (currentUid: string): Promise<ChatUser[]> => {
    const snapshot = await firestore().collection('users').get();
    const usersList: ChatUser[] = [];
    
    snapshot.forEach((doc) => {
        const data = doc.data();
        if (data.uid !== currentUid) {
            usersList.push({
                uid: data.uid,
                name: data.name || 'Anonymous User',
                photoURL: data.photoURL || null,
            });
        }
    });
    
    return usersList;
};
