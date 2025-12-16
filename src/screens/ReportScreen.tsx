import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { useFitness } from '../context/FitnessContext';

export default function ReportScreen() {
  const { history } = useFitness();

  const labels = history.map(d => d.date.split(' ')[0]);
  const data = history.map(d => d.caloriesBurned);

  const chartData = {
    labels: labels.length > 0 ? labels : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    datasets: [{ data: data.length > 0 ? data : [0, 0, 0, 0, 0, 0, 0] }]
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Weekly Progress</Text>
      <Text style={styles.subHeader}>Calories Burned (Last 7 Days)</Text>

      <LineChart
        data={chartData}
        width={Dimensions.get("window").width - 40}
        height={220}
        yAxisLabel=""
        yAxisSuffix="kcal"
        chartConfig={{
          backgroundColor: "#1E1E1E",
          backgroundGradientFrom: "#1E1E1E",
          backgroundGradientTo: "#1E1E1E",
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(0, 208, 156, ${opacity})`,
          labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
          style: { borderRadius: 16 },
          propsForDots: { r: "6", strokeWidth: "2", stroke: "#00D09C" }
        }}
        bezier
        style={{ marginVertical: 8, borderRadius: 16 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 20, alignItems: 'center', justifyContent: 'center' },
  header: { fontSize: 24, fontWeight: 'bold', color: '#FFF', marginBottom: 10 },
  subHeader: { color: '#888', marginBottom: 20 },
});