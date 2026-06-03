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
        marginVertical: SPACING.xs,
        maxWidth: '75%',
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
        borderRadius: RADIUS.md,
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.sm,
        shadowColor: COLORS.black,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 1,
        elevation: 1,
    },
    senderBubble: {
        backgroundColor: COLORS.primary,
        borderBottomRightRadius: 2,
    },
    receiverBubble: {
        backgroundColor: '#F0F0F0',
        borderBottomLeftRadius: 2,
    },
    text: {
        fontSize: FONT_SIZE.md,
        lineHeight: 20,
    },
    senderText: {
        color: COLORS.white,
    },
    receiverText: {
        color: COLORS.text,
    },
    metaContainer: {
        marginTop: 2,
        paddingHorizontal: 4,
    },
    timestampText: {
        fontSize: 10,
        color: COLORS.textSecondary,
    },
    statusText: {
        fontSize: 10,
        color: COLORS.primary,
        fontStyle: 'italic',
    },
});

export default ChatBubble;
