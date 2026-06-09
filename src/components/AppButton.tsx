import React from 'react';
import {
    TouchableOpacity,
    Text,
    StyleSheet,
    ActivityIndicator,
    TouchableOpacityProps,
    ViewStyle,
} from 'react-native';
import { COLORS, FONT_SIZE, RADIUS, SPACING, SHADOWS } from '../theme';

interface AppButtonProps extends TouchableOpacityProps {
    title: string;
    loading?: boolean;
    variant?: 'primary' | 'outline' | 'danger';
    size?: 'small' | 'medium' | 'large';
    glow?: boolean;
}

const AppButton: React.FC<AppButtonProps> = ({
    title,
    loading = false,
    variant = 'primary',
    size = 'medium',
    glow = false,
    style,
    disabled,
    ...rest
}) => {
    const isPrimary = variant === 'primary';
    const isDanger = variant === 'danger';
    const isOutline = variant === 'outline';

    const getButtonStyle = () => {
        if (isPrimary) return styles.primary;
        if (isDanger) return styles.danger;
        return styles.outline;
    };

    const getTextStyle = () => {
        if (isOutline) return styles.outlineText;
        return styles.text;
    };

    const getSizeStyle = () => {
        if (size === 'small') return styles.smallBtn;
        if (size === 'large') return styles.largeBtn;
        return styles.mediumBtn;
    };

    const getLoaderColor = () => {
        if (isOutline) return COLORS.primary;
        return COLORS.white;
    };

    return (
        <TouchableOpacity
            style={[
                styles.button,
                getButtonStyle(),
                getSizeStyle(),
                glow && isPrimary && SHADOWS.glow,
                (disabled || loading) && styles.disabled,
                style as ViewStyle,
            ]}
            disabled={disabled || loading}
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityState={{ disabled: !!disabled, busy: loading }}
            {...rest}>
            {loading ? (
                <ActivityIndicator size={size === 'small' ? 'small' : 'small'} color={getLoaderColor()} />
            ) : (
                <Text style={[getTextStyle(), size === 'small' && styles.smallText]}>
                    {title}
                </Text>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        borderRadius: RADIUS.md,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
    },
    mediumBtn: {
        paddingVertical: SPACING.md - 2,
        paddingHorizontal: SPACING.lg,
        minHeight: 52,
    },
    smallBtn: {
        paddingVertical: SPACING.xs + 2,
        paddingHorizontal: SPACING.md,
        minHeight: 38,
        borderRadius: RADIUS.sm,
    },
    largeBtn: {
        paddingVertical: SPACING.md,
        paddingHorizontal: SPACING.xl,
        minHeight: 58,
        borderRadius: RADIUS.lg,
    },
    primary: {
        backgroundColor: COLORS.primary,
    },
    danger: {
        backgroundColor: COLORS.error,
    },
    outline: {
        backgroundColor: 'transparent',
        borderWidth: 1.5,
        borderColor: COLORS.primary,
    },
    disabled: {
        opacity: 0.5,
    },
    text: {
        color: COLORS.white,
        fontSize: FONT_SIZE.md,
        fontWeight: '600',
        letterSpacing: 0.3,
    },
    smallText: {
        fontSize: FONT_SIZE.sm,
        fontWeight: '600',
    },
    outlineText: {
        color: COLORS.primaryLight,
    },
});

export default AppButton;