import React, { useState } from 'react';
import {
    View,
    TextInput,
    Text,
    StyleSheet,
    TextInputProps,
    ViewStyle,
    TextStyle,
} from 'react-native';
import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../theme';

interface AppInputProps extends TextInputProps {
    label?: string;
    error?: string;
    containerStyle?: ViewStyle;
}

const AppInput: React.FC<AppInputProps> = ({ label, error, style, containerStyle, ...rest }) => {
    const [isFocused, setIsFocused] = useState(false);

    return (
        <View style={[styles.container, containerStyle]}>
            {label && <Text style={[styles.label, isFocused && styles.labelFocused]}>{label}</Text>}
            <TextInput
                style={[
                    styles.input,
                    isFocused ? styles.inputFocused : null,
                    error ? styles.inputError : null,
                    style as TextStyle,
                ]}
                placeholderTextColor={COLORS.placeholder}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                accessibilityLabel={label}
                accessibilityInvalid={!!error}
                accessibilityErrorMessage={error}
                {...rest}
            />
            {error && <Text style={styles.errorText}>⚠️ {error}</Text>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: SPACING.md,
        width: '100%',
    },
    label: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.textSecondary,
        marginBottom: SPACING.xs,
        fontWeight: '600',
        letterSpacing: 0.2,
    },
    labelFocused: {
        color: COLORS.primaryLight,
    },
    input: {
        borderWidth: 1.5,
        borderColor: COLORS.border,
        borderRadius: RADIUS.md,
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.md - 2,
        fontSize: FONT_SIZE.md,
        color: COLORS.text,
        backgroundColor: COLORS.surfaceSecondary,
    },
    inputFocused: {
        borderColor: COLORS.borderActive,
        backgroundColor: COLORS.surface,
    },
    inputError: {
        borderColor: COLORS.error,
    },
    errorText: {
        fontSize: FONT_SIZE.xs,
        color: COLORS.error,
        marginTop: SPACING.xs,
        fontWeight: '500',
    },
});

export default AppInput;