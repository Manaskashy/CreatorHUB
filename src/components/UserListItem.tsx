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
        <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
            <View style={styles.avatarContainer}>
                {user.photoURL ? (
                    <Image source={{ uri: user.photoURL }} style={styles.avatar} />
                ) : (
                    <View style={styles.avatarPlaceholder}>
                        <Text style={styles.avatarText}>{getInitials(user.name)}</Text>
                    </View>
                )}
            </View>

            <View style={styles.details}>
                <Text style={styles.name}>{user.name}</Text>
            </View>

            <Icon name="chevron-forward" size={20} color={COLORS.border} />
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.md,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
        backgroundColor: COLORS.white,
    },
    avatarContainer: {
        marginRight: SPACING.md,
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: RADIUS.full,
    },
    avatarPlaceholder: {
        width: 48,
        height: 48,
        borderRadius: RADIUS.full,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        color: COLORS.white,
        fontSize: FONT_SIZE.md,
        fontWeight: 'bold',
    },
    details: {
        flex: 1,
        justifyContent: 'center',
    },
    name: {
        fontSize: FONT_SIZE.md,
        fontWeight: '600',
        color: COLORS.text,
    },
});

export default UserListItem;
