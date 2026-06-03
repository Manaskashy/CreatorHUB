import { auth, firestore } from '../config/firebase';
import { SignupForm, LoginForm } from '../types/auth.types';

export const signUpService = async ({ name, email, password }: SignupForm): Promise<void> => {
    const userCredential = await auth().createUserWithEmailAndPassword(email, password);
    const { user } = userCredential;

    await user.updateProfile({ displayName: name });

    await firestore().collection('users').doc(user.uid).set({
        uid: user.uid,
        name,
        email,
        photoURL: null,
        createdAt: firestore.FieldValue.serverTimestamp(),
    });
};

export const signInService = async ({ email, password }: LoginForm): Promise<void> => {
    await auth().signInWithEmailAndPassword(email, password);
};

export const signOutService = async (): Promise<void> => {
    await auth().signOut();
};

export const sendPasswordResetService = async (email: string): Promise<void> => {
    await auth().sendPasswordResetEmail(email);
};