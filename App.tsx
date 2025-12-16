import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { FitnessProvider } from './src/context/FitnessContext';
import { StatusBar } from 'expo-status-bar';
import { MaterialCommunityIcons } from '@expo/vector-icons';

// Import Screens
import DashboardScreen from './src/screens/DashboardScreen';
import TrackerScreen from './src/screens/TrackerScreen';
import ReportScreen from './src/screens/ReportScreen';
import ProfileScreen from './src/screens/ProfileScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <FitnessProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <Tab.Navigator
          screenOptions={({ route }: { route: { name: string } }) => ({
            headerShown: false,
            tabBarStyle: {
              backgroundColor: '#1E1E1E',
              borderTopWidth: 0,
              paddingBottom: 5,
              height: 60,
            },
            tabBarActiveTintColor: '#00D09C',
            tabBarInactiveTintColor: '#888',
            tabBarIcon: ({ color, size }: { color: string; size: number }) => {
              let iconName: any;
              if (route.name === 'Dashboard') iconName = 'view-dashboard';
              else if (route.name === 'Track') iconName = 'plus-circle';
              else if (route.name === 'Report') iconName = 'chart-bar';
              else if (route.name === 'Profile') iconName = 'account-circle';
              return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
            },
          })}
        >
          <Tab.Screen name="Dashboard" component={DashboardScreen} />
          <Tab.Screen name="Track" component={TrackerScreen} />
          <Tab.Screen name="Report" component={ReportScreen} />
          <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
      </NavigationContainer>
    </FitnessProvider>
  );
}