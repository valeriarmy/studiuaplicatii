import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, NOTIFICATIONS, CHATS } from './constants';

export default function BottomTabBar({ tabs, activeTab, onTabPress }) {
  const insets = useSafeAreaInsets();

  const unread = {
    notifications: NOTIFICATIONS.filter(n => n.unread).length,
    chat: CHATS.filter(c => c.unread > 0).length,
  };

  return (
    <View style={[styles.container, { paddingBottom: insets.bottom || 8 }]}>
      {tabs.map(tab => {
        const isActive = activeTab === tab.id;
        const badge = unread[tab.id] || 0;
        return (
          <TouchableOpacity
            key={tab.id}
            style={styles.tab}
            onPress={() => onTabPress(tab.id)}
            activeOpacity={0.7}
          >
            <View style={[styles.iconWrapper, isActive && styles.iconWrapperActive]}>
              <Text style={styles.icon}>{tab.icon}</Text>
            </View>
            <Text style={[styles.label, isActive && styles.labelActive]}>
              {tab.label}
            </Text>
            {badge > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{badge}</Text>
              </View>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.purplePale,
    paddingTop: 8,
    shadowColor: COLORS.purple,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 8,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
    position: 'relative',
  },
  iconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconWrapperActive: {
    backgroundColor: COLORS.purple,
  },
  icon: { fontSize: 18 },
  label: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.gray,
  },
  labelActive: { color: COLORS.purple },
  badge: {
    position: 'absolute',
    top: 0,
    right: '15%',
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: COLORS.purple,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    fontSize: 9,
    fontWeight: '700',
    color: COLORS.white,
  },
});
