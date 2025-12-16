import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useFitness } from '../context/FitnessContext';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function TrackerScreen() {
  const { addWater, addWorkout, addMeal } = useFitness();
  const [mealName, setMealName] = useState('');
  const [mealCals, setMealCals] = useState('');
  const [workoutType, setWorkoutType] = useState('');
  const [workoutDuration, setWorkoutDuration] = useState('');
  const [workoutCals, setWorkoutCals] = useState('');

  const handleAddMeal = () => {
    if (mealName && mealCals) {
      addMeal({ id: Date.now().toString(), food: mealName, calories: parseInt(mealCals) });
      setMealName(''); setMealCals('');
    }
  };

  const handleAddWorkout = () => {
    if (workoutType && workoutDuration && workoutCals) {
      addWorkout({ id: Date.now().toString(), type: workoutType, duration: parseInt(workoutDuration), calories: parseInt(workoutCals) });
      setWorkoutType(''); setWorkoutDuration(''); setWorkoutCals('');
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.container}>
      <ScrollView>
        <Text style={styles.header}>Track Your Day</Text>

        {/* Water Tracker */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>💧 Water Tracker</Text>
          <TouchableOpacity style={styles.waterBtn} onPress={addWater}>
             <MaterialCommunityIcons name="plus" size={24} color="#FFF" />
             <Text style={styles.btnText}>Add 1 Glass</Text>
          </TouchableOpacity>
        </View>

        {/* Meal Tracker */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🥗 Add Meal</Text>
          <TextInput placeholder="Food Name (e.g., Salad)" placeholderTextColor="#666" style={styles.input} value={mealName} onChangeText={setMealName} />
          <TextInput placeholder="Calories" placeholderTextColor="#666" style={styles.input} keyboardType="numeric" value={mealCals} onChangeText={setMealCals} />
          <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#FF4C4C' }]} onPress={handleAddMeal}>
            <Text style={styles.btnText}>Log Meal</Text>
          </TouchableOpacity>
        </View>

        {/* Workout Tracker */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🏋️‍♀️ Add Workout</Text>
          <TextInput placeholder="Type (e.g., Running)" placeholderTextColor="#666" style={styles.input} value={workoutType} onChangeText={setWorkoutType} />
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <TextInput placeholder="Duration (min)" placeholderTextColor="#666" style={[styles.input, { flex: 1 }]} keyboardType="numeric" value={workoutDuration} onChangeText={setWorkoutDuration} />
            <TextInput placeholder="Burned (kcal)" placeholderTextColor="#666" style={[styles.input, { flex: 1 }]} keyboardType="numeric" value={workoutCals} onChangeText={setWorkoutCals} />
          </View>
          <TouchableOpacity style={[styles.actionBtn, { backgroundColor: '#00D09C' }]} onPress={handleAddWorkout}>
            <Text style={styles.btnText}>Log Workout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 20 },
  header: { fontSize: 24, fontWeight: 'bold', color: '#FFF', marginVertical: 40 },
  section: { marginBottom: 30, backgroundColor: '#1E1E1E', padding: 15, borderRadius: 12 },
  sectionTitle: { color: '#FFF', fontSize: 18, marginBottom: 15, fontWeight: '600' },
  input: { backgroundColor: '#2C2C2C', color: '#FFF', padding: 12, borderRadius: 8, marginBottom: 10 },
  waterBtn: { backgroundColor: '#4CA1FF', padding: 15, borderRadius: 8, flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  actionBtn: { padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 5 },
  btnText: { color: '#FFF', fontWeight: 'bold', marginLeft: 5 },
});