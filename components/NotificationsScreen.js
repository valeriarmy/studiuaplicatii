import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, NOTIFICATIONS } from './constants';

export default function NotificationsScreen() {
  return (
    <View style={styles.flex}>
      <LinearGradient colors={[COLORS.purple, COLORS.purpleDark]} style={styles.header}>
        <Text style={styles.title}>Notifications</Text>
        <Text style={styles.sub}>{NOTIFICATIONS.filter(n => n.unread).length} new</Text>
      </LinearGradient>

      <FlatList
        data={NOTIFICATIONS}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => (
          <View style={[styles.item, item.unread && styles.itemUnread]}>
            <View style={[styles.iconBox, item.unread && styles.iconBoxUnread]}>
              <Text style={styles.icon}>{item.icon}</Text>
            </View>
            <View style={styles.textBox}>
              <Text style={[styles.itemText, item.unread && styles.itemTextUnread]}>
                {item.text}
              </Text>
              <Text style={styles.timeText}>{item.time}</Text>
            </View>
            {item.unread && <View style={styles.dot} />}
          </View>
        )}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: COLORS.white },
  header: { paddingTop: 52, paddingHorizontal: 20, paddingBottom: 24 },
  title: { color: COLORS.white, fontSize: 20, fontWeight: '800' },
  sub: { color: 'rgba(255,255,255,0.7)', fontSize: 13, marginTop: 4 },
  list: { paddingBottom: 80 },
  item: { flexDirection: 'row', gap: 14, paddingHorizontal: 20, paddingVertical: 14, alignItems: 'flex-start', backgroundColor: COLORS.white, borderBottomWidth: 1, borderBottomColor: COLORS.grayLight },
  itemUnread: { backgroundColor: COLORS.purplePale + '55' },
  iconBox: { width: 42, height: 42, borderRadius: 12, backgroundColor: COLORS.grayLight, justifyContent: 'center', alignItems: 'center', flexShrink: 0 },
  iconBoxUnread: { backgroundColor: COLORS.purple },
  icon: { fontSize: 20 },
  textBox: { flex: 1 },
  itemText: { fontSize: 14, color: COLORS.black, fontWeight: '400', lineHeight: 20 },
  itemTextUnread: { fontWeight: '600' },
  timeText: { fontSize: 12, color: COLORS.gray, marginTop: 4 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.purple, marginTop: 6, flexShrink: 0 },
});
