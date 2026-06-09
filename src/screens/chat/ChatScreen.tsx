import React, { useState } from 'react';
import {
    View,
    StyleSheet,
    FlatList,
    TextInput,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import useChat from '../../hooks/useChat';
import ChatBubble from '../../components/ChatBubble';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../../theme';

const ChatScreen = ({ route }: any) => {
    const { chatId } = route.params;
    const { messages, handleSend, currentUser } = useChat(chatId);
    const [inputText, setInputText] = useState('');

    const onSubmit = () => {
        if (!inputText.trim()) return;
        handleSend(inputText);
        setInputText('');
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <KeyboardAvoidingView
                style={styles.container}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
            >
                <FlatList
                    data={messages}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <ChatBubble
                            message={item}
                            isSender={item.senderId === currentUser?.uid}
                        />
                    )}
                    inverted
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                />

                {/* Bottom Input Area */}
                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.textInput}
                        placeholder="Type a message..."
                        placeholderTextColor={COLORS.placeholder}
                        value={inputText}
                        onChangeText={setInputText}
                        multiline
                        maxLength={1000}
                    />
                    <TouchableOpacity
                        style={[styles.sendButton, !inputText.trim() && styles.disabledSendButton, inputText.trim() && SHADOWS.glow]}
                        onPress={onSubmit}
                        disabled={!inputText.trim()}
                        activeOpacity={0.8}
                        accessibilityLabel="Send message"
                        accessibilityRole="button"
                    >
                        <Icon name="send-sharp" size={18} color={COLORS.white} />
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    container: {
        flex: 1,
    },
    listContent: {
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.sm,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.sm,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        backgroundColor: COLORS.surface,
    },
    textInput: {
        flex: 1,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: RADIUS.lg,
        paddingHorizontal: SPACING.md,
        paddingVertical: Platform.OS === 'ios' ? 12 : 8,
        marginRight: SPACING.sm,
        fontSize: 15,
        color: COLORS.text,
        maxHeight: 100,
        backgroundColor: COLORS.surfaceSecondary,
    },
    sendButton: {
        width: 44,
        height: 44,
        borderRadius: RADIUS.full,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    disabledSendButton: {
        opacity: 0.4,
        backgroundColor: COLORS.surfaceSecondary,
    },
});

export default ChatScreen;
