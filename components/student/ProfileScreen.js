import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, PORTFOLIO } from '../constants';
import { Badge, XPBar } from '../UIComponents';

const SKILLS = ['React', 'Figma', 'UI/UX', 'CSS', 'JavaScript', 'Node.js'];

const STATUS_STYLES = {
  Completed:   { bg: '#DCFCE7', color: '#16A34A' },
  'In Review': { bg: COLORS.purplePale, color: COLORS.purple },
  'In Progress':{ bg: '#FFF3CD', color: '#92400E' },
};

export default function ProfileScreen() {
  return (
    <View style={styles.flex}>
      <LinearGradient colors={[COLORS.purple, COLORS.purpleDark]} style={styles.headerBg} />
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.headerSpace} />

        {/* Profile card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>CV</Text>
            </View>
            <TouchableOpacity style={styles.editBadge}>
              <Text style={styles.editIcon}>✏️</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.name}>Cucta Valeria</Text>
          <Text style={styles.subtitle}>CEO & Designer · Chișinău, Moldova</Text>
          <View style={styles.tagRow}>
            <Badge text="🎓 4th Year CS" />
            <Badge text="⭐ Level 4" bg={COLORS.yellow + '33'} color={COLORS.yellowDark} />
          </View>
          <View style={styles.xpBarWrapper}>
            <XPBar current={350} max={500} level={4} />
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          {[{ v: '8', l: 'Tasks Done' }, { v: '350', l: 'Total XP' }, { v: '3', l: 'Accepted' }].map(s => (
            <View key={s.l} style={styles.statCard}>
              <Text style={styles.statValue}>{s.v}</Text>
              <Text style={styles.statLabel}>{s.l}</Text>
            </View>
          ))}
        </View>

        {/* Skills */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🛠 Skills</Text>
          <View style={styles.skillsRow}>
            {SKILLS.map(s => <Badge key={s} text={s} />)}
            <Badge text="+ Add" bg={COLORS.yellow + '33'} color={COLORS.yellowDark} />
          </View>
        </View>

        {/* Portfolio */}
        <View style={[styles.card, styles.lastCard]}>
          <Text style={styles.cardTitle}>📁 Portfolio</Text>
          {PORTFOLIO.map((p, idx) => (
            <View key={p.id} style={[styles.portfolioItem, idx < PORTFOLIO.length - 1 && styles.portfolioItemBorder]}>
              <View style={styles.portfolioLeft}>
                <Text style={styles.portfolioTitle}>{p.title}</Text>
                <Text style={styles.portfolioCompany}>{p.company}</Text>
                <View style={styles.portfolioTagRow}>
                  {p.tags.map(t => <Badge key={t} text={t} small />)}
                </View>
              </View>
              <View style={styles.portfolioRight}>
                <Text style={styles.portfolioXP}>+{p.xp} XP</Text>
                <Badge
                  text={p.status}
                  bg={STATUS_STYLES[p.status]?.bg}
                  color={STATUS_STYLES[p.status]?.color}
                  small
                />
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: COLORS.grayLight },
  headerBg: { position: 'absolute', top: 0, left: 0, right: 0, height: 160 },
  scroll: { flex: 1 },
  headerSpace: { height: 80 },
  profileCard: { marginHorizontal: 16, backgroundColor: COLORS.white, borderRadius: 20, padding: 20, alignItems: 'center', shadowColor: COLORS.purple, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 12, elevation: 5, marginBottom: 14 },
  avatarContainer: { position: 'relative', marginBottom: 12 },
  avatar: { width: 72, height: 72, borderRadius: 36, backgroundColor: COLORS.purple, justifyContent: 'center', alignItems: 'center' },
  avatarText: { fontSize: 26, fontWeight: '800', color: COLORS.white },
  editBadge: { position: 'absolute', bottom: 2, right: 0, width: 22, height: 22, borderRadius: 11, backgroundColor: COLORS.yellow, justifyContent: 'center', alignItems: 'center' },
  editIcon: { fontSize: 10 },
  name: { fontSize: 20, fontWeight: '800', color: COLORS.black, marginBottom: 4 },
  subtitle: { color: COLORS.gray, fontSize: 14, marginBottom: 12 },
  tagRow: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  xpBarWrapper: { width: '100%' },
  statsRow: { flexDirection: 'row', gap: 10, marginHorizontal: 16, marginBottom: 14 },
  statCard: { flex: 1, backgroundColor: COLORS.white, borderRadius: 14, padding: 12, alignItems: 'center', shadowColor: COLORS.purple, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 2 },
  statValue: { fontSize: 22, fontWeight: '800', color: COLORS.purple },
  statLabel: { fontSize: 11, color: COLORS.gray },
  card: { marginHorizontal: 16, backgroundColor: COLORS.white, borderRadius: 16, padding: 16, marginBottom: 14, shadowColor: COLORS.purple, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 2 },
  lastCard: { marginBottom: 80 },
  cardTitle: { fontSize: 15, fontWeight: '700', color: COLORS.black, marginBottom: 12 },
  skillsRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  portfolioItem: { paddingVertical: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  portfolioItemBorder: { borderBottomWidth: 1, borderBottomColor: COLORS.purplePale },
  portfolioLeft: { flex: 1 },
  portfolioTitle: { fontSize: 14, fontWeight: '700', color: COLORS.black },
  portfolioCompany: { fontSize: 12, color: COLORS.gray, marginTop: 2 },
  portfolioTagRow: { flexDirection: 'row', gap: 6, marginTop: 6 },
  portfolioRight: { alignItems: 'flex-end', gap: 6 },
  portfolioXP: { fontSize: 12, color: COLORS.yellow, fontWeight: '700' },
});
