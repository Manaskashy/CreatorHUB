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
import { COLORS, RADIUS, SPACING } from '../../theme';

const ChatScreen = ({ route }: any) => {
    const { chatId, userName } = route.params;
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
                />

                {/* Bottom Input Area */}
                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.textInput}
                        placeholder="Type a message..."
                        placeholderTextColor="#999"
                        value={inputText}
                        onChangeText={setInputText}
                        multiline
                    />
                    <TouchableOpacity
                        style={[styles.sendButton, !inputText.trim() && styles.disabledSendButton]}
                        onPress={onSubmit}
                        disabled={!inputText.trim()}
                        activeOpacity={0.8}
                    >
                        <Icon name="send" size={20} color={COLORS.white} />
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
        padding: SPACING.sm,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        backgroundColor: COLORS.white,
    },
    textInput: {
        flex: 1,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: RADIUS.full,
        paddingHorizontal: SPACING.md,
        paddingVertical: Platform.OS === 'ios' ? 10 : 6,
        marginRight: SPACING.sm,
        fontSize: 15,
        color: COLORS.text,
        maxHeight: 100,
        backgroundColor: COLORS.surface,
    },
    sendButton: {
        width: 42,
        height: 42,
        borderRadius: RADIUS.full,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    disabledSendButton: {
        opacity: 0.5,
    },
});

export default ChatScreen;
