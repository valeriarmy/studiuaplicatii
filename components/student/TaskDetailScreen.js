import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../constants';
import { Badge } from '../UIComponents';

export default function TaskDetailScreen({ task, onBack }) {
  const [applied, setApplied] = useState(false);

  return (
    <View style={styles.flex}>
      {/* Header */}
      <LinearGradient colors={[COLORS.purple, COLORS.purpleDark]} style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backBtn} activeOpacity={0.8}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <View style={styles.headerRow}>
          <View style={styles.companyLogo}>
            <Text style={styles.companyLogoText}>{task.logo}</Text>
          </View>
          <View>
            <Text style={styles.companyName}>{task.company}</Text>
            <Text style={styles.taskTitle}>{task.title}</Text>
          </View>
        </View>
        <View style={styles.pillRow}>
          <View style={styles.xpPill}>
            <Text style={styles.xpPillText}>+{task.xp} XP</Text>
          </View>
          <View style={styles.infoPill}>
            <Text style={styles.infoPillText}>⏰ {task.deadline}</Text>
          </View>
          <View style={styles.infoPill}>
            <Text style={styles.infoPillText}>👥 {task.applicants} applied</Text>
          </View>
        </View>
      </LinearGradient>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Match score */}
        <View style={styles.matchCard}>
          <View style={styles.matchRow}>
            <Text style={styles.matchLabel}>Your match score</Text>
            <Text style={styles.matchValue}>{task.match}%</Text>
          </View>
          <View style={styles.matchBarBg}>
            <LinearGradient
              colors={[COLORS.purple, COLORS.yellow]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.matchBarFill, { width: `${task.match}%` }]}
            />
          </View>
        </View>

        {/* Description */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📋 Description</Text>
          <Text style={styles.sectionText}>
            Build a {task.title} for {task.company}. This is a real project that will be used in
            production. You will work directly with the team and receive feedback throughout the process.
          </Text>
        </View>

        {/* Required Skills */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🎯 Required Skills</Text>
          <View style={styles.tagRow}>
            {task.tags.map(t => (
              <Badge key={t} text={t} />
            ))}
          </View>
        </View>

        {/* Deliverables */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📦 Deliverables</Text>
          {['Fully functional project', 'Source code via GitHub', 'Documentation', 'Final presentation'].map(d => (
            <Text key={d} style={styles.bulletItem}>• {d}</Text>
          ))}
        </View>

        {/* Level */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📊 Difficulty Level</Text>
          <Badge text={task.level} bg={COLORS.yellow + '22'} color={COLORS.yellowDark} />
        </View>

        <View style={styles.applyContainer}>
          <TouchableOpacity
            onPress={() => setApplied(true)}
            activeOpacity={0.85}
            style={[styles.applyBtn, applied && styles.applyBtnSuccess]}
          >
            <Text style={styles.applyBtnText}>
              {applied ? '✅ Application Sent!' : 'Apply Now →'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: COLORS.white },
  header: { paddingTop: 52, paddingHorizontal: 20, paddingBottom: 24 },
  backBtn: { backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 8, alignSelf: 'flex-start', marginBottom: 14 },
  backText: { color: COLORS.white, fontSize: 14, fontWeight: '600' },
  headerRow: { flexDirection: 'row', gap: 14, alignItems: 'center', marginBottom: 14 },
  companyLogo: { width: 56, height: 56, borderRadius: 14, backgroundColor: COLORS.white, justifyContent: 'center', alignItems: 'center' },
  companyLogoText: { fontSize: 28 },
  companyName: { color: 'rgba(255,255,255,0.7)', fontSize: 13 },
  taskTitle: { color: COLORS.white, fontSize: 20, fontWeight: '800', marginTop: 2 },
  pillRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  xpPill: { backgroundColor: COLORS.yellow, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 4 },
  xpPillText: { color: COLORS.black, fontSize: 12, fontWeight: '700' },
  infoPill: { backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 4 },
  infoPillText: { color: COLORS.white, fontSize: 12 },
  scroll: { flex: 1 },
  matchCard: { margin: 20, backgroundColor: COLORS.purplePale, borderRadius: 14, padding: 16 },
  matchRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  matchLabel: { color: COLORS.purple, fontWeight: '700', fontSize: 15 },
  matchValue: { color: COLORS.purple, fontWeight: '800', fontSize: 22 },
  matchBarBg: { height: 8, backgroundColor: COLORS.white, borderRadius: 99, overflow: 'hidden' },
  matchBarFill: { height: '100%', borderRadius: 99 },
  section: { paddingHorizontal: 20, marginBottom: 20 },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: COLORS.black, marginBottom: 8 },
  sectionText: { fontSize: 14, color: COLORS.gray, lineHeight: 22 },
  tagRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  bulletItem: { fontSize: 14, color: COLORS.gray, lineHeight: 26 },
  applyContainer: { padding: 20, paddingBottom: 40 },
  applyBtn: { backgroundColor: COLORS.purple, borderRadius: 14, paddingVertical: 16, alignItems: 'center' },
  applyBtnSuccess: { backgroundColor: COLORS.success },
  applyBtnText: { color: COLORS.white, fontSize: 16, fontWeight: '700' },
});
