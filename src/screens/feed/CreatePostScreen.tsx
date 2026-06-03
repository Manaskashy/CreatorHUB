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
import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../../theme';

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
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
                <Text style={styles.label}>What's on your mind?</Text>
                
                <AppInput
                    placeholder="Share your thoughts, update your fans, or start a discussion..."
                    value={text}
                    onChangeText={setText}
                    multiline
                    numberOfLines={5}
                    style={styles.input}
                />

                {imageUri ? (
                    <View style={styles.imageContainer}>
                        <Image source={{ uri: imageUri }} style={styles.previewImage} />
                        <TouchableOpacity style={styles.removeButton} onPress={removeImage} activeOpacity={0.8}>
                            <Icon name="close" size={20} color={COLORS.white} />
                        </TouchableOpacity>
                    </View>
                ) : (
                    <TouchableOpacity style={styles.attachButton} onPress={pickImage} activeOpacity={0.7}>
                        <Icon name="image-outline" size={24} color={COLORS.primary} />
                        <Text style={styles.attachText}>Add a gorgeous photo</Text>
                    </TouchableOpacity>
                )}

                <AppButton
                    title="Publish Post"
                    loading={loading}
                    onPress={() => handleSubmit(() => navigation.goBack())}
                    style={styles.submitButton}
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
    scrollContent: {
        padding: SPACING.md,
        flexGrow: 1,
    },
    label: {
        fontSize: FONT_SIZE.md,
        fontWeight: '600',
        color: COLORS.text,
        marginBottom: SPACING.sm,
    },
    input: {
        minHeight: 120,
        textAlignVertical: 'top',
    },
    attachButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1.5,
        borderColor: COLORS.primary,
        borderStyle: 'dashed',
        borderRadius: RADIUS.md,
        padding: SPACING.md,
        marginVertical: SPACING.md,
    },
    attachText: {
        fontSize: FONT_SIZE.sm,
        fontWeight: '600',
        color: COLORS.primary,
        marginLeft: SPACING.sm,
    },
    imageContainer: {
        position: 'relative',
        marginVertical: SPACING.md,
        borderRadius: RADIUS.md,
        overflow: 'hidden',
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
        marginTop: SPACING.md,
    },
});

export default CreatePostScreen;
