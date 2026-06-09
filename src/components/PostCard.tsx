import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Post } from '../types/feed.types';
import { COLORS, FONT_SIZE, RADIUS, SPACING, SHADOWS } from '../theme';
import { formatTime } from '../utils/formatTime';

interface PostCardProps {
    post: Post;
    currentUserId: string;
    onLike: (postId: string) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, currentUserId, onLike }) => {
    const isLiked = post.likes.includes(currentUserId);
    const likeCount = post.likes.length;

    const getInitials = (name: string) => {
        if (!name) return '?';
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    };

    return (
        <View style={styles.card}>
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.avatarContainer}>
                    {post.userPhoto ? (
                        <Image source={{ uri: post.userPhoto }} style={styles.avatar} />
                    ) : (
                        <View style={styles.avatarPlaceholder}>
                            <Text style={styles.avatarText}>{getInitials(post.userName)}</Text>
                        </View>
                    )}
                </View>
                <View style={styles.headerText}>
                    <Text style={styles.userName}>{post.userName}</Text>
                    <Text style={styles.timestamp}>{formatTime(post.createdAt)}</Text>
                </View>
            </View>

            {/* Content */}
            <Text style={styles.postText}>{post.text}</Text>

            {post.imageURL && (
                <View style={styles.imageContainer}>
                    <Image source={{ uri: post.imageURL }} style={styles.postImage} resizeMode="cover" />
                </View>
            )}

            {/* Footer / Actions */}
            <View style={styles.footer}>
                <TouchableOpacity 
                    style={[styles.actionButton, isLiked && styles.likedActionButton]} 
                    onPress={() => onLike(post.id)}
                    activeOpacity={0.7}
                    accessibilityRole="button"
                    accessibilityLabel={isLiked ? `Liked. Total likes: ${likeCount}` : `Like post. Total likes: ${likeCount}`}
                >
                    <Icon 
                        name={isLiked ? 'heart' : 'heart-outline'} 
                        size={20} 
                        color={isLiked ? COLORS.error : COLORS.textSecondary} 
                    />
                    <Text style={[styles.actionText, isLiked && styles.likedText]}>
                        {likeCount > 0 ? `${likeCount} ${likeCount === 1 ? 'Like' : 'Likes'}` : 'Like'}
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: COLORS.surface,
        borderRadius: RADIUS.lg,
        padding: SPACING.md + 2,
        marginBottom: SPACING.md,
        borderWidth: 1,
        borderColor: COLORS.border,
        ...SHADOWS.soft,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: SPACING.sm + 2,
    },
    avatarContainer: {
        marginRight: SPACING.sm + 2,
    },
    avatar: {
        width: 44,
        height: 44,
        borderRadius: RADIUS.full,
        borderWidth: 2,
        borderColor: COLORS.primaryLight,
    },
    avatarPlaceholder: {
        width: 44,
        height: 44,
        borderRadius: RADIUS.full,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: COLORS.primaryLight,
    },
    avatarText: {
        color: COLORS.white,
        fontSize: FONT_SIZE.sm + 1,
        fontWeight: 'bold',
    },
    headerText: {
        justifyContent: 'center',
    },
    userName: {
        fontSize: FONT_SIZE.md,
        fontWeight: '700',
        color: COLORS.text,
        letterSpacing: 0.2,
    },
    timestamp: {
        fontSize: FONT_SIZE.xs,
        color: COLORS.textSecondary,
        marginTop: 2,
    },
    postText: {
        fontSize: FONT_SIZE.md - 1,
        color: COLORS.text,
        lineHeight: 22,
        marginBottom: SPACING.md,
        fontWeight: '400',
    },
    imageContainer: {
        borderRadius: RADIUS.md,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: COLORS.border,
        marginBottom: SPACING.md,
    },
    postImage: {
        width: '100%',
        height: 220,
    },
    footer: {
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        paddingTop: SPACING.sm + 2,
        flexDirection: 'row',
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: SPACING.sm + 2,
        paddingVertical: SPACING.xs + 2,
        borderRadius: RADIUS.sm,
        backgroundColor: COLORS.surfaceSecondary,
    },
    likedActionButton: {
        backgroundColor: `${COLORS.error}15`,
    },
    actionText: {
        marginLeft: 6,
        fontSize: FONT_SIZE.sm - 1,
        color: COLORS.textSecondary,
        fontWeight: '600',
    },
    likedText: {
        color: COLORS.error,
    },
});

export default PostCard;
