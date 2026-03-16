import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, FlatList,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, TASKS } from '../constants';
import { Badge } from '../UIComponents';

const FILTERS = ['All', 'Web Dev', 'Design', 'Data', 'Backend'];

function TaskCard({ task, onPress, saved, onSave }) {
  const matchColor =
    task.match >= 95 ? '#DCFCE7' :
    task.match >= 90 ? COLORS.purplePale : '#FFF3CD';
  const matchTextColor =
    task.match >= 95 ? COLORS.success :
    task.match >= 90 ? COLORS.purple : '#92400E';

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={styles.taskCard}>
      {/* Top row */}
      <View style={styles.taskTop}>
        <View style={styles.taskLeft}>
          <View style={styles.taskLogo}>
            <Text style={styles.taskLogoText}>{task.logo}</Text>
          </View>
          <View>
            <Text style={styles.taskCompany}>{task.company}</Text>
            <Text style={styles.taskTitle}>{task.title}</Text>
          </View>
        </View>
        <View style={styles.taskRight}>
          <View style={[styles.matchPill, { backgroundColor: matchColor }]}>
            <Text style={[styles.matchText, { color: matchTextColor }]}>{task.match}% match</Text>
          </View>
          <TouchableOpacity onPress={() => onSave(task.id)} style={styles.saveBtn}>
            <Text style={[styles.saveStar, { color: saved ? COLORS.yellow : '#DDD' }]}>
              {saved ? '★' : '☆'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Tags */}
      <View style={styles.tagRow}>
        {task.tags.map(t => (
          <Badge key={t} text={t} small />
        ))}
      </View>

      {/* Bottom row */}
      <View style={styles.taskBottom}>
        <View style={styles.taskMeta}>
          <Text style={styles.metaText}>⏰ {task.deadline}</Text>
          <Text style={styles.metaText}>👥 {task.applicants} applied</Text>
        </View>
        <View style={styles.taskXP}>
          <Text style={styles.xpText}>+{task.xp} XP</Text>
          <Badge
            text={task.level}
            bg={COLORS.yellow + '22'}
            color={COLORS.yellowDark}
            small
          />
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default function HomeScreen({ onTaskPress }) {
  const [filter, setFilter] = useState('All');
  const [savedTasks, setSavedTasks] = useState([]);

  const filtered = filter === 'All' ? TASKS : TASKS.filter(t => t.type === filter);

  const toggleSave = (id) => {
    setSavedTasks(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  return (
    <View style={styles.flex}>
      {/* Header */}
      <LinearGradient colors={[COLORS.purple, COLORS.purpleDark]} style={styles.header}>
        {/* Top row */}
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.greeting}>Good morning 👋</Text>
            <Text style={styles.userName}>Cucta Valeria</Text>
          </View>
          <View style={styles.avatarWrapper}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>CV</Text>
            </View>
            <View style={styles.onlineDot} />
          </View>
        </View>

        {/* XP Card */}
        <View style={styles.xpCard}>
          <View style={styles.xpCardTop}>
            <Text style={styles.xpLevel}>⭐ Level 4 — Junior Dev</Text>
            <Text style={styles.xpCount}>350/500 XP</Text>
          </View>
          <View style={styles.xpBarBg}>
            <View style={styles.xpBarFill} />
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Stats */}
        <View style={styles.statsRow}>
          {[{ l: 'Applied', v: 8, i: '📤' }, { l: 'Accepted', v: 3, i: '✅' }, { l: 'Portfolio', v: 5, i: '📁' }].map(s => (
            <View key={s.l} style={styles.statCard}>
              <Text style={styles.statIcon}>{s.i}</Text>
              <Text style={styles.statValue}>{s.v}</Text>
              <Text style={styles.statLabel}>{s.l}</Text>
            </View>
          ))}
        </View>

        {/* Filters */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filterScroll}
          contentContainerStyle={styles.filterContent}
        >
          {FILTERS.map(f => (
            <TouchableOpacity
              key={f}
              onPress={() => setFilter(f)}
              style={[styles.filterBtn, filter === f && styles.filterBtnActive]}
              activeOpacity={0.8}
            >
              <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>{f}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Section title */}
        <Text style={styles.sectionTitle}>🎯 Recommended for you</Text>

        {/* Tasks */}
        <View style={styles.taskList}>
          {filtered.map(t => (
            <TaskCard
              key={t.id}
              task={t}
              onPress={() => onTaskPress(t)}
              saved={savedTasks.includes(t.id)}
              onSave={toggleSave}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: COLORS.grayLight },
  header: { paddingTop: 52, paddingHorizontal: 20, paddingBottom: 20 },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  greeting: { color: 'rgba(255,255,255,0.7)', fontSize: 13 },
  userName: { color: COLORS.white, fontSize: 22, fontWeight: '800', marginTop: 2 },
  avatarWrapper: { position: 'relative' },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: COLORS.yellow, justifyContent: 'center', alignItems: 'center' },
  avatarText: { fontSize: 16, fontWeight: '800', color: COLORS.black },
  onlineDot: { position: 'absolute', top: 0, right: 0, width: 12, height: 12, borderRadius: 6, backgroundColor: COLORS.success, borderWidth: 2, borderColor: COLORS.purple },
  xpCard: { backgroundColor: 'rgba(255,255,255,0.18)', borderRadius: 14, padding: 14 },
  xpCardTop: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  xpLevel: { color: COLORS.yellow, fontWeight: '700', fontSize: 14 },
  xpCount: { color: COLORS.white, fontSize: 13 },
  xpBarBg: { height: 8, backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: 99 },
  xpBarFill: { height: '100%', width: '70%', backgroundColor: COLORS.yellow, borderRadius: 99 },
  scroll: { flex: 1 },
  statsRow: { flexDirection: 'row', gap: 10, padding: 16, paddingBottom: 0 },
  statCard: { flex: 1, backgroundColor: COLORS.white, borderRadius: 14, padding: 12, alignItems: 'center', shadowColor: COLORS.purple, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 2 },
  statIcon: { fontSize: 18, marginBottom: 2 },
  statValue: { fontSize: 20, fontWeight: '800', color: COLORS.purple },
  statLabel: { fontSize: 11, color: COLORS.gray },
  filterScroll: { marginTop: 14 },
  filterContent: { paddingHorizontal: 16, gap: 8 },
  filterBtn: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 99, backgroundColor: COLORS.white, shadowColor: COLORS.purple, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 2 },
  filterBtnActive: { backgroundColor: COLORS.purple },
  filterText: { fontWeight: '600', fontSize: 13, color: COLORS.gray },
  filterTextActive: { color: COLORS.white },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: COLORS.black, marginTop: 16, marginBottom: 4, paddingHorizontal: 16 },
  taskList: { padding: 16, paddingTop: 8, paddingBottom: 80 },
  taskCard: { backgroundColor: COLORS.white, borderRadius: 16, padding: 16, marginBottom: 12, shadowColor: COLORS.purple, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 3, borderWidth: 1, borderColor: COLORS.purplePale },
  taskTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  taskLeft: { flexDirection: 'row', gap: 10, alignItems: 'center', flex: 1 },
  taskLogo: { width: 40, height: 40, borderRadius: 10, backgroundColor: COLORS.purplePale, justifyContent: 'center', alignItems: 'center' },
  taskLogoText: { fontSize: 20 },
  taskCompany: { fontSize: 13, color: COLORS.gray },
  taskTitle: { fontSize: 15, fontWeight: '700', color: COLORS.black },
  taskRight: { alignItems: 'flex-end', gap: 4 },
  matchPill: { borderRadius: 20, paddingHorizontal: 8, paddingVertical: 2 },
  matchText: { fontSize: 11, fontWeight: '700' },
  saveBtn: { padding: 2 },
  saveStar: { fontSize: 20 },
  tagRow: { flexDirection: 'row', gap: 6, marginTop: 12, flexWrap: 'wrap' },
  taskBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 },
  taskMeta: { flexDirection: 'row', gap: 12 },
  metaText: { fontSize: 11, color: COLORS.gray },
  taskXP: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  xpText: { fontSize: 12, color: COLORS.yellow, fontWeight: '700' },
});
