import React, { useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, TextInput, KeyboardAvoidingView,
  Platform, ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, CHATS } from './constants';

// ─── CHAT LIST ────────────────────────────────────────────────────────────────
export function ChatListScreen({ onChatPress }) {
  return (
    <View style={styles.flex}>
      <LinearGradient colors={[COLORS.purple, COLORS.purpleDark]} style={styles.header}>
        <Text style={styles.headerTitle}>Messages</Text>
        <Text style={styles.headerSub}>
          {CHATS.filter(c => c.unread > 0).length} unread conversations
        </Text>
      </LinearGradient>

      <FlatList
        data={CHATS}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.chatItem}
            onPress={() => onChatPress(item)}
            activeOpacity={0.7}
          >
            <View style={styles.chatLogoWrapper}>
              <View style={styles.chatLogo}>
                <Text style={styles.chatLogoText}>{item.logo}</Text>
              </View>
              {item.unread > 0 && (
                <View style={styles.unreadBadge}>
                  <Text style={styles.unreadText}>{item.unread}</Text>
                </View>
              )}
            </View>
            <View style={styles.chatInfo}>
              <View style={styles.chatInfoTop}>
                <Text style={styles.chatCompany}>{item.company}</Text>
                <Text style={styles.chatTime}>
                  {item.messages[item.messages.length - 1]?.time || ''}
                </Text>
              </View>
              <Text
                style={[styles.chatLastMsg, item.unread > 0 && styles.chatLastMsgUnread]}
                numberOfLines={1}
              >
                {item.messages[item.messages.length - 1]?.text || ''}
              </Text>
            </View>
          </TouchableOpacity>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
}

// ─── CHAT DETAIL ──────────────────────────────────────────────────────────────
export function ChatDetailScreen({ chat, onBack }) {
  const [messages, setMessages] = useState(chat.messages);
  const [inputText, setInputText] = useState('');

  const sendMessage = () => {
    if (!inputText.trim()) return;
    setMessages(prev => [
      ...prev,
      { id: Date.now(), from: 'me', text: inputText.trim(), time: 'now' },
    ]);
    setInputText('');
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Header */}
      <LinearGradient colors={[COLORS.purple, COLORS.purpleDark]} style={styles.chatHeader}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn} activeOpacity={0.8}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <View style={styles.chatHeaderLogo}>
          <Text style={styles.chatLogoText}>{chat.logo}</Text>
        </View>
        <View>
          <Text style={styles.chatHeaderName}>{chat.company}</Text>
          <Text style={styles.chatOnline}>● Online</Text>
        </View>
      </LinearGradient>

      {/* Messages */}
      <ScrollView
        style={styles.messagesScroll}
        contentContainerStyle={styles.messagesContent}
        showsVerticalScrollIndicator={false}
      >
        {messages.map(msg => (
          <View
            key={msg.id}
            style={[styles.msgRow, msg.from === 'me' && styles.msgRowMe]}
          >
            <View style={[styles.bubble, msg.from === 'me' ? styles.bubbleMe : styles.bubbleThem]}>
              <Text style={[styles.bubbleText, msg.from === 'me' && styles.bubbleTextMe]}>
                {msg.text}
              </Text>
              <Text style={[styles.bubbleTime, msg.from === 'me' && styles.bubbleTimeMe]}>
                {msg.time}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Input */}
      <View style={styles.inputRow}>
        <TextInput
          style={styles.msgInput}
          placeholder="Type a message..."
          placeholderTextColor={COLORS.gray}
          value={inputText}
          onChangeText={setInputText}
          onSubmitEditing={sendMessage}
          returnKeyType="send"
        />
        <TouchableOpacity onPress={sendMessage} style={styles.sendBtn} activeOpacity={0.85}>
          <Text style={styles.sendIcon}>↑</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

export default ChatListScreen;

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: COLORS.white },
  header: { paddingTop: 52, paddingHorizontal: 20, paddingBottom: 24 },
  headerTitle: { color: COLORS.white, fontSize: 20, fontWeight: '800' },
  headerSub: { color: 'rgba(255,255,255,0.7)', fontSize: 13, marginTop: 4 },
  listContent: { paddingBottom: 80 },
  chatItem: { flexDirection: 'row', gap: 14, paddingHorizontal: 20, paddingVertical: 14, alignItems: 'center' },
  chatLogoWrapper: { position: 'relative' },
  chatLogo: { width: 48, height: 48, borderRadius: 14, backgroundColor: COLORS.purplePale, justifyContent: 'center', alignItems: 'center' },
  chatLogoText: { fontSize: 22 },
  unreadBadge: { position: 'absolute', top: -2, right: -2, width: 18, height: 18, borderRadius: 9, backgroundColor: COLORS.purple, justifyContent: 'center', alignItems: 'center' },
  unreadText: { fontSize: 10, fontWeight: '700', color: COLORS.white },
  chatInfo: { flex: 1 },
  chatInfoTop: { flexDirection: 'row', justifyContent: 'space-between' },
  chatCompany: { fontWeight: '700', fontSize: 15, color: COLORS.black },
  chatTime: { fontSize: 12, color: COLORS.gray },
  chatLastMsg: { fontSize: 13, color: COLORS.gray, marginTop: 2 },
  chatLastMsgUnread: { color: COLORS.black, fontWeight: '600' },
  separator: { height: 1, backgroundColor: COLORS.grayLight, marginLeft: 82 },
  // Chat Detail
  chatHeader: { paddingTop: 52, paddingHorizontal: 20, paddingBottom: 16, flexDirection: 'row', gap: 12, alignItems: 'center' },
  backBtn: { backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 10, width: 36, height: 36, justifyContent: 'center', alignItems: 'center' },
  backText: { color: COLORS.white, fontSize: 18, fontWeight: '700' },
  chatHeaderLogo: { width: 38, height: 38, borderRadius: 10, backgroundColor: COLORS.white, justifyContent: 'center', alignItems: 'center' },
  chatHeaderName: { color: COLORS.white, fontSize: 16, fontWeight: '700' },
  chatOnline: { color: '#22C55E', fontSize: 12, marginTop: 1 },
  messagesScroll: { flex: 1, backgroundColor: COLORS.grayLight },
  messagesContent: { padding: 16, gap: 10 },
  msgRow: { alignItems: 'flex-start' },
  msgRowMe: { alignItems: 'flex-end' },
  bubble: { maxWidth: '75%', borderRadius: 18, padding: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 4, elevation: 1 },
  bubbleMe: { backgroundColor: COLORS.purple, borderBottomRightRadius: 4 },
  bubbleThem: { backgroundColor: COLORS.white, borderBottomLeftRadius: 4 },
  bubbleText: { fontSize: 14, color: COLORS.black, lineHeight: 20 },
  bubbleTextMe: { color: COLORS.white },
  bubbleTime: { fontSize: 10, color: COLORS.gray, marginTop: 4 },
  bubbleTimeMe: { color: 'rgba(255,255,255,0.6)', textAlign: 'right' },
  inputRow: { flexDirection: 'row', gap: 10, padding: 12, paddingBottom: 24, backgroundColor: COLORS.white, shadowColor: '#000', shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 4 },
  msgInput: { flex: 1, backgroundColor: COLORS.grayLight, borderRadius: 99, paddingHorizontal: 16, paddingVertical: 12, fontSize: 14, borderWidth: 1.5, borderColor: COLORS.purplePale, color: COLORS.black },
  sendBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: COLORS.purple, justifyContent: 'center', alignItems: 'center' },
  sendIcon: { color: COLORS.white, fontSize: 18, fontWeight: '700' },
});
