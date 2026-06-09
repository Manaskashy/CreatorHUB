import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Image,
    KeyboardAvoidingView,
    Platform,
    Modal,
    ActivityIndicator,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import AppInput from '../../components/AppInput';
import AppButton from '../../components/AppButton';
import { COLORS, FONT_SIZE, RADIUS, SPACING, SHADOWS } from '../../theme';

const MockPaymentScreen = ({ route, navigation }: any) => {
    const { product } = route.params;
    const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi'>('card');
    
    const [cardNumber, setCardNumber] = useState('');
    const [expiry, setExpiry] = useState('');
    const [cvv, setCvv] = useState('');
    const [cardholderName, setCardholderName] = useState('');
    const [cardError, setCardError] = useState('');

    const [upiId, setUpiId] = useState('');
    const [upiError, setUpiError] = useState('');

    const [isProcessing, setIsProcessing] = useState(false);
    const [processingStep, setProcessingStep] = useState('');

    const handleAutofill = () => {
        if (paymentMethod === 'card') {
            setCardNumber('4111 2222 3333 4444');
            setExpiry('12/28');
            setCvv('123');
            setCardholderName('manas kashy');
            setCardError('');
        } else {
            setUpiId('manas@kashyy');
            setUpiError('');
        }
    };

    const handleCardNumberChange = (text: string) => {
        const cleaned = text.replace(/\D/g, '');
        const formatted = cleaned.match(/.{1,4}/g)?.join(' ') || cleaned;
        setCardNumber(formatted.substring(0, 19));
        if (cardError) setCardError('');
    };

    const handleExpiryChange = (text: string) => {
        const cleaned = text.replace(/\D/g, '');
        let formatted = cleaned;
        if (cleaned.length > 2) {
            formatted = `${cleaned.substring(0, 2)}/${cleaned.substring(2, 4)}`;
        }
        setExpiry(formatted.substring(0, 5));
        if (cardError) setCardError('');
    };

    const handleCvvChange = (text: string) => {
        const cleaned = text.replace(/\D/g, '');
        setCvv(cleaned.substring(0, 3));
        if (cardError) setCardError('');
    };

    const handlePay = () => {
        if (paymentMethod === 'card') {
            if (!cardNumber || cardNumber.length < 19) {
                setCardError('Please enter a valid 16-digit card number');
                return;
            }
            if (!expiry || expiry.length < 5) {
                setCardError('Please enter card expiry date (MM/YY)');
                return;
            }
            if (!cvv || cvv.length < 3) {
                setCardError('Please enter CVV');
                return;
            }
            if (!cardholderName.trim()) {
                setCardError('Please enter cardholder name');
                return;
            }
        } else {
            if (!upiId || !upiId.includes('@')) {
                setUpiError('Please enter a valid UPI ID (e.g. name@bank)');
                return;
            }
        }

        setIsProcessing(true);
        setProcessingStep('Connecting to secure gateway...');
        
        setTimeout(() => {
            setProcessingStep('Authenticating details...');
        }, 600);

        setTimeout(() => {
            setProcessingStep('Finalizing transaction with your bank...');
        }, 1200);

        setTimeout(() => {
            setIsProcessing(false);
            navigation.replace('OrderSuccess', {
                product,
                paymentMethod: paymentMethod === 'card' ? 'Card' : 'UPI',
                amountPaid: product.price,
            });
        }, 1800);
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
                {/* Product Summary Header */}
                <View style={styles.productCard}>
                    {product.imageURL ? (
                        <Image source={{ uri: product.imageURL }} style={styles.productImage} resizeMode="cover" />
                    ) : (
                        <View style={styles.productImagePlaceholder}>
                            <Icon name="bag-handle" size={24} color={COLORS.primaryLight} />
                        </View>
                    )}
                    <View style={styles.productDetails}>
                        <Text style={styles.productTitle} numberOfLines={1}>{product.title}</Text>
                        <Text style={styles.productSeller}>by {product.userName}</Text>
                        <Text style={styles.productPrice}>₹{Number(product.price).toLocaleString()}</Text>
                    </View>
                </View>

                {/* Tabs for Payment Method */}
                <View style={styles.tabContainer}>
                    <TouchableOpacity
                        style={[styles.tab, paymentMethod === 'card' && styles.activeTab]}
                        onPress={() => {
                            setPaymentMethod('card');
                            setUpiError('');
                        }}
                        activeOpacity={0.8}
                    >
                        <Icon name="card-outline" size={18} color={paymentMethod === 'card' ? COLORS.white : COLORS.textSecondary} />
                        <Text style={[styles.tabText, paymentMethod === 'card' && styles.activeTabText]}>Credit Card</Text>
                    </TouchableOpacity>
                    
                    <TouchableOpacity
                        style={[styles.tab, paymentMethod === 'upi' && styles.activeTab]}
                        onPress={() => {
                            setPaymentMethod('upi');
                            setCardError('');
                        }}
                        activeOpacity={0.8}
                    >
                        <Icon name="qr-code-outline" size={18} color={paymentMethod === 'upi' ? COLORS.white : COLORS.textSecondary} />
                        <Text style={[styles.tabText, paymentMethod === 'upi' && styles.activeTabText]}>UPI Pay</Text>
                    </TouchableOpacity>
                </View>

                {/* Form fields */}
                <View style={styles.formContainer}>
                    <View style={styles.formHeaderRow}>
                        <Text style={styles.formTitle}>
                            {paymentMethod === 'card' ? 'Card Details' : 'UPI Instant Pay'}
                        </Text>
                        <TouchableOpacity style={styles.autofillBtn} onPress={handleAutofill} activeOpacity={0.7}>
                            <Icon name="flash" size={12} color={COLORS.primaryLight} />
                            <Text style={styles.autofillText}>Demo Fill</Text>
                        </TouchableOpacity>
                    </View>

                    {paymentMethod === 'card' ? (
                        <View>
                            <AppInput
                                label="Card Number"
                                placeholder="4111 2222 3333 4444"
                                keyboardType="numeric"
                                maxLength={19}
                                value={cardNumber}
                                onChangeText={handleCardNumberChange}
                            />
                            
                            <View style={styles.row}>
                                <View style={styles.halfWidth}>
                                    <AppInput
                                        label="Expiry (MM/YY)"
                                        placeholder="12/28"
                                        keyboardType="numeric"
                                        maxLength={5}
                                        value={expiry}
                                        onChangeText={handleExpiryChange}
                                    />
                                </View>
                                <View style={styles.halfWidth}>
                                    <AppInput
                                        label="CVV"
                                        placeholder="123"
                                        keyboardType="numeric"
                                        maxLength={3}
                                        secureTextEntry
                                        value={cvv}
                                        onChangeText={handleCvvChange}
                                    />
                                </View>
                            </View>

                            <AppInput
                                label="Cardholder Name"
                                placeholder="John Doe"
                                value={cardholderName}
                                onChangeText={(text) => {
                                    setCardholderName(text);
                                    if (cardError) setCardError('');
                                }}
                            />

                            {cardError ? <Text style={styles.errorText}>⚠️ {cardError}</Text> : null}
                        </View>
                    ) : (
                        <View>
                            <AppInput
                                label="UPI ID"
                                placeholder="username@okaxis"
                                autoCapitalize="none"
                                value={upiId}
                                onChangeText={(text) => {
                                    setUpiId(text);
                                    if (upiError) setUpiError('');
                                }}
                            />
                            
                            <Text style={styles.upiSubtext}>
                                Supported formats: mobile@upi, user@okhdfcbank, name@paytm
                            </Text>

                            {upiError ? <Text style={styles.errorText}>⚠️ {upiError}</Text> : null}
                        </View>
                    )}
                </View>

                {/* Secure Badge */}
                <View style={styles.secureBadge}>
                    <Icon name="shield-checkmark" size={16} color={COLORS.success} />
                    <Text style={styles.secureText}>256-bit SSL Secure Encrypted Transaction</Text>
                </View>

                {/* Checkout Payment Button */}
                <AppButton
                    title={`Pay Securely ₹${Number(product.price).toLocaleString()}`}
                    onPress={handlePay}
                    style={styles.payButton}
                    glow
                />
            </ScrollView>

            {/* Custom Processing Modal */}
            <Modal transparent visible={isProcessing} animationType="fade">
                <View style={styles.modalOverlay}>
                    <View style={styles.modalCard}>
                        <ActivityIndicator size="large" color={COLORS.primaryLight} />
                        <Text style={styles.modalTitle}>Processing Payment</Text>
                        <Text style={styles.modalSubtext}>{processingStep}</Text>
                        <View style={styles.modalSecurityNotice}>
                            <Icon name="lock-closed" size={12} color={COLORS.textSecondary} />
                            <Text style={styles.modalSecurityText}>Do not refresh or exit the screen</Text>
                        </View>
                    </View>
                </View>
            </Modal>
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
    productCard: {
        flexDirection: 'row',
        backgroundColor: COLORS.surface,
        borderRadius: RADIUS.md + 2,
        padding: SPACING.md,
        borderWidth: 1,
        borderColor: COLORS.border,
        marginBottom: SPACING.md,
        ...SHADOWS.soft,
    },
    productImage: {
        width: 64,
        height: 64,
        borderRadius: RADIUS.sm,
    },
    productImagePlaceholder: {
        width: 64,
        height: 64,
        borderRadius: RADIUS.sm,
        backgroundColor: COLORS.surfaceSecondary,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    productDetails: {
        flex: 1,
        marginLeft: SPACING.md,
        justifyContent: 'center',
    },
    productTitle: {
        fontSize: FONT_SIZE.md - 1,
        fontWeight: '700',
        color: COLORS.text,
    },
    productSeller: {
        fontSize: FONT_SIZE.xs,
        color: COLORS.textSecondary,
        marginTop: 2,
    },
    productPrice: {
        fontSize: FONT_SIZE.md,
        fontWeight: '700',
        color: COLORS.primaryLight,
        marginTop: 4,
    },
    tabContainer: {
        flexDirection: 'row',
        backgroundColor: COLORS.surface,
        borderRadius: RADIUS.md,
        padding: 4,
        marginBottom: SPACING.md,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    tab: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 12,
        borderRadius: RADIUS.sm + 2,
    },
    activeTab: {
        backgroundColor: COLORS.primary,
    },
    tabText: {
        fontSize: FONT_SIZE.sm - 1,
        fontWeight: '600',
        color: COLORS.textSecondary,
        marginLeft: 6,
    },
    activeTabText: {
        color: COLORS.white,
    },
    formContainer: {
        backgroundColor: COLORS.surface,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: RADIUS.lg,
        padding: SPACING.md + 2,
        marginBottom: SPACING.md,
        ...SHADOWS.soft,
    },
    formHeaderRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.md,
    },
    formTitle: {
        fontSize: FONT_SIZE.md - 1,
        fontWeight: '700',
        color: COLORS.text,
    },
    autofillBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: `${COLORS.primary}20`,
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: RADIUS.sm,
    },
    autofillText: {
        fontSize: FONT_SIZE.xs,
        fontWeight: '600',
        color: COLORS.primaryLight,
        marginLeft: 4,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    halfWidth: {
        width: '48%',
    },
    secureBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: SPACING.sm,
    },
    secureText: {
        fontSize: FONT_SIZE.xs,
        color: COLORS.textSecondary,
        marginLeft: 6,
        fontWeight: '600',
    },
    errorText: {
        fontSize: FONT_SIZE.xs,
        color: COLORS.error,
        marginTop: SPACING.xs,
        fontWeight: '600',
    },
    payButton: {
        marginTop: SPACING.md,
        marginBottom: SPACING.xl,
    },
    upiSubtext: {
        fontSize: FONT_SIZE.xs - 1,
        color: COLORS.textSecondary,
        marginTop: -SPACING.sm + 2,
        marginBottom: SPACING.sm,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: COLORS.overlay,
        justifyContent: 'center',
        alignItems: 'center',
        padding: SPACING.lg,
    },
    modalCard: {
        backgroundColor: COLORS.surface,
        borderRadius: RADIUS.lg,
        borderWidth: 1,
        borderColor: COLORS.border,
        padding: SPACING.xl,
        alignItems: 'center',
        width: '100%',
        maxWidth: 300,
        ...SHADOWS.medium,
    },
    modalTitle: {
        fontSize: FONT_SIZE.md + 1,
        fontWeight: '700',
        color: COLORS.text,
        marginTop: SPACING.md,
        marginBottom: SPACING.xs,
    },
    modalSubtext: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.textSecondary,
        textAlign: 'center',
        marginBottom: SPACING.md,
    },
    modalSecurityNotice: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.surfaceSecondary,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: RADIUS.sm,
    },
    modalSecurityText: {
        fontSize: FONT_SIZE.xs,
        color: COLORS.textSecondary,
        marginLeft: 6,
        fontWeight: '500',
    },
});

export default MockPaymentScreen;
