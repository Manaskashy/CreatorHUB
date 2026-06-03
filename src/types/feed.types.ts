import { FirebaseFirestoreTypes } from '@react-native-firebase/firestore';

export interface Post {
    id: string;
    uid: string;
    userName: string;
    userPhoto: string | null;
    text: string;
    imageURL: string | null;
    likes: string[]; // Array of user IDs who liked the post
    createdAt: FirebaseFirestoreTypes.Timestamp;
}
