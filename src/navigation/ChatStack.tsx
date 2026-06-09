import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ChatListScreen from '../screens/chat/ChatListScreen';
import ChatScreen from '../screens/chat/ChatScreen';
import { COLORS } from '../theme';

const Stack = createNativeStackNavigator();

const ChatStack = () => {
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
                name="ChatList" 
                component={ChatListScreen} 
                options={{ title: 'Messages' }} 
            />
            <Stack.Screen 
                name="Chat" 
                component={ChatScreen} 
                options={({ route }: any) => ({ title: route.params?.userName || 'Chat' })} 
            />
        </Stack.Navigator>
    );
};

export default ChatStack;
