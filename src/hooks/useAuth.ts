import { useState } from 'react';
import { Alert } from 'react-native';
import { signInService, signUpService, signOutService, sendPasswordResetService } from '../services/authService';
import useAuthStore from '../store/authStore';
import { isValidEmail, isValidPassword, isValidName, getAuthError } from '../utils/validators';

const useAuth = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const { loading, setLoading, setError } = useAuthStore();

    const handleLogin = async (): Promise<void> => {
        if (!email || !password) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }
        if (!isValidEmail(email)) {
            Alert.alert('Error', 'Please enter a valid email');
            return;
        }
        if (!isValidPassword(password)) {
            Alert.alert('Error', 'Password must be at least 6 characters');
            return;
        }

        try {
            setLoading(true);
            setError(null);
            await signInService({ email, password });
        } catch (err: any) {
            const message = getAuthError(err.code);
            setError(message);
            Alert.alert('Login Failed', message);
        } finally {
            setLoading(false);
        }
    };

    const handleSignup = async (): Promise<void> => {
        if (!name || !email || !password) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }
        if (!isValidName(name)) {
            Alert.alert('Error', 'Name must be at least 2 characters');
            return;
        }
        if (!isValidEmail(email)) {
            Alert.alert('Error', 'Please enter a valid email');
            return;
        }
        if (!isValidPassword(password)) {
            Alert.alert('Error', 'Password must be at least 6 characters');
            return;
        }

        try {
            setLoading(true);
            setError(null);
            await signUpService({ name, email, password });
        } catch (err: any) {
            const message = getAuthError(err.code);
            setError(message);
            Alert.alert('Signup Failed', message);
        } finally {
            setLoading(false);
        }
    };

    const handleSignOut = async (): Promise<void> => {
        try {
            await signOutService();
        } catch (err: any) {
            Alert.alert('Error', 'Failed to sign out. Please try again.');
        }
    };

    const handlePasswordReset = async (): Promise<void> => {
        if (!email) {
            Alert.alert('Error', 'Please enter your email address first to reset your password.');
            return;
        }
        if (!isValidEmail(email)) {
            Alert.alert('Error', 'Please enter a valid email address.');
            return;
        }

        try {
            setLoading(true);
            setError(null);
            await sendPasswordResetService(email);
            Alert.alert('Reset Link Sent', 'A password reset link has been sent to your email.');
        } catch (err: any) {
            const message = getAuthError(err.code);
            setError(message);
            Alert.alert('Failed to Send Link', message);
        } finally {
            setLoading(false);
        }
    };

    return {
        name, setName,
        email, setEmail,
        password, setPassword,
        loading,
        handleLogin,
        handleSignup,
        handleSignOut,
        handlePasswordReset,
    };
};

export default useAuth;