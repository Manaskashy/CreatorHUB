import { FirebaseFirestoreTypes } from '@react-native-firebase/firestore';

export interface Product {
    id: string;
    uid: string;
    userName: string;
    title: string;
    price: number;
    imageURL: string | null;
    createdAt: FirebaseFirestoreTypes.Timestamp;
}
