import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Image,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import useCreatePost from '../../hooks/useCreatePost';
import AppInput from '../../components/AppInput';
import AppButton from '../../components/AppButton';
import { COLORS, FONT_SIZE, RADIUS, SPACING, SHADOWS } from '../../theme';

const CreatePostScreen = ({ navigation }: any) => {
    const {
        text,
        setText,
        imageUri,
        pickImage,
        removeImage,
        loading,
        handleSubmit,
    } = useCreatePost();

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
                <View style={styles.card}>
                    <Text style={styles.label}>Compose Post ✍️</Text>
                    
                    <AppInput
                        placeholder="What's on your mind? Share updates, insights, or questions..."
                        value={text}
                        onChangeText={setText}
                        multiline
                        numberOfLines={6}
                        style={styles.input}
                    />

                    <Text style={styles.mediaLabel}>Media Attachment</Text>
                    {imageUri ? (
                        <View style={styles.imageContainer}>
                            <Image source={{ uri: imageUri }} style={styles.previewImage} resizeMode="cover" />
                            <TouchableOpacity style={styles.removeButton} onPress={removeImage} activeOpacity={0.8}>
                                <Icon name="close" size={20} color={COLORS.white} />
                            </TouchableOpacity>
                        </View>
                    ) : (
                        <TouchableOpacity style={styles.attachButton} onPress={pickImage} activeOpacity={0.7}>
                            <Icon name="image-outline" size={32} color={COLORS.primaryLight} />
                            <Text style={styles.attachText}>Add a gorgeous photo</Text>
                            <Text style={styles.attachSubtext}>Supports PNG, JPG, or JPEG</Text>
                        </TouchableOpacity>
                    )}

                    <AppButton
                        title="Publish to Feed"
                        loading={loading}
                        onPress={() => handleSubmit(() => navigation.goBack())}
                        style={styles.submitButton}
                        glow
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
    scrollContent: {
        padding: SPACING.md,
        flexGrow: 1,
    },
    card: {
        backgroundColor: COLORS.surface,
        borderRadius: RADIUS.lg,
        padding: SPACING.md,
        borderWidth: 1,
        borderColor: COLORS.border,
        ...SHADOWS.soft,
    },
    label: {
        fontSize: FONT_SIZE.lg - 2,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: SPACING.md,
    },
    mediaLabel: {
        fontSize: FONT_SIZE.sm,
        fontWeight: '600',
        color: COLORS.textSecondary,
        marginBottom: SPACING.xs,
        marginTop: SPACING.sm,
    },
    input: {
        minHeight: 120,
        textAlignVertical: 'top',
        fontSize: FONT_SIZE.md - 1,
    },
    attachButton: {
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1.5,
        borderColor: COLORS.border,
        borderStyle: 'dashed',
        borderRadius: RADIUS.md,
        paddingVertical: SPACING.xl,
        paddingHorizontal: SPACING.md,
        marginVertical: SPACING.xs,
        backgroundColor: COLORS.surfaceSecondary,
    },
    attachText: {
        fontSize: FONT_SIZE.sm + 1,
        fontWeight: '600',
        color: COLORS.primaryLight,
        marginTop: SPACING.xs,
    },
    attachSubtext: {
        fontSize: FONT_SIZE.xs,
        color: COLORS.textSecondary,
        marginTop: 4,
    },
    imageContainer: {
        position: 'relative',
        marginVertical: SPACING.xs,
        borderRadius: RADIUS.md,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    previewImage: {
        width: '100%',
        height: 220,
    },
    removeButton: {
        position: 'absolute',
        top: 12,
        right: 12,
        backgroundColor: COLORS.overlay,
        width: 32,
        height: 32,
        borderRadius: RADIUS.full,
        justifyContent: 'center',
        alignItems: 'center',
    },
    submitButton: {
        marginTop: SPACING.lg,
    },
});

export default CreatePostScreen;
