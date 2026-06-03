export const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

export const isValidPassword = (password: string): boolean => {
    return password.length >= 6;
};

export const isValidName = (name: string): boolean => {
    return name.trim().length >= 2;
};

// Maps Firebase auth codes to user-friendly messages
export const getAuthError = (code: string): string => {
    switch (code) {
        case 'auth/email-already-in-use':
            return 'This email is already registered. Please login.';
        case 'auth/invalid-email':
            return 'Please enter a valid email address.';
        case 'auth/wrong-password':
        case 'auth/invalid-credential':
            return 'Incorrect password or email. Please try again.';
        case 'auth/user-not-found':
            return 'No account found with this email.';
        case 'auth/too-many-requests':
            return 'Too many attempts. Please try again later.';
        case 'auth/network-request-failed':
            return 'No internet connection. Please check your network.';
        default:
            return 'Something went wrong. Please try again.';
    }
};