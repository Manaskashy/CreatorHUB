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
import useAddProduct from '../../hooks/useAddProduct';
import AppInput from '../../components/AppInput';
import AppButton from '../../components/AppButton';
import { COLORS, FONT_SIZE, RADIUS, SPACING, SHADOWS } from '../../theme';

const AddProductScreen = ({ navigation }: any) => {
    const {
        title,
        setTitle,
        price,
        setPrice,
        imageUri,
        pickImage,
        removeImage,
        loading,
        handleSubmit,
    } = useAddProduct();

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>Product Details 🛍️</Text>
                    
                    <AppInput
                        label="Product Title"
                        placeholder="e.g. Premium Lightroom Presets Bundle"
                        value={title}
                        onChangeText={setTitle}
                    />

                    <AppInput
                        label="Price (INR / ₹)"
                        placeholder="e.g. 499"
                        value={price}
                        onChangeText={setPrice}
                        keyboardType="numeric"
                    />

                    <Text style={styles.imageLabel}>Product Image (Optional)</Text>
                    {imageUri ? (
                        <View style={styles.imageContainer}>
                            <Image source={{ uri: imageUri }} style={styles.previewImage} resizeMode="cover" />
                            <TouchableOpacity style={styles.removeButton} onPress={removeImage} activeOpacity={0.8}>
                                <Icon name="close" size={20} color={COLORS.white} />
                            </TouchableOpacity>
                        </View>
                    ) : (
                        <TouchableOpacity style={styles.attachButton} onPress={pickImage} activeOpacity={0.7}>
                            <Icon name="camera-outline" size={32} color={COLORS.primaryLight} />
                            <Text style={styles.attachText}>Select Product Photo</Text>
                            <Text style={styles.attachSubtext}>Supports PNG, JPG, or JPEG formats</Text>
                        </TouchableOpacity>
                    )}

                    <AppButton
                        title="List Product in Shop"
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
    sectionTitle: {
        fontSize: FONT_SIZE.lg - 2,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: SPACING.md,
    },
    imageLabel: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.textSecondary,
        marginBottom: SPACING.xs,
        fontWeight: '600',
        letterSpacing: 0.2,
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
        height: 180,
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

export default AddProductScreen;
