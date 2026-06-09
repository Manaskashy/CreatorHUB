import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import useAuthStore from '../../store/authStore';
import useAuth from '../../hooks/useAuth';
import { COLORS, FONT_SIZE, RADIUS, SPACING, SHADOWS } from '../../theme';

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
                <View style={styles.avatarContainer}>
                    <View style={styles.avatarPlaceholder}>
                        <Text style={styles.avatarText}>{getInitials(user?.name || '')}</Text>
                    </View>
                    <View style={styles.onlineBadge} />
                </View>
                
                <Text style={styles.name}>{user?.name || 'Anonymous Creator'}</Text>
                <Text style={styles.email}>{user?.email || ''}</Text>

                {/* Creator Stats Dashboard Row */}
                <View style={styles.statsContainer}>
                    <View style={styles.statBox}>
                        <Text style={styles.statValue}>14.2K</Text>
                        <Text style={styles.statLabel}>Followers</Text>
                    </View>
                    
                    <View style={styles.statDivider} />
                    
                    <View style={styles.statBox}>
                        <Text style={styles.statValue}>29</Text>
                        <Text style={styles.statLabel}>Posts</Text>
                    </View>
                    
                    <View style={styles.statDivider} />
                    
                    <View style={styles.statBox}>
                        <Text style={styles.statValue}>₹48K</Text>
                        <Text style={styles.statLabel}>Earnings</Text>
                    </View>
                </View>
            </View>

            <View style={styles.menuContainer}>
                <Text style={styles.menuHeader}>Account Settings</Text>
                
                <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
                    <Icon name="person-outline" size={20} color={COLORS.primaryLight} />
                    <Text style={styles.menuItemText}>Edit Profile</Text>
                    <Icon name="chevron-forward" size={16} color={COLORS.border} />
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
                    <Icon name="wallet-outline" size={20} color={COLORS.primaryLight} />
                    <Text style={styles.menuItemText}>Payout Details</Text>
                    <Icon name="chevron-forward" size={16} color={COLORS.border} />
                </TouchableOpacity>

                <TouchableOpacity style={styles.menuItem} activeOpacity={0.7}>
                    <Icon name="notifications-outline" size={20} color={COLORS.primaryLight} />
                    <Text style={styles.menuItemText}>Notifications</Text>
                    <Icon name="chevron-forward" size={16} color={COLORS.border} />
                </TouchableOpacity>
            </View>

            <View style={styles.spacer} />

            {/* Sign Out Button */}
            <TouchableOpacity 
                style={styles.signOutButton} 
                onPress={handleSignOut}
                activeOpacity={0.85}
                accessibilityRole="button"
                accessibilityLabel="Sign out of CreatorHub"
            >
                <Icon name="log-out-outline" size={20} color={COLORS.error} />
                <Text style={styles.signOutText}>Sign Out</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
        padding: SPACING.lg,
    },
    profileCard: {
        backgroundColor: COLORS.surface,
        borderRadius: RADIUS.lg,
        paddingVertical: SPACING.xl,
        paddingHorizontal: SPACING.lg,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.border,
        ...SHADOWS.soft,
        marginBottom: SPACING.lg,
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: SPACING.md,
    },
    avatarPlaceholder: {
        width: 84,
        height: 84,
        borderRadius: RADIUS.full,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: COLORS.primaryLight,
        ...SHADOWS.glow,
    },
    avatarText: {
        color: COLORS.white,
        fontSize: FONT_SIZE.xl + 2,
        fontWeight: 'bold',
    },
    onlineBadge: {
        position: 'absolute',
        bottom: 2,
        right: 2,
        width: 16,
        height: 16,
        borderRadius: RADIUS.full,
        backgroundColor: COLORS.success,
        borderWidth: 3,
        borderColor: COLORS.surface,
    },
    name: {
        fontSize: FONT_SIZE.lg + 1,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: 4,
    },
    email: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.textSecondary,
        marginBottom: SPACING.lg,
    },
    statsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        width: '100%',
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        paddingTop: SPACING.md,
        marginTop: SPACING.sm,
    },
    statBox: {
        alignItems: 'center',
        flex: 1,
    },
    statValue: {
        fontSize: FONT_SIZE.md + 1,
        fontWeight: '700',
        color: COLORS.text,
    },
    statLabel: {
        fontSize: FONT_SIZE.xs,
        color: COLORS.textSecondary,
        marginTop: 2,
    },
    statDivider: {
        width: 1,
        height: 24,
        backgroundColor: COLORS.border,
    },
    menuContainer: {
        backgroundColor: COLORS.surface,
        borderRadius: RADIUS.lg,
        borderWidth: 1,
        borderColor: COLORS.border,
        padding: SPACING.md,
        ...SHADOWS.soft,
    },
    menuHeader: {
        fontSize: FONT_SIZE.xs,
        fontWeight: '700',
        color: COLORS.textSecondary,
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: SPACING.sm,
        paddingHorizontal: 4,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 4,
    },
    menuItemText: {
        flex: 1,
        fontSize: FONT_SIZE.sm + 1,
        fontWeight: '600',
        color: COLORS.text,
        marginLeft: SPACING.sm,
    },
    spacer: {
        flex: 1,
    },
    signOutButton: {
        height: 52,
        borderRadius: RADIUS.md,
        borderWidth: 1.5,
        borderColor: COLORS.border,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
        backgroundColor: COLORS.surface,
        ...SHADOWS.soft,
    },
    signOutText: {
        color: COLORS.error,
        fontSize: FONT_SIZE.md - 1,
        fontWeight: '700',
        marginLeft: 8,
    },
});

export default ProfileScreen;
