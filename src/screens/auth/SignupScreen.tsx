import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from 'react-native';
import useAuth from '../../hooks/useAuth';
import AppInput from '../../components/AppInput';
import AppButton from '../../components/AppButton';
import { COLORS, FONT_SIZE, SPACING } from '../../theme';

const SignupScreen = ({ navigation }: any) => {
    const { name, setName, email, setEmail, password, setPassword, loading, handleSignup } = useAuth();

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <ScrollView
                contentContainerStyle={styles.inner}
                keyboardShouldPersistTaps="handled">

                <Text style={styles.title}>Creator Hub</Text>
                <Text style={styles.subtitle}>Create your account ✨</Text>

                <AppInput
                    label="Full Name"
                    placeholder="Enter your full name"
                    value={name}
                    onChangeText={setName}
                />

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
                    placeholder="Minimum 6 characters"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />

                <AppButton
                    title="Create Account"
                    onPress={handleSignup}
                    loading={loading}
                />

                <AppButton
                    title="Already have an account? Login"
                    onPress={() => navigation.goBack()}
                    variant="outline"
                    style={styles.loginButton}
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
    loginButton: {
        marginTop: SPACING.sm,
    },
});

export default SignupScreen;