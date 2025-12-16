import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useFitness } from '../context/FitnessContext';

export default function ProfileScreen() {
  const { goals, updateGoals } = useFitness();
  const [calGoal, setCalGoal] = useState(goals.calorieGoal.toString());
  const [waterGoal, setWaterGoal] = useState(goals.waterGoal.toString());

  const handleSave = () => {
    updateGoals({ calorieGoal: parseInt(calGoal), waterGoal: parseInt(waterGoal) });
    Alert.alert("Success", "Goals updated successfully!");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Your Goals</Text>
      
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Daily Calorie Goal</Text>
        <TextInput style={styles.input} keyboardType="numeric" value={calGoal} onChangeText={setCalGoal} />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Daily Water Goal (Glasses)</Text>
        <TextInput style={styles.input} keyboardType="numeric" value={waterGoal} onChangeText={setWaterGoal} />
      </View>

      <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
        <Text style={styles.btnText}>Save Goals</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 20, justifyContent: 'center' },
  header: { fontSize: 28, fontWeight: 'bold', color: '#FFF', marginBottom: 30, textAlign: 'center' },
  inputGroup: { marginBottom: 20 },
  label: { color: '#888', marginBottom: 8, marginLeft: 5 },
  input: { backgroundColor: '#1E1E1E', color: '#FFF', padding: 15, borderRadius: 10, fontSize: 16 },
  saveBtn: { backgroundColor: '#00D09C', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 20 },
  btnText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
});