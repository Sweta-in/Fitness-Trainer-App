import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { 
  Utensils, 
  Dumbbell, 
  Clock, 
  Flame, 
  Play,
  CheckCircle,
  AlertTriangle,
  ArrowLeft
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import exampleImage from 'figma:asset/a137eef312b3bb72b850c07eb063aee8c9588a28.png';

interface MealWorkoutPlannerProps {
  user: any;
  onBack: () => void;
}

export function MealWorkoutPlanner({ user, onBack }: MealWorkoutPlannerProps) {
  const [completedMeals, setCompletedMeals] = useState<string[]>([]);
  const [completedWorkouts, setCompletedWorkouts] = useState<string[]>([]);

  // Generate meal plan based on user profile
  const generateMealPlan = () => {
    const baseMeals = {
      'weight-loss': {
        breakfast: { name: 'Greek Yogurt Parfait', calories: 280, protein: 20, carbs: 25, fat: 8 },
        snack1: { name: 'Apple with Almond Butter', calories: 190, protein: 6, carbs: 20, fat: 12 },
        lunch: { name: 'Grilled Chicken Salad', calories: 350, protein: 35, carbs: 15, fat: 18 },
        snack2: { name: 'Protein Smoothie', calories: 180, protein: 25, carbs: 12, fat: 4 },
        dinner: { name: 'Baked Salmon with Vegetables', calories: 420, protein: 40, carbs: 20, fat: 22 }
      },
      'muscle-gain': {
        breakfast: { name: 'Protein Pancakes', calories: 450, protein: 30, carbs: 40, fat: 18 },
        snack1: { name: 'Protein Bar & Banana', calories: 320, protein: 20, carbs: 35, fat: 12 },
        lunch: { name: 'Chicken Rice Bowl', calories: 580, protein: 45, carbs: 65, fat: 15 },
        snack2: { name: 'Greek Yogurt with Granola', calories: 280, protein: 18, carbs: 30, fat: 10 },
        dinner: { name: 'Steak with Sweet Potato', calories: 650, protein: 50, carbs: 45, fat: 28 }
      }
    };

    const goalMeals = baseMeals[user?.currentGoal as keyof typeof baseMeals] || baseMeals['weight-loss'];
    
    let adjustedMeals = { ...goalMeals };
    
    if (user?.medicalConditions?.includes('Diabetes Type 2')) {
      Object.keys(adjustedMeals).forEach(meal => {
        adjustedMeals[meal as keyof typeof adjustedMeals].carbs *= 0.7;
      });
    }
    
    if (user?.medicalConditions?.includes('Pregnancy')) {
      adjustedMeals.snack2 = { name: 'Prenatal Smoothie', calories: 250, protein: 15, carbs: 30, fat: 8 };
    }

    return adjustedMeals;
  };

  const generateWorkoutPlan = () => {
    const baseWorkouts = {
      'weight-loss': [
        { name: 'HIIT Cardio', duration: 25, calories: 300, difficulty: 'Moderate', type: 'Cardio' },
        { name: 'Full Body Circuit', duration: 40, calories: 350, difficulty: 'Moderate', type: 'Strength' },
        { name: 'Yoga Flow', duration: 30, calories: 150, difficulty: 'Easy', type: 'Flexibility' }
      ],
      'muscle-gain': [
        { name: 'Upper Body Strength', duration: 60, calories: 400, difficulty: 'Hard', type: 'Strength' },
        { name: 'Lower Body Power', duration: 55, calories: 380, difficulty: 'Hard', type: 'Strength' },
        { name: 'Core & Stability', duration: 30, calories: 200, difficulty: 'Moderate', type: 'Core' }
      ]
    };

    let workouts = baseWorkouts[user?.currentGoal as keyof typeof baseWorkouts] || baseWorkouts['weight-loss'];
    
    if (user?.medicalConditions?.includes('Pregnancy')) {
      workouts = [
        { name: 'Prenatal Yoga', duration: 30, calories: 120, difficulty: 'Easy', type: 'Flexibility' },
        { name: 'Low Impact Cardio', duration: 20, calories: 150, difficulty: 'Easy', type: 'Cardio' },
        { name: 'Strength Training (Modified)', duration: 35, calories: 200, difficulty: 'Easy', type: 'Strength' }
      ];
    }
    
    if (user?.medicalConditions?.includes('Arthritis')) {
      workouts = workouts.map(workout => ({
        ...workout,
        difficulty: 'Easy',
        duration: Math.max(20, workout.duration - 10)
      }));
    }

    return workouts;
  };

  const mealPlan = generateMealPlan();
  const workoutPlan = generateWorkoutPlan();

  const toggleMealComplete = (mealId: string) => {
    setCompletedMeals(prev => 
      prev.includes(mealId) 
        ? prev.filter(id => id !== mealId)
        : [...prev, mealId]
    );
  };

  const toggleWorkoutComplete = (workoutId: string) => {
    setCompletedWorkouts(prev => 
      prev.includes(workoutId)
        ? prev.filter(id => id !== workoutId)
        : [...prev, workoutId]
    );
  };

  const totalCalories = Object.values(mealPlan).reduce((sum, meal) => sum + meal.calories, 0);
  const completedCalories = Object.entries(mealPlan)
    .filter(([key]) => completedMeals.includes(key))
    .reduce((sum, [, meal]) => sum + meal.calories, 0);

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-no-repeat relative"
      style={{ backgroundImage: `url(${exampleImage})` }}
    >
      {/* Glass overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
      
      {/* Main container */}
      <div className="relative z-10 p-6 max-w-7xl mx-auto">
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 p-8 shadow-2xl">
          
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <Button 
                onClick={onBack}
                className="bg-white/10 hover:bg-white/20 border border-white/30 text-white backdrop-blur-xl"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className="text-white text-3xl font-medium">Meal & Workout Planner</h1>
                <p className="text-white/70">
                  Personalized plan for {user?.currentGoal?.replace('-', ' ') || 'your goals'}
                </p>
              </div>
            </div>
          </div>

          {/* Daily Progress */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-green-500/20 rounded-full">
                  <Utensils className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <p className="text-white text-2xl">{completedCalories}/{totalCalories}</p>
                  <p className="text-white/70 text-sm">Calories Today</p>
                </div>
              </div>
              <Progress value={(completedCalories / totalCalories) * 100} className="bg-white/20" />
            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-blue-500/20 rounded-full">
                  <Dumbbell className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-white text-2xl">{completedWorkouts.length}/{workoutPlan.length}</p>
                  <p className="text-white/70 text-sm">Workouts Complete</p>
                </div>
              </div>
              <Progress value={(completedWorkouts.length / workoutPlan.length) * 100} className="bg-white/20" />
            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-purple-500/20 rounded-full">
                  <Flame className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <p className="text-white text-2xl">
                    {workoutPlan.filter(w => completedWorkouts.includes(w.name)).reduce((sum, w) => sum + w.calories, 0)}
                  </p>
                  <p className="text-white/70 text-sm">Calories Burned</p>
                </div>
              </div>
            </div>
          </div>

          {/* Medical Alerts */}
          {user?.medicalConditions?.length > 0 && (
            <div className="bg-amber-500/20 backdrop-blur-xl rounded-2xl border border-amber-400/30 p-6 mb-8">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-400 mt-0.5" />
                <div>
                  <h4 className="text-amber-300 font-medium mb-2">Medical Adjustments Applied</h4>
                  <p className="text-amber-200 text-sm">
                    Your plan has been customized for: {user.medicalConditions.join(', ')}
                  </p>
                </div>
              </div>
            </div>
          )}

          <Tabs defaultValue="meals" className="w-full">
            <TabsList className="bg-white/10 backdrop-blur-xl border border-white/20 mb-8">
              <TabsTrigger value="meals" className="text-white data-[state=active]:bg-white/20">Meal Plan</TabsTrigger>
              <TabsTrigger value="workouts" className="text-white data-[state=active]:bg-white/20">Workout Plan</TabsTrigger>
            </TabsList>

            <TabsContent value="meals">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {Object.entries(mealPlan).map(([mealType, meal]) => {
                  const isCompleted = completedMeals.includes(mealType);
                  
                  return (
                    <div key={mealType} className={`bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6 ${isCompleted ? 'ring-2 ring-green-400' : ''}`}>
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-white font-medium capitalize">
                            {mealType.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                          </h3>
                          <p className="text-white/70 text-sm">{meal.name}</p>
                        </div>
                        <Button
                          variant={isCompleted ? "default" : "outline"}
                          size="sm"
                          onClick={() => toggleMealComplete(mealType)}
                          className={isCompleted ? "bg-green-500 hover:bg-green-600 text-white border-0" : "bg-white/10 hover:bg-white/20 border border-white/30 text-white backdrop-blur-xl"}
                        >
                          {isCompleted ? <CheckCircle className="w-4 h-4 mr-2" /> : <Clock className="w-4 h-4 mr-2" />}
                          {isCompleted ? 'Done' : 'Mark Done'}
                        </Button>
                      </div>
                      
                      <div className="flex justify-center mb-4">
                        <ImageWithFallback
                          src="https://images.unsplash.com/photo-1641301547846-2cf73f58fdca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwbWVhbCUyMG51dHJpdGlvbiUyMGZvb2R8ZW58MXx8fHwxNzU3MjIzNjM3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                          alt={meal.name}
                          className="w-full h-32 object-cover rounded-lg"
                        />
                      </div>
                      
                      <div className="grid grid-cols-4 gap-2 text-center">
                        <div className="p-2 bg-white/10 rounded backdrop-blur-xl">
                          <p className="text-xs text-white/70">Calories</p>
                          <p className="text-white font-medium">{meal.calories}</p>
                        </div>
                        <div className="p-2 bg-white/10 rounded backdrop-blur-xl">
                          <p className="text-xs text-white/70">Protein</p>
                          <p className="text-white font-medium">{meal.protein}g</p>
                        </div>
                        <div className="p-2 bg-white/10 rounded backdrop-blur-xl">
                          <p className="text-xs text-white/70">Carbs</p>
                          <p className="text-white font-medium">{Math.round(meal.carbs)}g</p>
                        </div>
                        <div className="p-2 bg-white/10 rounded backdrop-blur-xl">
                          <p className="text-xs text-white/70">Fat</p>
                          <p className="text-white font-medium">{Math.round(meal.fat)}g</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </TabsContent>

            <TabsContent value="workouts">
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {workoutPlan.map((workout, index) => {
                  const isCompleted = completedWorkouts.includes(workout.name);
                  
                  return (
                    <div key={index} className={`bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6 ${isCompleted ? 'ring-2 ring-blue-400' : ''}`}>
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-white font-medium">{workout.name}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge className="bg-white/20 text-white border border-white/30">{workout.type}</Badge>
                            <Badge className="bg-white/20 text-white border border-white/30">{workout.difficulty}</Badge>
                          </div>
                        </div>
                        <Button
                          variant={isCompleted ? "default" : "outline"}
                          size="sm"
                          onClick={() => toggleWorkoutComplete(workout.name)}
                          className={isCompleted ? "bg-blue-500 hover:bg-blue-600 text-white border-0" : "bg-white/10 hover:bg-white/20 border border-white/30 text-white backdrop-blur-xl"}
                        >
                          {isCompleted ? <CheckCircle className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                          {isCompleted ? 'Done' : 'Start'}
                        </Button>
                      </div>
                      
                      <div className="flex justify-center mb-4">
                        <ImageWithFallback
                          src="https://images.unsplash.com/photo-1654613412232-10aaf36df8a6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwcG9zdHVyZSUyMGV4ZXJjaXNlJTIwZm9ybXxlbnwxfHx8fDE3NTcyMjM2NDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                          alt={workout.name}
                          className="w-full h-32 object-cover rounded-lg"
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3 text-center">
                        <div className="p-2 bg-white/10 rounded backdrop-blur-xl">
                          <div className="flex items-center justify-center gap-1 text-white/70 mb-1">
                            <Clock className="w-3 h-3" />
                            <span className="text-xs">Duration</span>
                          </div>
                          <p className="text-white font-medium">{workout.duration} min</p>
                        </div>
                        <div className="p-2 bg-white/10 rounded backdrop-blur-xl">
                          <div className="flex items-center justify-center gap-1 text-white/70 mb-1">
                            <Flame className="w-3 h-3" />
                            <span className="text-xs">Calories</span>
                          </div>
                          <p className="text-white font-medium">{workout.calories}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}