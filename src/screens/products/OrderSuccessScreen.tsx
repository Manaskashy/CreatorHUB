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
import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../../theme';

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
                            <Icon name="checkmark-sharp" size={48} color={COLORS.white} />
                        </View>
                    </View>
                    <Text style={styles.successTitle}>Order Placed! 🎉</Text>
                    <Text style={styles.successSubtitle}>
                        Your order for "{product.title}" has been successfully processed.
                    </Text>
                </View>
                <View style={styles.receiptCard}>
                    <Text style={styles.receiptTitle}>Payment Receipt</Text>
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
                        <Text style={styles.label}>Payment Method</Text>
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
                    <Icon name="information-circle-outline" size={16} color={COLORS.textSecondary} />
                    <Text style={styles.supportText}>
                        A confirmation receipt has been sent to your registered email. Need help? Contact CreatorHub support.
                    </Text>
                </View>

                <AppButton
                    title="Continue Shopping"
                    onPress={handleContinue}
                    style={styles.continueButton}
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
        width: 100,
        height: 100,
        borderRadius: RADIUS.full,
        backgroundColor: `${COLORS.success}15`,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.md,
    },
    checkmarkInner: {
        width: 80,
        height: 80,
        borderRadius: RADIUS.full,
        backgroundColor: COLORS.success,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: COLORS.success,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    successTitle: {
        fontSize: FONT_SIZE.xxl - 4,
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: SPACING.xs,
    },
    successSubtitle: {
        fontSize: FONT_SIZE.sm + 1,
        color: COLORS.textSecondary,
        textAlign: 'center',
        paddingHorizontal: SPACING.md,
        lineHeight: 20,
    },
    receiptCard: {
        backgroundColor: COLORS.white,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: RADIUS.lg,
        padding: SPACING.lg,
        shadowColor: COLORS.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 3,
        marginBottom: SPACING.lg,
    },
    receiptTitle: {
        fontSize: FONT_SIZE.md,
        fontWeight: '700',
        color: COLORS.text,
        textAlign: 'center',
        textTransform: 'uppercase',
        letterSpacing: 1,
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
        marginVertical: SPACING.xs + 2,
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
        fontSize: FONT_SIZE.sm - 1,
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
        color: COLORS.primary,
    },
    supportContainer: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        paddingHorizontal: SPACING.sm,
        marginBottom: SPACING.xl,
    },
    supportText: {
        fontSize: FONT_SIZE.xs,
        color: COLORS.textSecondary,
        marginLeft: 6,
        flex: 1,
        lineHeight: 16,
    },
    continueButton: {
        width: '100%',
    },
});

export default OrderSuccessScreen;
