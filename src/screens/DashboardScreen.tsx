import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useFitness } from '../context/FitnessContext';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as Notifications from 'expo-notifications';

export default function DashboardScreen() {
  const { dailyData, goals } = useFitness();

  // Notification Logic
  useEffect(() => {
    const triggerNotifications = async () => {
      await Notifications.requestPermissionsAsync();
      
      await Notifications.scheduleNotificationAsync({
        content: { title: "💧 Hydrate!", body: "Don't forget to log your water intake." },
        trigger: ({ seconds: 7200, repeats: true } as any),
      });
    };
    triggerNotifications();
  }, []);

  const renderProgressCard = (title: string, current: number, goal: number, unit: string, color: string, icon: any) => {
    const percentage = Math.min((current / goal) * 100, 100);
    return (
      <View style={[styles.card, { borderLeftColor: color, borderLeftWidth: 4 }]}>
        <View style={styles.cardHeader}>
          <MaterialCommunityIcons name={icon} size={24} color={color} />
          <Text style={styles.cardTitle}>{title}</Text>
        </View>
        <Text style={styles.cardValue}>{current} / {goal} {unit}</Text>
        <View style={styles.progressBarBg}>
          <View style={[styles.progressBarFill, { width: `${percentage}%`, backgroundColor: color }]} />
        </View>
        <Text style={styles.percentageText}>{Math.round(percentage)}% Achieved</Text>
      </View>
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Hello, Athlete 👋</Text>
      <Text style={styles.subHeader}>Here is your daily activity.</Text>

      {renderProgressCard("Calories Consumed", dailyData.caloriesConsumed, goals.calorieGoal, "kcal", "#FF4C4C", "food-apple")}
      {renderProgressCard("Water Intake", dailyData.waterIntake, goals.waterGoal, "glasses", "#4CA1FF", "water")}
      {renderProgressCard("Calories Burned", dailyData.caloriesBurned, 500, "kcal", "#00D09C", "fire")} 
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 20 },
  header: { fontSize: 28, fontWeight: 'bold', color: '#FFF', marginTop: 40 },
  subHeader: { fontSize: 16, color: '#888', marginBottom: 20 },
  card: { backgroundColor: '#1E1E1E', borderRadius: 12, padding: 20, marginBottom: 15 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  cardTitle: { color: '#FFF', fontSize: 18, marginLeft: 10, fontWeight: '600' },
  cardValue: { color: '#FFF', fontSize: 24, fontWeight: 'bold', marginVertical: 10 },
  progressBarBg: { height: 8, backgroundColor: '#333', borderRadius: 4, overflow: 'hidden' },
  progressBarFill: { height: '100%', borderRadius: 4 },
  percentageText: { color: '#888', marginTop: 8, fontSize: 12, textAlign: 'right' }
});