import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS } from './constants';

// ─── PILL / BADGE ─────────────────────────────────────────────────────────────
export function Badge({ text, bg = COLORS.purplePale, color = COLORS.purple, small = false }) {
  return (
    <View style={[styles.badge, { backgroundColor: bg, paddingHorizontal: small ? 8 : 12, paddingVertical: small ? 2 : 4 }]}>
      <Text style={[styles.badgeText, { color, fontSize: small ? 10 : 11 }]}>{text}</Text>
    </View>
  );
}

// ─── AVATAR ───────────────────────────────────────────────────────────────────
export function Avatar({ initials, size = 40, bg = COLORS.purple, color = COLORS.white }) {
  return (
    <View style={[styles.avatar, { width: size, height: size, borderRadius: size / 2, backgroundColor: bg }]}>
      <Text style={[styles.avatarText, { fontSize: size * 0.35, color }]}>{initials}</Text>
    </View>
  );
}

// ─── XP PROGRESS BAR ─────────────────────────────────────────────────────────
export function XPBar({ current, max, level }) {
  const pct = Math.min((current / max) * 100, 100);
  return (
    <View style={styles.xpBarContainer}>
      <View style={styles.xpBarLabels}>
        <Text style={styles.xpLabel}>Level {level}</Text>
        <Text style={[styles.xpLabel, { color: COLORS.purple, fontWeight: '700' }]}>{current}/{max} XP</Text>
      </View>
      <View style={styles.xpBarBg}>
        <View style={[styles.xpBarFill, { width: `${pct}%` }]} />
      </View>
    </View>
  );
}

// ─── GRADIENT HEADER ─────────────────────────────────────────────────────────
// Note: Install expo-linear-gradient: npx expo install expo-linear-gradient
import { LinearGradient } from 'expo-linear-gradient';

export function GradientHeader({ children, employer = false }) {
  const colors = employer
    ? [COLORS.purpleDark, COLORS.black]
    : [COLORS.purple, COLORS.purpleDark];
  return (
    <LinearGradient colors={colors} style={styles.gradientHeader}>
      {children}
    </LinearGradient>
  );
}

// ─── PRIMARY BUTTON ──────────────────────────────────────────────────────────
export function PrimaryButton({ title, onPress, yellow = false, success = false, style }) {
  let bg = `${COLORS.purple}`;
  if (yellow)   bg = COLORS.yellow;
  if (success)  bg = COLORS.success;

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[styles.primaryBtn, { backgroundColor: bg }, style]}
    >
      <Text style={[styles.primaryBtnText, { color: yellow ? COLORS.black : COLORS.white }]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

// ─── CARD ─────────────────────────────────────────────────────────────────────
export function Card({ children, style }) {
  return (
    <View style={[styles.card, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  badgeText: {
    fontWeight: '600',
  },
  avatar: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontWeight: '800',
  },
  xpBarContainer: {
    width: '100%',
  },
  xpBarLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  xpLabel: {
    fontSize: 11,
    color: COLORS.gray,
  },
  xpBarBg: {
    height: 6,
    backgroundColor: COLORS.purplePale,
    borderRadius: 99,
    overflow: 'hidden',
  },
  xpBarFill: {
    height: '100%',
    backgroundColor: COLORS.purple,
    borderRadius: 99,
  },
  gradientHeader: {
    paddingTop: 52,
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  primaryBtn: {
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: {
    fontSize: 16,
    fontWeight: '700',
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: 16,
    shadowColor: COLORS.purple,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
});
