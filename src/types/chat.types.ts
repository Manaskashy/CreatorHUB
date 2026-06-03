import { FirebaseFirestoreTypes } from '@react-native-firebase/firestore';

export interface Message {
    id: string;
    senderId: string;
    text: string;
    createdAt: FirebaseFirestoreTypes.Timestamp | null;
    status: 'sending' | 'sent';
}

export interface ChatUser {
    uid: string;
    name: string;
    photoURL: string | null;
}
