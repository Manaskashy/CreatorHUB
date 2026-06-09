import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    SafeAreaView,
    Platform
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import AppButton from '../../components/AppButton';
import { COLORS, FONT_SIZE, RADIUS, SPACING, SHADOWS } from '../../theme';

const OrderSuccessScreen = ({ route, navigation }: any) => {
    const { product, paymentMethod, amountPaid } = route.params;
    const [txnId, setTxnId] = useState('');
    const [dateTimeStr, setDateTimeStr] = useState('');

    useEffect(() => {
        const randomNum = Math.floor(100000000 + Math.random() * 900000000);
        setTxnId(`TXN-CH${randomNum}`);
        const now = new Date();
        const options: Intl.DateTimeFormatOptions = {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        };
        setDateTimeStr(now.toLocaleString('en-IN', options));
    }, []);

    const handleContinue = () => {
        navigation.popToTop();
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.successHeader}>
                    <View style={styles.checkmarkBubble}>
                        <View style={styles.checkmarkInner}>
                            <Icon name="checkmark-sharp" size={44} color={COLORS.white} />
                        </View>
                    </View>
                    <Text style={styles.successTitle}>Order Confirmed! 🎉</Text>
                    <Text style={styles.successSubtitle}>
                        Your order for "{product.title}" has been successfully completed.
                    </Text>
                </View>
                
                <View style={styles.receiptCard}>
                    <Text style={styles.receiptTitle}>Payment Invoice</Text>
                    <View style={styles.divider} />
                    
                    <View style={styles.receiptRow}>
                        <Text style={styles.label}>Product</Text>
                        <Text style={[styles.value, styles.productName]} numberOfLines={1}>
                            {product.title}
                        </Text>
                    </View>

                    <View style={styles.receiptRow}>
                        <Text style={styles.label}>Seller</Text>
                        <Text style={styles.value}>{product.userName}</Text>
                    </View>

                    <View style={styles.receiptRow}>
                        <Text style={styles.label}>Transaction ID</Text>
                        <Text style={[styles.value, styles.txnText]}>{txnId}</Text>
                    </View>

                    <View style={styles.receiptRow}>
                        <Text style={styles.label}>Method</Text>
                        <Text style={styles.value}>{paymentMethod}</Text>
                    </View>

                    <View style={styles.receiptRow}>
                        <Text style={styles.label}>Date & Time</Text>
                        <Text style={styles.value}>{dateTimeStr}</Text>
                    </View>
                    
                    <View style={styles.divider} />
                    
                    <View style={[styles.receiptRow, styles.totalRow]}>
                        <Text style={styles.totalLabel}>Amount Paid</Text>
                        <Text style={styles.totalPrice}>₹{Number(amountPaid).toLocaleString()}</Text>
                    </View>
                </View>

                <View style={styles.supportContainer}>
                    <Icon name="information-circle" size={18} color={COLORS.textSecondary} style={{ marginTop: 2 }} />
                    <Text style={styles.supportText}>
                        An invoice has been sent to your registered email. For assistance or download links, please contact support.
                    </Text>
                </View>

                <AppButton
                    title="Continue Browsing"
                    onPress={handleContinue}
                    style={styles.continueButton}
                    glow
                />
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    scrollContent: {
        padding: SPACING.lg,
        flexGrow: 1,
        justifyContent: 'center',
    },
    successHeader: {
        alignItems: 'center',
        marginBottom: SPACING.xl,
    },
    checkmarkBubble: {
        width: 96,
        height: 96,
        borderRadius: RADIUS.full,
        backgroundColor: `${COLORS.success}20`,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.md,
    },
    checkmarkInner: {
        width: 76,
        height: 76,
        borderRadius: RADIUS.full,
        backgroundColor: COLORS.success,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: COLORS.success,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.35,
        shadowRadius: 10,
        elevation: 6,
    },
    successTitle: {
        fontSize: FONT_SIZE.xl,
        fontWeight: '800',
        color: COLORS.text,
        marginBottom: SPACING.xs,
        letterSpacing: 0.3,
    },
    successSubtitle: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.textSecondary,
        textAlign: 'center',
        paddingHorizontal: SPACING.md,
        lineHeight: 20,
    },
    receiptCard: {
        backgroundColor: COLORS.surface,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: RADIUS.lg,
        padding: SPACING.lg,
        ...SHADOWS.soft,
        marginBottom: SPACING.lg,
    },
    receiptTitle: {
        fontSize: FONT_SIZE.sm,
        fontWeight: '700',
        color: COLORS.textSecondary,
        textAlign: 'center',
        textTransform: 'uppercase',
        letterSpacing: 1.5,
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.border,
        marginVertical: SPACING.md,
        borderStyle: 'dashed',
    },
    receiptRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: SPACING.xs + 1,
    },
    label: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.textSecondary,
        fontWeight: '500',
    },
    value: {
        fontSize: FONT_SIZE.sm,
        color: COLORS.text,
        fontWeight: '600',
        textAlign: 'right',
    },
    productName: {
        maxWidth: '60%',
    },
    txnText: {
        fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
        fontSize: FONT_SIZE.xs + 1,
    },
    totalRow: {
        marginTop: SPACING.xs,
    },
    totalLabel: {
        fontSize: FONT_SIZE.md,
        fontWeight: '700',
        color: COLORS.text,
    },
    totalPrice: {
        fontSize: FONT_SIZE.xl - 2,
        fontWeight: '700',
        color: COLORS.primaryLight,
    },
    supportContainer: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        paddingHorizontal: SPACING.sm,
        marginBottom: SPACING.xl,
    },
    supportText: {
        fontSize: FONT_SIZE.xs + 1,
        color: COLORS.textSecondary,
        marginLeft: 8,
        flex: 1,
        lineHeight: 18,
    },
    continueButton: {
        width: '100%',
    },
});

export default OrderSuccessScreen;
