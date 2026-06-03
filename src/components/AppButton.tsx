import React from 'react';
import {
    TouchableOpacity,
    Text,
    StyleSheet,
    ActivityIndicator,
    TouchableOpacityProps,
} from 'react-native';
import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../theme';

interface AppButtonProps extends TouchableOpacityProps {
    title: string;
    loading?: boolean;
    variant?: 'primary' | 'outline';
}

const AppButton: React.FC<AppButtonProps> = ({
    title,
    loading = false,
    variant = 'primary',
    style,
    disabled,
    ...rest
}) => {
    const isPrimary = variant === 'primary';

    return (
        <TouchableOpacity
            style={[
                styles.button,
                isPrimary ? styles.primary : styles.outline,
                (disabled || loading) && styles.disabled,
                style,
            ]}
            disabled={disabled || loading}
            activeOpacity={0.8}
            {...rest}>
            {loading ? (
                <ActivityIndicator color={isPrimary ? COLORS.white : COLORS.primary} />
            ) : (
                <Text style={[styles.text, !isPrimary && styles.outlineText]}>
                    {title}
                </Text>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        borderRadius: RADIUS.md,
        padding: SPACING.md,
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 52,
    },
    primary: {
        backgroundColor: COLORS.primary,
    },
    outline: {
        backgroundColor: 'transparent',
        borderWidth: 1.5,
        borderColor: COLORS.primary,
    },
    disabled: {
        opacity: 0.6,
    },
    text: {
        color: COLORS.white,
        fontSize: FONT_SIZE.md,
        fontWeight: '600',
    },
    outlineText: {
        color: COLORS.primary,
    },
});

export default AppButton;