import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { View } from 'react-native';
import auth from '@react-native-firebase/auth';
import useAuthStore from '../store/authStore';
import AuthStack from './AuthStack';
import AppLoader from '../components/AppLoader';

import MainTabs from './MainTabs';

const AppNavigator = () => {
    const { user, setUser } = useAuthStore();
    const [initializing, setInitializing] = useState(true);

    useEffect(() => {
        const unsubscribe = auth().onAuthStateChanged((firebaseUser) => {
            if (firebaseUser) {
                setUser({
                    uid: firebaseUser.uid,
                    name: firebaseUser.displayName || 'Anonymous Creator',
                    email: firebaseUser.email || '',
                    photoURL: firebaseUser.photoURL || null,
                    createdAt: null,
                });
            } else {
                setUser(null);
            }
            if (initializing) setInitializing(false);
        });

        return unsubscribe;
    }, []);

    if (initializing) return <AppLoader />;

    return (
        <NavigationContainer>
            {user ? <MainTabs /> : <AuthStack />}
        </NavigationContainer>
    );
};

export default AppNavigator;