import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import useAuthStore from '../../store/authStore';
import useAuth from '../../hooks/useAuth';
import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../../theme';

const ProfileScreen = () => {
    const { user } = useAuthStore();
    const { handleSignOut } = useAuth();

    const getInitials = (name: string) => {
        if (!name) return '?';
        return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    };

    return (
        <View style={styles.container}>
            {/* Profile Info Card */}
            <View style={styles.profileCard}>
                <View style={styles.avatarPlaceholder}>
                    <Text style={styles.avatarText}>{getInitials(user?.name || '')}</Text>
                </View>
                
                <Text style={styles.name}>{user?.name || 'Anonymous Creator'}</Text>
                <Text style={styles.email}>{user?.email || ''}</Text>
            </View>

            <View style={styles.spacer} />

            {/* Sign Out Button */}
            <TouchableOpacity 
                style={styles.signOutButton} 
                onPress={handleSignOut}
                activeOpacity={0.8}
            >
                <Text style={styles.signOutText}>Sign Out</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.surface,
        padding: SPACING.lg,
        justifyContent: 'center',
    },
    profileCard: {
        backgroundColor: COLORS.white,
        borderRadius: RADIUS.lg,
        paddingVertical: SPACING.xl,
        paddingHorizontal: SPACING.lg,
        alignItems: 'center',
        shadowColor: COLORS.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 3,
    },
    avatarPlaceholder: {
        width: 90,
        height: 90,
        borderRadius: RADIUS.full,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.md,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 6,
        elevation: 4,
    },
    avatarText: {
        color: COLORS.white,
        fontSize: FONT_SIZE.xxl - 4,
        fontWeight: 'bold',
    },
    name: {
        fontSize: FONT_SIZE.xl - 2,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: 4,
    },
    email: {
        fontSize: FONT_SIZE.md - 1,
        color: COLORS.textSecondary,
    },
    spacer: {
        height: SPACING.lg,
    },
    signOutButton: {
        height: 52,
        borderRadius: RADIUS.md,
        borderWidth: 1.5,
        borderColor: COLORS.error,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'transparent',
    },
    signOutText: {
        color: COLORS.error,
        fontSize: FONT_SIZE.md,
        fontWeight: '600',
    },
});

export default ProfileScreen;
