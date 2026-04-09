import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: 'blue' }}>
      <Tabs.Screen
        name='index'
        options={{
          title: '홈',
          tabBarIcon: ({ color }) => (
            <Ionicons name='home' size={28} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name='settings'
        options={{
          title: '설정',
          tabBarIcon: ({ color }) => (
            <Ionicons name='settings' size={28} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
