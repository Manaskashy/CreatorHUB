import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Product } from '../types/product.types';
import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../theme';
import AppButton from './AppButton';

interface ProductCardProps {
    product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const navigation = useNavigation<any>();

    const handleBuyNow = () => {
        navigation.navigate('MockPayment', { product });
    };

    return (
        <View style={styles.card}>
            {product.imageURL ? (
                <Image source={{ uri: product.imageURL }} style={styles.image} resizeMode="cover" />
            ) : (
                <View style={[styles.image, styles.placeholderContainer]}>
                    <Icon name="bag-handle-outline" size={36} color={COLORS.placeholder} />
                </View>
            )}
            
            <View style={styles.content}>
                <Text style={styles.title} numberOfLines={1}>{product.title}</Text>
                <Text style={styles.seller} numberOfLines={1}>by {product.userName}</Text>
                <Text style={styles.price}>₹{Number(product.price).toLocaleString()}</Text>
                
                <AppButton
                    title="Buy Now"
                    onPress={handleBuyNow}
                    style={styles.buyButton}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: COLORS.white,
        borderRadius: RADIUS.md,
        margin: SPACING.xs,
        flex: 1,
        maxWidth: '48%', // Ensure grid item has space
        shadowColor: COLORS.black,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 2,
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        height: 120,
    },
    placeholderContainer: {
        backgroundColor: COLORS.surface,
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        padding: SPACING.sm,
    },
    title: {
        fontSize: FONT_SIZE.sm + 1,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    seller: {
        fontSize: FONT_SIZE.xs,
        color: COLORS.textSecondary,
        marginTop: 2,
    },
    price: {
        fontSize: FONT_SIZE.md,
        fontWeight: '700',
        color: COLORS.primary,
        marginVertical: SPACING.xs,
    },
    buyButton: {
        minHeight: 36,
        padding: 6,
        marginTop: SPACING.xs,
    },
    buyButtonText: {
        fontSize: FONT_SIZE.sm,
    },
});

export default ProductCard;
