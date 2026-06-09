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
import Icon from 'react-native-vector-icons/Ionicons';
import useAuth from '../../hooks/useAuth';
import AppInput from '../../components/AppInput';
import AppButton from '../../components/AppButton';
import { COLORS, FONT_SIZE, RADIUS, SPACING, SHADOWS } from '../../theme';

const LoginScreen = ({ navigation }: any) => {
    const { email, setEmail, password, setPassword, loading, handleLogin, handlePasswordReset } = useAuth();

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <ScrollView
                contentContainerStyle={styles.inner}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}>

                {/* Brand Logo & Tagline */}
                <View style={styles.logoContainer}>
                    <View style={styles.logoGlow}>
                        <Icon name="sparkles" size={32} color={COLORS.white} />
                    </View>
                    <Text style={styles.title}>CreatorHub</Text>
                    <Text style={styles.subtitle}>Empowering the next generation of digital builders</Text>
                </View>

                {/* Form Wrapper */}
                <View style={styles.formContainer}>
                    <Text style={styles.sectionHeader}>Welcome Back</Text>
                    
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
                        placeholder="Enter your password"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry
                        autoCapitalize="none"
                        autoCorrect={false}
                    />

                    <TouchableOpacity
                        onPress={handlePasswordReset}
                        style={styles.forgotContainer}
                        activeOpacity={0.7}
                        accessibilityRole="button"
                        accessibilityLabel="Forgot Password"
                    >
                        <Text style={styles.forgotText}>Forgot Password?</Text>
                    </TouchableOpacity>

                    <AppButton
                        title="Login to Account"
                        onPress={handleLogin}
                        loading={loading}
                        glow
                        style={styles.loginBtn}
                    />

                    <View style={styles.dividerContainer}>
                        <View style={styles.dividerLine} />
                        <Text style={styles.dividerText}>or</Text>
                        <View style={styles.dividerLine} />
                    </View>

                    <AppButton
                        title="Create New Account"
                        onPress={() => navigation.navigate('Signup')}
                        variant="outline"
                        style={styles.signUpButton}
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
    },
    sectionHeader: {
        fontSize: FONT_SIZE.lg,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: SPACING.md,
    },
    forgotContainer: {
        alignSelf: 'flex-end',
        marginBottom: SPACING.lg,
    },
    forgotText: {
        color: COLORS.primaryLight,
        fontSize: FONT_SIZE.sm - 1,
        fontWeight: '600',
    },
    loginBtn: {
        width: '100%',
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
        fontSize: FONT_SIZE.xs,
        fontWeight: '600',
        textTransform: 'uppercase',
    },
    signUpButton: {
        width: '100%',
    },
});

export default LoginScreen;