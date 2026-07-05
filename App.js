import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Dashboard from './pages/Dashboard';
import Calendar from './pages/Calendar';
import Diary from './pages/Diary';
import MoodTracker from './pages/MoodTracker';
import Settings from './pages/Settings';
import AddScreen from './pages/AddScreen';
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: { backgroundColor: '#fff', borderTopWidth: 0 },
        }}
      >
        <Tab.Screen name="Home" component={Dashboard} options={{ tabBarIcon: ({ color, size }) => <Ionicons name="home-outline" color={color} size={size} /> }} />
        <Tab.Screen name="Calendar" component={Calendar} options={{ tabBarIcon: ({ color, size }) => <Ionicons name="calendar-outline" color={color} size={size} /> }} />
        <Tab.Screen name="Add" component={AddScreen} options={{ tabBarIcon: ({ color, size }) => <Ionicons name="add-circle-outline" color={color} size={size} /> }} />
        <Tab.Screen name="Diary" component={Diary} options={{ tabBarIcon: ({ color, size }) => <Ionicons name="book-outline" color={color} size={size} /> }} />
        <Tab.Screen name="Settings" component={Settings} options={{ tabBarIcon: ({ color, size }) => <Ionicons name="settings-outline" color={color} size={size} /> }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
