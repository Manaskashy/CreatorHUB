import React from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import useProducts from '../../hooks/useProducts';
import ProductCard from '../../components/ProductCard';
import AppLoader from '../../components/AppLoader';
import EmptyState from '../../components/EmptyState';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../../theme';

const ProductListScreen = ({ navigation }: any) => {
    const { products, loading } = useProducts();

    if (loading && products.length === 0) {
        return <AppLoader />;
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={products}
                keyExtractor={(item) => item.id}
                numColumns={2}
                renderItem={({ item }) => <ProductCard product={item} />}
                contentContainerStyle={styles.listContent}
                columnWrapperStyle={styles.columnWrapper}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <EmptyState
                            icon="🛍️"
                            title="No products yet"
                            subtitle="Be the first to list a digital product or service in the CreatorHub marketplace!"
                        />
                    </View>
                }
            />

            {/* Glowing Floating Action Button */}
            <TouchableOpacity
                style={styles.fab}
                activeOpacity={0.8}
                onPress={() => navigation.navigate('AddProduct')}
                accessibilityLabel="List new product"
                accessibilityRole="button"
            >
                <Icon name="add-sharp" size={28} color={COLORS.white} />
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    listContent: {
        padding: SPACING.sm,
        flexGrow: 1,
    },
    columnWrapper: {
        justifyContent: 'space-between',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        paddingVertical: 100,
    },
    fab: {
        position: 'absolute',
        bottom: 24,
        right: 24,
        width: 56,
        height: 56,
        borderRadius: RADIUS.full,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        ...SHADOWS.glow,
    },
});

export default ProductListScreen;
