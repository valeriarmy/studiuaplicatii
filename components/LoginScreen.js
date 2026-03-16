import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, KeyboardAvoidingView, Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from './constants';

export default function LoginScreen({ onLogin }) {
  const [mode, setMode] = useState('login');     // login | register
  const [role, setRole] = useState('student');   // student | employer
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [extra, setExtra] = useState('');        // university or company

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView style={styles.flex} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient
          colors={[COLORS.purple, COLORS.purpleDark]}
          style={styles.header}
        >
          <Text style={styles.headerIcon}>🌟</Text>
          <Text style={styles.headerTitle}>
            <Text style={styles.headerWhite}>Intern</Text>
            <Text style={styles.headerYellow}>stellar</Text>
          </Text>
          <Text style={styles.headerSub}>Where careers launch</Text>
        </LinearGradient>

        <View style={styles.body}>
          {/* Role toggle */}
          <View style={styles.toggleRow}>
            {['student', 'employer'].map(r => (
              <TouchableOpacity
                key={r}
                onPress={() => setRole(r)}
                style={[styles.toggleBtn, role === r && styles.toggleBtnActive]}
                activeOpacity={0.8}
              >
                <Text style={[styles.toggleText, role === r && styles.toggleTextActive]}>
                  {r === 'student' ? '👨‍💻 Student' : '🏢 Employer'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Mode tabs */}
          <View style={styles.tabRow}>
            {['login', 'register'].map(m => (
              <TouchableOpacity
                key={m}
                onPress={() => setMode(m)}
                style={[styles.tab, mode === m && styles.tabActive]}
              >
                <Text style={[styles.tabText, mode === m && styles.tabTextActive]}>
                  {m === 'login' ? 'Sign In' : 'Sign Up'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Fields */}
          <View style={styles.fields}>
            {mode === 'register' && (
              <TextInput
                style={styles.input}
                placeholder="Full Name"
                value={name}
                onChangeText={setName}
                placeholderTextColor={COLORS.gray}
              />
            )}
            <TextInput
              style={styles.input}
              placeholder="Email address"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor={COLORS.gray}
            />
            <TextInput
              style={styles.input}
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              placeholderTextColor={COLORS.gray}
            />
            {mode === 'register' && role === 'student' && (
              <TextInput
                style={styles.input}
                placeholder="University / College"
                value={extra}
                onChangeText={setExtra}
                placeholderTextColor={COLORS.gray}
              />
            )}
            {mode === 'register' && role === 'employer' && (
              <TextInput
                style={styles.input}
                placeholder="Company Name"
                value={extra}
                onChangeText={setExtra}
                placeholderTextColor={COLORS.gray}
              />
            )}
          </View>

          {/* Submit */}
          <TouchableOpacity
            style={styles.submitBtn}
            onPress={() => onLogin(role)}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={[COLORS.purple, COLORS.purpleDark]}
              style={styles.submitGradient}
            >
              <Text style={styles.submitText}>
                {mode === 'login' ? 'Sign In →' : 'Create Account →'}
              </Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Switch mode */}
          <Text style={styles.switchText}>
            {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
            <Text
              style={styles.switchLink}
              onPress={() => setMode(mode === 'login' ? 'register' : 'login')}
            >
              {mode === 'login' ? 'Sign Up' : 'Sign In'}
            </Text>
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: COLORS.white },
  header: {
    paddingTop: 60,
    paddingBottom: 32,
    alignItems: 'center',
  },
  headerIcon: { fontSize: 40, marginBottom: 8 },
  headerTitle: { fontSize: 28, fontWeight: '800' },
  headerWhite: { color: COLORS.white },
  headerYellow: { color: COLORS.yellow },
  headerSub: { color: 'rgba(255,255,255,0.7)', fontSize: 14, marginTop: 4 },
  body: { padding: 24, paddingBottom: 40 },
  toggleRow: {
    flexDirection: 'row',
    backgroundColor: COLORS.grayLight,
    borderRadius: 12,
    padding: 4,
    marginBottom: 20,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  toggleBtnActive: { backgroundColor: COLORS.purple },
  toggleText: { fontWeight: '600', fontSize: 14, color: COLORS.gray },
  toggleTextActive: { color: COLORS.white },
  tabRow: {
    flexDirection: 'row',
    borderBottomWidth: 2,
    borderBottomColor: COLORS.purplePale,
    marginBottom: 20,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
    marginBottom: -2,
  },
  tabActive: { borderBottomColor: COLORS.purple },
  tabText: { fontWeight: '700', fontSize: 15, color: COLORS.gray },
  tabTextActive: { color: COLORS.purple },
  fields: { gap: 12, marginBottom: 20 },
  input: {
    backgroundColor: COLORS.grayLight,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: COLORS.purplePale,
    paddingHorizontal: 16,
    paddingVertical: 13,
    fontSize: 15,
    color: COLORS.black,
  },
  submitBtn: { borderRadius: 14, overflow: 'hidden', marginBottom: 16 },
  submitGradient: { paddingVertical: 16, alignItems: 'center' },
  submitText: { color: COLORS.white, fontSize: 16, fontWeight: '700' },
  switchText: { textAlign: 'center', color: COLORS.gray, fontSize: 13 },
  switchLink: { color: COLORS.purple, fontWeight: '700' },
});
