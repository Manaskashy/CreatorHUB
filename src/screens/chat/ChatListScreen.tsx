import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import useChatList from '../../hooks/useChatList';
import useAuthStore from '../../store/authStore';
import UserListItem from '../../components/UserListItem';
import AppLoader from '../../components/AppLoader';
import EmptyState from '../../components/EmptyState';
import { getChatId } from '../../services/chatService';
import { COLORS, SPACING } from '../../theme';

const ChatListScreen = ({ navigation }: any) => {
    const { user: currentUser } = useAuthStore();
    const { users, loading } = useChatList();

    if (loading && users.length === 0) {
        return <AppLoader />;
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={users}
                keyExtractor={(item) => item.uid}
                renderItem={({ item }) => (
                    <UserListItem
                        user={item}
                        onPress={() => {
                            if (!currentUser) return;
                            const chatId = getChatId(currentUser.uid, item.uid);
                            navigation.navigate('Chat', {
                                chatId,
                                userId: item.uid,
                                userName: item.name,
                            });
                        }}
                    />
                )}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <EmptyState
                            icon="💬"
                            title="No other users yet"
                            subtitle="When other creators join CreatorHub, they will appear here so you can start a chat!"
                        />
                    </View>
                }
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    listContent: {
        flexGrow: 1,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        paddingVertical: 100,
    },
});

export default ChatListScreen;
