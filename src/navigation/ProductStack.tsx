import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProductListScreen from '../screens/products/ProductListScreen';
import AddProductScreen from '../screens/products/AddProductScreen';
import MockPaymentScreen from '../screens/products/MockPaymentScreen';
import OrderSuccessScreen from '../screens/products/OrderSuccessScreen';
import { COLORS } from '../theme';

const Stack = createNativeStackNavigator();

const ProductStack = () => {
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
                name="ProductList" 
                component={ProductListScreen} 
                options={{ title: 'Marketplace' }} 
            />
            <Stack.Screen 
                name="AddProduct" 
                component={AddProductScreen} 
                options={{ title: 'List a Product' }} 
            />
            <Stack.Screen 
                name="MockPayment" 
                component={MockPaymentScreen} 
                options={{ title: 'Secure Checkout' }} 
            />
            <Stack.Screen 
                name="OrderSuccess" 
                component={OrderSuccessScreen} 
                options={{ headerShown: false }} 
            />
        </Stack.Navigator>
    );
};

export default ProductStack;
