import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import OnboardingScreen from './components/OnboardingScreen';
import LoginScreen from './components/LoginScreen';
import StudentApp from './components/StudentApp';
import EmployerApp from './components/EmployerApp';

export default function App() {
  const [screen, setScreen] = useState('onboarding'); // onboarding | login | student | employer

  const handleOnboardingDone = () => setScreen('login');
  const handleLogin = (role) => setScreen(role === 'employer' ? 'employer' : 'student');

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      {screen === 'onboarding' && (
        <OnboardingScreen onDone={handleOnboardingDone} />
      )}
      {screen === 'login' && (
        <LoginScreen onLogin={handleLogin} />
      )}
      {screen === 'student' && (
        <StudentApp />
      )}
      {screen === 'employer' && (
        <EmployerApp />
      )}
    </SafeAreaProvider>
  );
}
