import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { DailyData, UserGoals, Workout, Meal } from '../types';

interface FitnessContextType {
  dailyData: DailyData;
  goals: UserGoals;
  addWater: () => void;
  addWorkout: (workout: Workout) => void;
  addMeal: (meal: Meal) => void;
  updateGoals: (goals: UserGoals) => void;
  history: DailyData[];
}

const FitnessContext = createContext<FitnessContextType | undefined>(undefined);

export const FitnessProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [goals, setGoals] = useState<UserGoals>({ waterGoal: 8, calorieGoal: 2000 });
  const [dailyData, setDailyData] = useState<DailyData>({
    date: new Date().toDateString(),
    waterIntake: 0,
    workouts: [],
    meals: [],
    caloriesConsumed: 0,
    caloriesBurned: 0,
  });
  const [history, setHistory] = useState<DailyData[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    saveData();
  }, [dailyData, goals, history]);

  const loadData = async () => {
    try {
      const storedData = await AsyncStorage.getItem('@fitness_data');
      const storedGoals = await AsyncStorage.getItem('@fitness_goals');
      const storedHistory = await AsyncStorage.getItem('@fitness_history');

      if (storedGoals) setGoals(JSON.parse(storedGoals));
      if (storedHistory) setHistory(JSON.parse(storedHistory));

      if (storedData) {
        const parsedData: DailyData = JSON.parse(storedData);
        const today = new Date().toDateString();

        // Reset at midnight
        if (parsedData.date !== today) {
          // Push old day to history before resetting
          setHistory(prev => [...prev.slice(-6), parsedData]);
          setDailyData({
            date: today,
            waterIntake: 0,
            workouts: [],
            meals: [],
            caloriesConsumed: 0,
            caloriesBurned: 0,
          });
        } else {
          setDailyData(parsedData);
        }
      }
    } catch (e) {
      console.error("Failed to load data", e);
    }
  };

  const saveData = async () => {
    try {
      await AsyncStorage.setItem('@fitness_data', JSON.stringify(dailyData));
      await AsyncStorage.setItem('@fitness_goals', JSON.stringify(goals));
      await AsyncStorage.setItem('@fitness_history', JSON.stringify(history));
    } catch (e) {
      console.error("Failed to save data", e);
    }
  };

  const addWater = () => {
    setDailyData(prev => ({ ...prev, waterIntake: prev.waterIntake + 1 }));
  };

  const addWorkout = (workout: Workout) => {
    setDailyData(prev => ({
      ...prev,
      workouts: [...prev.workouts, workout],
      caloriesBurned: prev.caloriesBurned + workout.calories,
    }));
  };

  const addMeal = (meal: Meal) => {
    setDailyData(prev => ({
      ...prev,
      meals: [...prev.meals, meal],
      caloriesConsumed: prev.caloriesConsumed + meal.calories,
    }));
  };

  const updateGoals = (newGoals: UserGoals) => setGoals(newGoals);

  return (
    <FitnessContext.Provider value={{ dailyData, goals, addWater, addWorkout, addMeal, updateGoals, history }}>
      {children}
    </FitnessContext.Provider>
  );
};

export const useFitness = () => {
  const context = useContext(FitnessContext);
  if (!context) throw new Error("useFitness must be used within a FitnessProvider");
  return context;
};