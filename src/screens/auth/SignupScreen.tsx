import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import useAuth from '../../hooks/useAuth';
import AppInput from '../../components/AppInput';
import AppButton from '../../components/AppButton';
import { COLORS, FONT_SIZE, RADIUS, SPACING, SHADOWS } from '../../theme';

const SignupScreen = ({ navigation }: any) => {
    const { name, setName, email, setEmail, password, setPassword, loading, handleSignup } = useAuth();

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <ScrollView
                contentContainerStyle={styles.inner}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}>

                {/* Brand Logo Header */}
                <View style={styles.logoContainer}>
                    <View style={styles.logoGlow}>
                        <Icon name="rocket-outline" size={32} color={COLORS.white} />
                    </View>
                    <Text style={styles.title}>CreatorHub</Text>
                    <Text style={styles.subtitle}>Join a global sandbox of developers, designers, and authors</Text>
                </View>

                {/* Form Card */}
                <View style={styles.formContainer}>
                    <Text style={styles.sectionHeader}>Create Account</Text>

                    <AppInput
                        label="Full Name"
                        placeholder="Enter your name"
                        value={name}
                        onChangeText={setName}
                        autoCapitalize="words"
                    />

                    <AppInput
                        label="Email Address"
                        placeholder="Enter your email"
                        value={email}
                        onChangeText={setEmail}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        autoCorrect={false}
                    />

                    <AppInput
                        label="Password"
                        placeholder="Minimum 6 characters"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                        autoCapitalize="none"
                        autoCorrect={false}
                    />

                    <AppButton
                        title="Sign Up & Get Started"
                        onPress={handleSignup}
                        loading={loading}
                        glow
                        style={styles.submitButton}
                    />

                    <View style={styles.dividerContainer}>
                        <View style={styles.dividerLine} />
                        <Text style={styles.dividerText}>already registered?</Text>
                        <View style={styles.dividerLine} />
                    </View>

                    <AppButton
                        title="Back to Login"
                        onPress={() => navigation.goBack()}
                        variant="outline"
                        style={styles.loginButton}
                    />
                </View>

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
    logoContainer: {
        alignItems: 'center',
        marginBottom: SPACING.xl,
        marginTop: SPACING.md,
    },
    logoGlow: {
        width: 68,
        height: 68,
        borderRadius: RADIUS.lg,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.md,
        ...SHADOWS.glow,
    },
    title: {
        fontSize: FONT_SIZE.xxl - 2,
        fontWeight: '800',
        color: COLORS.text,
        letterSpacing: 0.5,
    },
    subtitle: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.textSecondary,
        textAlign: 'center',
        marginTop: 6,
        paddingHorizontal: SPACING.md,
        lineHeight: 18,
    },
    formContainer: {
        backgroundColor: COLORS.surface,
        borderRadius: RADIUS.lg,
        padding: SPACING.lg,
        borderWidth: 1,
        borderColor: COLORS.border,
        ...SHADOWS.medium,
        marginBottom: SPACING.md,
    },
    sectionHeader: {
        fontSize: FONT_SIZE.lg,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: SPACING.md,
    },
    submitButton: {
        width: '100%',
        marginTop: SPACING.sm,
    },
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: SPACING.md,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: COLORS.border,
    },
    dividerText: {
        color: COLORS.textSecondary,
        paddingHorizontal: SPACING.md,
        fontSize: 10,
        fontWeight: '600',
        textTransform: 'uppercase',
    },
    loginButton: {
        width: '100%',
    },
});

export default SignupScreen;