import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Message } from '../types/chat.types';
import { COLORS, FONT_SIZE, RADIUS, SPACING } from '../theme';
import { formatTime } from '../utils/formatTime';

interface ChatBubbleProps {
    message: Message;
    isSender: boolean;
}

const ChatBubble: React.FC<ChatBubbleProps> = ({ message, isSender }) => {
    return (
        <View style={[styles.container, isSender ? styles.senderContainer : styles.receiverContainer]}>
            <View style={[styles.bubble, isSender ? styles.senderBubble : styles.receiverBubble]}>
                <Text style={[styles.text, isSender ? styles.senderText : styles.receiverText]}>
                    {message.text}
                </Text>
            </View>
            <View style={styles.metaContainer}>
                {message.status === 'sending' ? (
                    <Text style={styles.statusText}>Sending...</Text>
                ) : (
                    <Text style={styles.timestampText}>{formatTime(message.createdAt)}</Text>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginVertical: 6,
        maxWidth: '78%',
    },
    senderContainer: {
        alignSelf: 'flex-end',
        alignItems: 'flex-end',
    },
    receiverContainer: {
        alignSelf: 'flex-start',
        alignItems: 'flex-start',
    },
    bubble: {
        borderRadius: RADIUS.md + 2,
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.sm,
    },
    senderBubble: {
        backgroundColor: COLORS.primary,
        borderBottomRightRadius: 2,
    },
    receiverBubble: {
        backgroundColor: COLORS.surfaceSecondary,
        borderBottomLeftRadius: 2,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    text: {
        fontSize: FONT_SIZE.md - 1,
        lineHeight: 20,
    },
    senderText: {
        color: COLORS.white,
    },
    receiverText: {
        color: COLORS.text,
    },
    metaContainer: {
        marginTop: 4,
        paddingHorizontal: 4,
    },
    timestampText: {
        fontSize: 10,
        color: COLORS.textSecondary,
        fontWeight: '500',
    },
    statusText: {
        fontSize: 10,
        color: COLORS.primaryLight,
        fontStyle: 'italic',
        fontWeight: '500',
    },
});

export default ChatBubble;
