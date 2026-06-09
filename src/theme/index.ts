export const COLORS = {
    primary: '#7C3AED',          // Vibrant Violet
    primaryDark: '#6D28D9',      // Deep Indigo/Purple
    primaryLight: '#C084FC',     // Soft Lavender
    accent: '#F43F5E',           // Neon Rose (accent color)
    accentLight: '#FDA4AF',      // Soft Rose
    background: '#0B0A0F',       // Ultra-dark deep space background
    surface: '#15131E',          // Premium dark surface for cards and elements
    surfaceSecondary: '#1F1C2C',  // Medium dark surface for inputs/nested containers
    border: '#2A263D',           // Muted violet border
    borderActive: '#7C3AED',     // Highlight/Focus border
    text: '#F8FAFC',             // Off-white text (slate-50)
    textSecondary: '#94A3B8',    // Muted slate text (slate-400)
    placeholder: '#475569',      // Darker slate for placeholder (slate-600)
    error: '#F43F5E',            // Neon Rose for errors/likes
    success: '#10B981',          // Emerald green for success states
    white: '#FFFFFF',
    black: '#000000',
    overlay: 'rgba(11, 10, 15, 0.85)', // Glassmorphic overlay base
};

export const FONTS = {
    regular: 'System',
    medium: 'System',
    semiBold: 'System',
    bold: 'System',
} as const;

export const SPACING = {
    xs: 6,
    sm: 10,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
} as const;

export const RADIUS = {
    sm: 8,
    md: 14,
    lg: 20,
    xl: 28,
    full: 9999,
} as const;

export const FONT_SIZE = {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 24,
    xxl: 32,
} as const;

export const SHADOWS = {
    soft: {
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 10,
        elevation: 4,
    },
    medium: {
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.25,
        shadowRadius: 16,
        elevation: 8,
    },
    glow: {
        shadowColor: '#7C3AED',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.35,
        shadowRadius: 14,
        elevation: 8,
    },
};