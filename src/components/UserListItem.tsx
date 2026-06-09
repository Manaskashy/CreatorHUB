import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { ChatUser } from '../types/chat.types';
import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../theme';

interface UserListItemProps {
    user: ChatUser;
    onPress: () => void;
}

const UserListItem: React.FC<UserListItemProps> = ({ user, onPress }) => {
    const getInitials = (name: string) => {
        if (!name) return '?';
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    };

    return (
        <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.75}>
            <View style={styles.avatarContainer}>
                {user.photoURL ? (
                    <Image source={{ uri: user.photoURL }} style={styles.avatar} />
                ) : (
                    <View style={styles.avatarPlaceholder}>
                        <Text style={styles.avatarText}>{getInitials(user.name)}</Text>
                    </View>
                )}
                <View style={styles.statusIndicator} />
            </View>

            <View style={styles.details}>
                <Text style={styles.name}>{user.name}</Text>
                <Text style={styles.statusText}>Active now</Text>
            </View>

            <Icon name="chevron-forward" size={18} color={COLORS.primaryLight} />
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.md - 2,
        backgroundColor: COLORS.surface,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    avatarContainer: {
        marginRight: SPACING.md,
        position: 'relative',
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: RADIUS.full,
        borderWidth: 1.5,
        borderColor: COLORS.primaryLight,
    },
    avatarPlaceholder: {
        width: 48,
        height: 48,
        borderRadius: RADIUS.full,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1.5,
        borderColor: COLORS.primaryLight,
    },
    avatarText: {
        color: COLORS.white,
        fontSize: FONT_SIZE.md,
        fontWeight: 'bold',
    },
    statusIndicator: {
        position: 'absolute',
        bottom: 1,
        right: 1,
        width: 12,
        height: 12,
        borderRadius: RADIUS.full,
        backgroundColor: COLORS.success,
        borderWidth: 2,
        borderColor: COLORS.surface,
    },
    details: {
        flex: 1,
        justifyContent: 'center',
    },
    name: {
        fontSize: FONT_SIZE.md,
        fontWeight: '600',
        color: COLORS.text,
        letterSpacing: 0.1,
    },
    statusText: {
        fontSize: FONT_SIZE.xs,
        color: COLORS.textSecondary,
        marginTop: 2,
    },
});

export default UserListItem;
