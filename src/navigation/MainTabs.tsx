import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import FeedStack from './FeedStack';
import ChatStack from './ChatStack';
import ProductStack from './ProductStack';
import ProfileScreen from '../screens/profile/ProfileScreen';
import { COLORS } from '../theme';

const Tab = createBottomTabNavigator();

const MainTabs = () => {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName = '';

                    if (route.name === 'Feed') {
                        iconName = focused ? 'newspaper' : 'newspaper-outline';
                    } else if (route.name === 'ChatStackTab') {
                        iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
                    } else if (route.name === 'Products') {
                        iconName = focused ? 'bag' : 'bag-outline';
                    } else if (route.name === 'Profile') {
                        iconName = focused ? 'person' : 'person-outline';
                    }

                    return <Icon name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: COLORS.primaryLight,
                tabBarInactiveTintColor: COLORS.textSecondary,
                tabBarStyle: {
                    backgroundColor: COLORS.surface,
                    borderTopWidth: 1,
                    borderTopColor: COLORS.border,
                    height: 64,
                    paddingBottom: 10,
                    paddingTop: 10,
                },
                headerShown: false,
            })}
        >
            <Tab.Screen 
                name="Feed" 
                component={FeedStack} 
                options={{ tabBarLabel: 'Feed' }} 
            />
            <Tab.Screen 
                name="ChatStackTab" 
                component={ChatStack} 
                options={{ tabBarLabel: 'Chat' }} 
            />
            <Tab.Screen 
                name="Products" 
                component={ProductStack} 
                options={{ tabBarLabel: 'Shop' }} 
            />
            <Tab.Screen 
                name="Profile" 
                component={ProfileScreen} 
                options={{ 
                    headerShown: true, 
                    title: 'Profile',
                    headerStyle: { backgroundColor: COLORS.surface },
                    headerTintColor: COLORS.text,
                    headerTitleStyle: { fontWeight: '700' },
                    headerShadowVisible: false,
                }} 
            />
        </Tab.Navigator>
    );
};

export default MainTabs;
