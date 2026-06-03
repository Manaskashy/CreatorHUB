import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Post } from '../types/feed.types';
import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../theme';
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
                <Image source={{ uri: post.imageURL }} style={styles.postImage} resizeMode="cover" />
            )}

            {/* Footer / Actions */}
            <View style={styles.footer}>
                <TouchableOpacity 
                    style={styles.actionButton} 
                    onPress={() => onLike(post.id)}
                    activeOpacity={0.7}
                >
                    <Icon 
                        name={isLiked ? 'heart' : 'heart-outline'} 
                        size={22} 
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
        backgroundColor: COLORS.white,
        borderRadius: RADIUS.md,
        padding: SPACING.md,
        marginBottom: SPACING.md,
        shadowColor: COLORS.black,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: SPACING.sm,
    },
    avatarContainer: {
        marginRight: SPACING.sm,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: RADIUS.full,
    },
    avatarPlaceholder: {
        width: 40,
        height: 40,
        borderRadius: RADIUS.full,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        color: COLORS.white,
        fontSize: FONT_SIZE.sm,
        fontWeight: 'bold',
    },
    headerText: {
        justifyContent: 'center',
    },
    userName: {
        fontSize: FONT_SIZE.md,
        fontWeight: '600',
        color: COLORS.text,
    },
    timestamp: {
        fontSize: FONT_SIZE.xs,
        color: COLORS.textSecondary,
        marginTop: 2,
    },
    postText: {
        fontSize: FONT_SIZE.md,
        color: COLORS.text,
        lineHeight: 22,
        marginBottom: SPACING.sm,
    },
    postImage: {
        width: '100%',
        height: 200,
        borderRadius: RADIUS.sm,
        marginBottom: SPACING.sm,
    },
    footer: {
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        paddingTop: SPACING.sm,
        flexDirection: 'row',
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    actionText: {
        marginLeft: 6,
        fontSize: FONT_SIZE.sm,
        color: COLORS.textSecondary,
        fontWeight: '500',
    },
    likedText: {
        color: COLORS.error,
        fontWeight: '600',
    },
});

export default PostCard;
