import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import FeedScreen from '../screens/feed/FeedScreen';
import CreatePostScreen from '../screens/feed/CreatePostScreen';
import { COLORS } from '../theme';

const Stack = createNativeStackNavigator();

const FeedStack = () => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: { backgroundColor: COLORS.surface },
                headerTintColor: COLORS.text,
                headerTitleStyle: { fontWeight: '700' },
                headerShadowVisible: false,
            }}
        >
            <Stack.Screen 
                name="FeedMain" 
                component={FeedScreen} 
                options={{ title: 'Creator Feed' }} 
            />
            <Stack.Screen 
                name="CreatePost" 
                component={CreatePostScreen} 
                options={{ title: 'Create Post' }} 
            />
        </Stack.Navigator>
    );
};

export default FeedStack;
