export type Workout = {
  id: string;
  type: string;
  duration: number; // in minutes
  calories: number;
};

export type Meal = {
  id: string;
  food: string;
  calories: number;
};

export type DailyData = {
  date: string;
  waterIntake: number; // in glasses or ml
  workouts: Workout[];
  meals: Meal[];
  caloriesConsumed: number;
  caloriesBurned: number;
};

export type UserGoals = {
  waterGoal: number;
  calorieGoal: number;
};