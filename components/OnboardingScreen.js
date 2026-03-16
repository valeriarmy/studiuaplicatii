import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  Dimensions, Animated, FlatList,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from './constants';

const { width, height } = Dimensions.get('window');

const SLIDES = [
  {
    key: '1',
    icon: '🚀',
    title: 'Launch Your IT Career',
    desc: 'Get real-world experience by working on actual company tasks — build your portfolio from day one.',
    colors: [COLORS.purple, COLORS.purpleDark],
  },
  {
    key: '2',
    icon: '⚡',
    title: 'Real Tasks, Real Skills',
    desc: 'Complete projects for top companies, earn XP, level up your profile and stand out to employers.',
    colors: [COLORS.purpleDark, '#3D2FA0'],
  },
  {
    key: '3',
    icon: '✨',
    title: 'Get Discovered',
    desc: 'Companies match with you based on your skills. Land internships without boring applications.',
    colors: ['#1A1A2E', COLORS.purpleDark],
  },
];

export default function OnboardingScreen({ onDone }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);

  const goNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
      setCurrentIndex(i => i + 1);
    } else {
      onDone();
    }
  };

  const renderSlide = ({ item }) => (
    <LinearGradient colors={item.colors} style={styles.slide}>
      <View style={styles.slideContent}>
        {/* Dots */}
        <View style={styles.dotsRow}>
          {SLIDES.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                { width: i === currentIndex ? 24 : 8, backgroundColor: i === currentIndex ? COLORS.yellow : 'rgba(255,255,255,0.4)' },
              ]}
            />
          ))}
        </View>

        {/* Icon */}
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>{item.icon}</Text>
        </View>

        {/* Text */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.desc}>{item.desc}</Text>
        </View>

        {/* Buttons */}
        <View style={styles.btnContainer}>
          {currentIndex < SLIDES.length - 1 ? (
            <TouchableOpacity style={styles.btnYellow} onPress={goNext} activeOpacity={0.85}>
              <Text style={styles.btnYellowText}>Continue →</Text>
            </TouchableOpacity>
          ) : (
            <>
              <TouchableOpacity style={styles.btnYellow} onPress={onDone} activeOpacity={0.85}>
                <Text style={styles.btnYellowText}>Get Started</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.btnOutline} onPress={onDone} activeOpacity={0.85}>
                <Text style={styles.btnOutlineText}>I already have an account</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </LinearGradient>
  );

  return (
    <FlatList
      ref={flatListRef}
      data={SLIDES}
      renderItem={renderSlide}
      keyExtractor={item => item.key}
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      scrollEnabled={false}
    />
  );
}

const styles = StyleSheet.create({
  slide: {
    width,
    height,
  },
  slideContent: {
    flex: 1,
    paddingHorizontal: 32,
    paddingTop: 60,
    paddingBottom: 48,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  dot: {
    height: 8,
    borderRadius: 99,
  },
  iconContainer: {
    alignItems: 'center',
  },
  icon: {
    fontSize: 90,
  },
  textContainer: {
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: COLORS.white,
    textAlign: 'center',
    marginBottom: 16,
    letterSpacing: -0.5,
    lineHeight: 34,
  },
  desc: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.85)',
    textAlign: 'center',
    lineHeight: 24,
  },
  btnContainer: {
    width: '100%',
    gap: 12,
  },
  btnYellow: {
    backgroundColor: COLORS.yellow,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  btnYellowText: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.black,
  },
  btnOutline: {
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.4)',
  },
  btnOutlineText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.white,
  },
});
