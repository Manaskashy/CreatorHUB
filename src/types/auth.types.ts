export interface User {
    uid: string;
    name: string;
    email: string;
    photoURL: string | null;
    createdAt: any;
}

export interface AuthState {
    user: User | null;
    loading: boolean;
    error: string | null;
    setUser: (user: User | null) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
}

export interface LoginForm {
    email: string;
    password: string;
}

export interface SignupForm {
    name: string;
    email: string;
    password: string;
}