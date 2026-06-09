import React from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import useFeed from '../../hooks/useFeed';
import PostCard from '../../components/PostCard';
import AppLoader from '../../components/AppLoader';
import EmptyState from '../../components/EmptyState';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../../theme';

const FeedScreen = ({ navigation }: any) => {
    const { posts, loading, handleLike, currentUser } = useFeed();

    if (loading && posts.length === 0) {
        return <AppLoader />;
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={posts}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <PostCard
                        post={item}
                        currentUserId={currentUser?.uid || ''}
                        onLike={handleLike}
                    />
                )}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <EmptyState
                            icon="📝"
                            title="No posts yet"
                            subtitle="Be the first to share something with the CreatorHub community!"
                        />
                    </View>
                }
            />
            
            {/* Glowing Floating Action Button */}
            <TouchableOpacity
                style={styles.fab}
                activeOpacity={0.8}
                onPress={() => navigation.navigate('CreatePost')}
                accessibilityLabel="Create new post"
                accessibilityRole="button"
            >
                <Icon name="create-sharp" size={26} color={COLORS.white} />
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
        padding: SPACING.md,
        flexGrow: 1,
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

export default FeedScreen;
