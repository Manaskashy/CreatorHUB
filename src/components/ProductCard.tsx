import React from 'react';
import { View, Text, StyleSheet, Image, ViewStyle, ImageStyle } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Product } from '../types/product.types';
import { COLORS, FONT_SIZE, RADIUS, SPACING, SHADOWS } from '../theme';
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
            {/* Image & Price Badge Container */}
            <View style={styles.imageContainer}>
                {product.imageURL ? (
                    <Image source={{ uri: product.imageURL }} style={styles.image} resizeMode="cover" />
                ) : (
                    <View style={styles.placeholderContainer}>
                        <Icon name="bag-handle-outline" size={32} color={COLORS.placeholder} />
                    </View>
                )}
                
                {/* Floating Glassmorphic Price Badge */}
                <View style={styles.priceBadge}>
                    <Text style={styles.priceText}>₹{Number(product.price).toLocaleString()}</Text>
                </View>
            </View>
            
            {/* Content info */}
            <View style={styles.content}>
                <Text style={styles.title} numberOfLines={1}>{product.title}</Text>
                
                <View style={styles.sellerRow}>
                    <Icon name="person-circle-outline" size={14} color={COLORS.textSecondary} />
                    <Text style={styles.seller} numberOfLines={1}>
                        {product.userName}
                    </Text>
                </View>
                
                <AppButton
                    title="Buy Now"
                    onPress={handleBuyNow}
                    size="small"
                    glow
                    style={styles.buyButton}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: COLORS.surface,
        borderRadius: RADIUS.lg,
        margin: SPACING.xs,
        flex: 1,
        maxWidth: '48%', // Ensures proper double column grid sizing
        borderWidth: 1,
        borderColor: COLORS.border,
        ...SHADOWS.soft,
        overflow: 'hidden',
    },
    imageContainer: {
        position: 'relative',
        width: '100%',
        height: 130,
        backgroundColor: COLORS.surfaceSecondary,
    },
    image: {
        width: '100%',
        height: '100%',
    },
    placeholderContainer: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
    },
    priceBadge: {
        position: 'absolute',
        bottom: 8,
        right: 8,
        backgroundColor: 'rgba(15, 13, 30, 0.85)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: RADIUS.sm,
        paddingHorizontal: SPACING.xs + 2,
        paddingVertical: 4,
    },
    priceText: {
        color: COLORS.white,
        fontSize: FONT_SIZE.xs + 1,
        fontWeight: '700',
    },
    content: {
        padding: SPACING.sm + 2,
    },
    title: {
        fontSize: FONT_SIZE.sm + 1,
        fontWeight: '700',
        color: COLORS.text,
        letterSpacing: 0.1,
    },
    sellerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
        marginBottom: SPACING.sm,
    },
    seller: {
        fontSize: FONT_SIZE.xs,
        color: COLORS.textSecondary,
        marginLeft: 4,
        fontWeight: '500',
    },
    buyButton: {
        width: '100%',
        marginTop: 2,
    },
});

export default ProductCard;
