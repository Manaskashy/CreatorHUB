import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
import useAuth from '../../hooks/useAuth';
import AppInput from '../../components/AppInput';
import AppButton from '../../components/AppButton';
import { COLORS, FONT_SIZE, SPACING } from '../../theme';

const LoginScreen = ({ navigation }: any) => {
    const { email, setEmail, password, setPassword, loading, handleLogin, handlePasswordReset } = useAuth();

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <ScrollView
                contentContainerStyle={styles.inner}
                keyboardShouldPersistTaps="handled">

                <Text style={styles.title}>CreatorHub</Text>
                <Text style={styles.subtitle}>Welcome back</Text>

                <AppInput
                    label="Email"
                    placeholder="Enter your email"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                />

                <AppInput
                    label="Password"
                    placeholder="Enter your password"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />

                <TouchableOpacity
                    onPress={handlePasswordReset}
                    style={styles.forgotContainer}
                    activeOpacity={0.7}
                >
                    <Text style={styles.forgotText}>Forgot Password?</Text>
                </TouchableOpacity>

                <AppButton
                    title="Login"
                    onPress={handleLogin}
                    loading={loading}
                />

                <AppButton
                    title="Don't have an account? Sign Up"
                    onPress={() => navigation.navigate('Signup')}
                    variant="outline"
                    style={styles.signUpButton}
                />

            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    inner: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: SPACING.lg,
    },
    title: {
        fontSize: FONT_SIZE.xxl,
        fontWeight: '700',
        color: COLORS.primary,
        marginBottom: SPACING.xs,
    },
    subtitle: {
        fontSize: FONT_SIZE.lg,
        color: COLORS.textSecondary,
        marginBottom: SPACING.xl,
    },
    forgotContainer: {
        alignSelf: 'flex-end',
        marginBottom: SPACING.lg,
    },
    forgotText: {
        color: COLORS.primary,
        fontSize: FONT_SIZE.sm,
        fontWeight: '600',
    },
    signUpButton: {
        marginTop: SPACING.sm,
    },
});

export default LoginScreen;