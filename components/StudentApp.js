import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { COLORS } from './constants';

import BottomTabBar from './BottomTabBar';
import HomeScreen from './student/HomeScreen';
import ProfileScreen from './student/ProfileScreen';
import ChatListScreen from './ChatListScreen';
import NotificationsScreen from './NotificationsScreen';
import TaskDetailScreen from './student/TaskDetailScreen';

export default function StudentApp() {
  const [tab, setTab] = useState('home');
  const [selectedTask, setSelectedTask] = useState(null);
  const [selectedChat, setSelectedChat] = useState(null);

  const TABS = [
    { id: 'home',          icon: '🏠', label: 'Home'    },
    { id: 'profile',       icon: '👤', label: 'Profile' },
    { id: 'chat',          icon: '💬', label: 'Chat'    },
    { id: 'notifications', icon: '🔔', label: 'Alerts'  },
  ];

  const renderScreen = () => {
    if (selectedTask) {
      return (
        <TaskDetailScreen
          task={selectedTask}
          onBack={() => setSelectedTask(null)}
        />
      );
    }
    if (selectedChat) {
      return (
        <ChatDetailScreen
          chat={selectedChat}
          onBack={() => setSelectedChat(null)}
        />
      );
    }
    switch (tab) {
      case 'home':          return <HomeScreen onTaskPress={setSelectedTask} />;
      case 'profile':       return <ProfileScreen />;
      case 'chat':          return <ChatListScreen onChatPress={setSelectedChat} />;
      case 'notifications': return <NotificationsScreen />;
      default:              return <HomeScreen onTaskPress={setSelectedTask} />;
    }
  };

  const showNav = !selectedTask && !selectedChat;

  return (
    <View style={styles.container}>
      <View style={styles.screenArea}>
        {renderScreen()}
      </View>
      {showNav && (
        <BottomTabBar
          tabs={TABS}
          activeTab={tab}
          onTabPress={setTab}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  screenArea: { flex: 1 },
});
