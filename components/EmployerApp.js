import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, TASKS, CANDIDATES } from './constants';
import BottomTabBar from './BottomTabBar';
import { ChatListScreen } from './ChatListScreen';
import { ChatDetailScreen } from './ChatListScreen';
import NotificationsScreen from './NotificationsScreen';
import { Badge, Avatar } from './UIComponents';

const EMPLOYER_TABS = [
  { id: 'dashboard', icon: '📊', label: 'Dashboard' },
  { id: 'post',      icon: '➕', label: 'Post'      },
  { id: 'chat',      icon: '💬', label: 'Chat'      },
  { id: 'notifications', icon: '🔔', label: 'Alerts' },
];

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
function DashboardScreen({ onPostPress }) {
  return (
    <View style={styles.flex}>
      <LinearGradient colors={[COLORS.purpleDark, COLORS.black]} style={styles.header}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.greeting}>Welcome back 👋</Text>
            <Text style={styles.companyName}>TechStart Moldova</Text>
          </View>
          <View style={styles.companyIcon}>
            <Text style={styles.companyIconText}>🏢</Text>
          </View>
        </View>
        <View style={styles.statsRow}>
          {[{ v: 3, l: 'Active Tasks' }, { v: 47, l: 'Applicants' }, { v: 12, l: 'Matched' }].map(s => (
            <View key={s.l} style={styles.statCard}>
              <Text style={styles.statValue}>{s.v}</Text>
              <Text style={styles.statLabel}>{s.l}</Text>
            </View>
          ))}
        </View>
      </LinearGradient>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Post CTA */}
        <TouchableOpacity onPress={onPostPress} style={styles.postCTA} activeOpacity={0.85}>
          <LinearGradient colors={[COLORS.yellow, COLORS.yellowDark]} style={styles.postCTAGradient}>
            <Text style={styles.postCTAText}>➕ Post a New Task</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Active tasks */}
        <Text style={styles.sectionTitle}>📋 Active Tasks</Text>
        {TASKS.slice(0, 3).map(t => (
          <View key={t.id} style={styles.taskRow}>
            <View style={styles.taskInfo}>
              <Text style={styles.taskTitle}>{t.title}</Text>
              <Text style={styles.taskMeta}>⏰ {t.deadline}  ·  👥 {t.applicants} applicants</Text>
            </View>
            <TouchableOpacity style={styles.viewBtn}>
              <Text style={styles.viewBtnText}>View</Text>
            </TouchableOpacity>
          </View>
        ))}

        {/* Candidates */}
        <Text style={styles.sectionTitle}>⭐ Top Candidates</Text>
        {CANDIDATES.map(c => (
          <View key={c.id} style={styles.candidateRow}>
            <Avatar
              initials={c.name.split(' ').map(n => n[0]).join('')}
              size={44}
            />
            <View style={styles.candidateInfo}>
              <Text style={styles.candidateName}>{c.name}</Text>
              <Text style={styles.candidateMeta}>{c.level}  ·  {c.xp} XP</Text>
              <View style={styles.skillRow}>
                {c.skills.map(s => <Badge key={s} text={s} small />)}
              </View>
            </View>
            <View style={styles.candidateRight}>
              <Text style={styles.matchPct}>{c.match}%</Text>
              <Badge
                text={c.status}
                bg={c.status === 'Shortlisted' ? COLORS.yellow + '33' : COLORS.purplePale}
                color={c.status === 'Shortlisted' ? COLORS.yellowDark : COLORS.purple}
                small
              />
            </View>
          </View>
        ))}

        <View style={styles.bottomPad} />
      </ScrollView>
    </View>
  );
}

// ─── POST TASK ────────────────────────────────────────────────────────────────
function PostTaskScreen({ onDone }) {
  const [posted, setPosted] = useState(false);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [skills, setSkills] = useState('');
  const [xp, setXp] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('');

  const handlePost = () => {
    setPosted(true);
    setTimeout(onDone, 1400);
  };

  return (
    <View style={styles.flex}>
      <LinearGradient colors={[COLORS.purpleDark, COLORS.black]} style={styles.header}>
        <Text style={styles.companyName}>Post a Task</Text>
        <Text style={styles.greeting}>Find the perfect intern for your project</Text>
      </LinearGradient>
      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.formContainer}>
          <Text style={styles.label}>Task Title *</Text>
          <TextInput style={styles.input} placeholder="e.g. React Landing Page" value={title} onChangeText={setTitle} placeholderTextColor={COLORS.gray} />

          <Text style={styles.label}>Description *</Text>
          <TextInput style={[styles.input, styles.textarea]} placeholder="Describe what you need built..." value={desc} onChangeText={setDesc} multiline placeholderTextColor={COLORS.gray} />

          <Text style={styles.label}>Required Skills</Text>
          <TextInput style={styles.input} placeholder="e.g. React, Figma, CSS" value={skills} onChangeText={setSkills} placeholderTextColor={COLORS.gray} />

          <Text style={styles.label}>XP Reward</Text>
          <TextInput style={styles.input} placeholder="e.g. 120" value={xp} onChangeText={setXp} keyboardType="number-pad" placeholderTextColor={COLORS.gray} />

          <Text style={styles.label}>Difficulty Level</Text>
          <View style={styles.levelRow}>
            {['Beginner', 'Junior', 'Intermediate', 'Senior'].map(l => (
              <TouchableOpacity
                key={l}
                onPress={() => setSelectedLevel(l)}
                style={[styles.levelBtn, selectedLevel === l && styles.levelBtnActive]}
              >
                <Text style={[styles.levelBtnText, selectedLevel === l && styles.levelBtnTextActive]}>{l}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity
            onPress={handlePost}
            style={[styles.postBtn, posted && styles.postBtnSuccess]}
            activeOpacity={0.85}
          >
            <Text style={[styles.postBtnText, posted && { color: COLORS.white }]}>
              {posted ? '✅ Task Posted!' : 'Post Task →'}
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.bottomPad} />
      </ScrollView>
    </View>
  );
}

// ─── EMPLOYER APP SHELL ───────────────────────────────────────────────────────
export default function EmployerApp() {
  const [tab, setTab] = useState('dashboard');
  const [selectedChat, setSelectedChat] = useState(null);

  const renderScreen = () => {
    if (selectedChat) return <ChatDetailScreen chat={selectedChat} onBack={() => setSelectedChat(null)} />;
    switch (tab) {
      case 'dashboard':      return <DashboardScreen onPostPress={() => setTab('post')} />;
      case 'post':           return <PostTaskScreen onDone={() => setTab('dashboard')} />;
      case 'chat':           return <ChatListScreen onChatPress={setSelectedChat} />;
      case 'notifications':  return <NotificationsScreen />;
      default:               return <DashboardScreen onPostPress={() => setTab('post')} />;
    }
  };

  return (
    <View style={styles.appContainer}>
      <View style={styles.flex}>{renderScreen()}</View>
      {!selectedChat && (
        <BottomTabBar tabs={EMPLOYER_TABS} activeTab={tab} onTabPress={setTab} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  appContainer: { flex: 1 },
  flex: { flex: 1, backgroundColor: COLORS.grayLight },
  header: { paddingTop: 52, paddingHorizontal: 20, paddingBottom: 24 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  greeting: { color: 'rgba(255,255,255,0.7)', fontSize: 13 },
  companyName: { color: COLORS.white, fontSize: 22, fontWeight: '800', marginTop: 2 },
  companyIcon: { width: 44, height: 44, borderRadius: 12, backgroundColor: COLORS.yellow, justifyContent: 'center', alignItems: 'center' },
  companyIconText: { fontSize: 22 },
  statsRow: { flexDirection: 'row', gap: 10 },
  statCard: { flex: 1, backgroundColor: 'rgba(255,255,255,0.12)', borderRadius: 12, padding: 10, alignItems: 'center' },
  statValue: { fontSize: 20, fontWeight: '800', color: COLORS.yellow },
  statLabel: { fontSize: 10, color: 'rgba(255,255,255,0.7)', marginTop: 2 },
  scroll: { flex: 1 },
  postCTA: { margin: 16, borderRadius: 14, overflow: 'hidden' },
  postCTAGradient: { paddingVertical: 16, alignItems: 'center' },
  postCTAText: { fontSize: 16, fontWeight: '700', color: COLORS.black },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: COLORS.black, marginHorizontal: 16, marginBottom: 10, marginTop: 4 },
  taskRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.white, borderRadius: 14, padding: 14, marginHorizontal: 16, marginBottom: 10, shadowColor: COLORS.purple, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 2 },
  taskInfo: { flex: 1 },
  taskTitle: { fontSize: 15, fontWeight: '700', color: COLORS.black },
  taskMeta: { fontSize: 12, color: COLORS.gray, marginTop: 2 },
  viewBtn: { backgroundColor: COLORS.purplePale, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 8 },
  viewBtnText: { color: COLORS.purple, fontWeight: '700', fontSize: 12 },
  candidateRow: { flexDirection: 'row', gap: 12, alignItems: 'center', backgroundColor: COLORS.white, borderRadius: 14, padding: 14, marginHorizontal: 16, marginBottom: 10, shadowColor: COLORS.purple, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 2 },
  candidateInfo: { flex: 1 },
  candidateName: { fontWeight: '700', color: COLORS.black, fontSize: 14 },
  candidateMeta: { fontSize: 12, color: COLORS.gray, marginTop: 2 },
  skillRow: { flexDirection: 'row', gap: 6, marginTop: 6 },
  candidateRight: { alignItems: 'flex-end', gap: 6 },
  matchPct: { fontSize: 14, fontWeight: '800', color: COLORS.purple },
  bottomPad: { height: 80 },
  // Form
  formContainer: { padding: 20 },
  label: { fontSize: 13, fontWeight: '600', color: COLORS.gray, marginBottom: 6, marginTop: 4 },
  input: { backgroundColor: COLORS.grayLight, borderRadius: 12, borderWidth: 1.5, borderColor: COLORS.purplePale, paddingHorizontal: 16, paddingVertical: 13, fontSize: 14, color: COLORS.black, marginBottom: 14 },
  textarea: { height: 90, textAlignVertical: 'top' },
  levelRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap', marginBottom: 20 },
  levelBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, borderWidth: 1.5, borderColor: COLORS.purplePale, backgroundColor: COLORS.white },
  levelBtnActive: { backgroundColor: COLORS.purple, borderColor: COLORS.purple },
  levelBtnText: { fontSize: 12, fontWeight: '600', color: COLORS.gray },
  levelBtnTextActive: { color: COLORS.white },
  postBtn: { backgroundColor: COLORS.yellow, borderRadius: 14, paddingVertical: 16, alignItems: 'center' },
  postBtnSuccess: { backgroundColor: COLORS.success },
  postBtnText: { fontSize: 16, fontWeight: '700', color: COLORS.black },
});
