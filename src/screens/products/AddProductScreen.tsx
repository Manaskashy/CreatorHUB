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
import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../../theme';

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
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
                <Text style={styles.sectionTitle}>List a New Product 🛍️</Text>
                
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
                        <Icon name="camera-outline" size={28} color={COLORS.primary} />
                        <Text style={styles.attachText}>Select Product Photo</Text>
                    </TouchableOpacity>
                )}

                <AppButton
                    title="List Product in Shop"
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
    sectionTitle: {
        fontSize: FONT_SIZE.lg,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: SPACING.md,
    },
    imageLabel: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.textSecondary,
        marginBottom: SPACING.xs,
        fontWeight: '500',
    },
    attachButton: {
        height: 150,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1.5,
        borderColor: COLORS.primary,
        borderStyle: 'dashed',
        borderRadius: RADIUS.md,
        padding: SPACING.md,
        marginVertical: SPACING.sm,
        backgroundColor: COLORS.surface,
    },
    attachText: {
        fontSize: FONT_SIZE.sm,
        fontWeight: '600',
        color: COLORS.primary,
        marginTop: SPACING.xs,
    },
    imageContainer: {
        position: 'relative',
        marginVertical: SPACING.sm,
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
