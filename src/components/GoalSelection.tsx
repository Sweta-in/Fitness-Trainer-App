import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { 
  Target, 
  TrendingUp, 
  Heart, 
  Zap, 
  Shield, 
  Trophy,
  Weight,
  ArrowLeft
} from 'lucide-react';
import exampleImage from 'figma:asset/a137eef312b3bb72b850c07eb063aee8c9588a28.png';

interface GoalSelectionProps {
  user: any;
  onUpdateUser: (userData: any) => void;
  onBack: () => void;
}

const fitnessGoals = [
  {
    id: 'weight-loss',
    title: 'Weight Loss',
    description: 'Burn fat and achieve a healthier weight',
    icon: TrendingUp,
    color: 'text-red-400',
    features: ['Caloric deficit plans', 'Fat-burning workouts', 'Metabolism boosting meals']
  },
  {
    id: 'muscle-gain',
    title: 'Muscle Building',
    description: 'Build lean muscle mass and strength',
    icon: Trophy,
    color: 'text-blue-400',
    features: ['Strength training routines', 'High-protein meal plans', 'Recovery optimization']
  },
  {
    id: 'endurance',
    title: 'Endurance Training',
    description: 'Improve cardiovascular fitness and stamina',
    icon: Heart,
    color: 'text-green-400',
    features: ['Cardio progression plans', 'Energy-sustaining nutrition', 'Recovery protocols']
  },
  {
    id: 'general-fitness',
    title: 'General Fitness',
    description: 'Overall health and wellness improvement',
    icon: Zap,
    color: 'text-purple-400',
    features: ['Balanced workout routines', 'Nutritious meal plans', 'Lifestyle optimization']
  },
  {
    id: 'rehabilitation',
    title: 'Rehabilitation',
    description: 'Recovery from injury or medical condition',
    icon: Shield,
    color: 'text-orange-400',
    features: ['Low-impact exercises', 'Anti-inflammatory nutrition', 'Progressive recovery']
  },
  {
    id: 'maintenance',
    title: 'Maintenance',
    description: 'Maintain current fitness level',
    icon: Weight,
    color: 'text-indigo-400',
    features: ['Consistent routines', 'Balanced nutrition', 'Long-term sustainability']
  }
];

export function GoalSelection({ user, onUpdateUser, onBack }: GoalSelectionProps) {
  const [selectedGoal, setSelectedGoal] = useState(user?.currentGoal || '');
  const [targetWeight, setTargetWeight] = useState(user?.targetWeight || '');
  const [timeframe, setTimeframe] = useState(user?.timeframe || '');

  const handleGoalSelect = (goalId: string) => {
    setSelectedGoal(goalId);
  };

  const handleSave = () => {
    const goalData = {
      currentGoal: selectedGoal,
      targetWeight,
      timeframe,
      goalStartDate: new Date().toISOString()
    };
    
    onUpdateUser({ ...user, ...goalData });
    onBack();
  };

  const selectedGoalData = fitnessGoals.find(goal => goal.id === selectedGoal);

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
                <h1 className="text-white text-3xl font-medium">Set Your Fitness Goals</h1>
                <p className="text-white/70">Choose your primary fitness objective to get personalized recommendations</p>
              </div>
            </div>
          </div>

          {/* Goal Selection Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {fitnessGoals.map((goal) => {
              const Icon = goal.icon;
              const isSelected = selectedGoal === goal.id;
              
              return (
                <div 
                  key={goal.id}
                  className={`bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6 cursor-pointer transition-all hover:bg-white/20 ${
                    isSelected ? 'ring-2 ring-blue-400 bg-white/20' : ''
                  }`}
                  onClick={() => handleGoalSelect(goal.id)}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-white/20 rounded-full backdrop-blur-xl">
                      <Icon className={`w-6 h-6 ${goal.color}`} />
                    </div>
                    <div>
                      <h3 className="text-white font-medium">{goal.title}</h3>
                      <p className="text-white/70 text-sm">{goal.description}</p>
                    </div>
                  </div>
                  
                  <ul className="space-y-2">
                    {goal.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm text-white/80">
                        <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Goal Details */}
          {selectedGoal && (
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6 mb-6">
              <div className="flex items-center gap-3 mb-6">
                <Target className="w-6 h-6 text-blue-400" />
                <h3 className="text-white font-medium">Goal Details</h3>
                <span className="text-white/70">Customize your {selectedGoalData?.title.toLowerCase()} journey</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Target Weight */}
                {(selectedGoal === 'weight-loss' || selectedGoal === 'muscle-gain') && (
                  <div>
                    <Label className="text-white/90 mb-2 block">Target Weight (kg)</Label>
                    <Input
                      type="number"
                      value={targetWeight}
                      onChange={(e) => setTargetWeight(e.target.value)}
                      placeholder="Enter your target weight"
                      className="bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
                    />
                    {user?.weight && targetWeight && (
                      <p className="text-white/70 text-sm mt-2">
                        {selectedGoal === 'weight-loss' ? 'Loss' : 'Gain'} needed: {Math.abs(parseFloat(targetWeight) - parseFloat(user.weight)).toFixed(1)} kg
                      </p>
                    )}
                  </div>
                )}

                {/* Timeframe */}
                <div>
                  <Label className="text-white/90 mb-3 block">Target Timeframe</Label>
                  <RadioGroup value={timeframe} onValueChange={setTimeframe} className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="1-month" id="1-month" className="border-white/30 text-white" />
                      <Label htmlFor="1-month" className="text-white/90">1 Month</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="3-months" id="3-months" className="border-white/30 text-white" />
                      <Label htmlFor="3-months" className="text-white/90">3 Months</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="6-months" id="6-months" className="border-white/30 text-white" />
                      <Label htmlFor="6-months" className="text-white/90">6 Months</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="1-year" id="1-year" className="border-white/30 text-white" />
                      <Label htmlFor="1-year" className="text-white/90">1 Year</Label>
                    </div>
                  </RadioGroup>
                </div>
              </div>

              {/* Medical Considerations */}
              {user?.medicalConditions?.length > 0 && (
                <div className="mt-6 p-4 bg-yellow-500/20 border border-yellow-400/30 rounded-lg backdrop-blur-xl">
                  <div className="flex items-center gap-2 mb-3">
                    <Shield className="w-5 h-5 text-yellow-400" />
                    <h4 className="text-yellow-300 font-medium">Medical Considerations</h4>
                  </div>
                  <p className="text-yellow-200 text-sm mb-3">
                    Your meal and workout plans will be automatically adjusted for the following conditions:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {user.medicalConditions.map((condition: string, index: number) => (
                      <Badge key={index} className="bg-yellow-400/20 text-yellow-200 border border-yellow-400/30">
                        {condition}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-end gap-4">
            <Button 
              variant="outline" 
              onClick={onBack}
              className="bg-white/10 hover:bg-white/20 border border-white/30 text-white backdrop-blur-xl"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleSave} 
              disabled={!selectedGoal}
              className="bg-blue-500 hover:bg-blue-600 text-white border-0 flex items-center gap-2"
            >
              <Target className="w-4 h-4" />
              Set Goal & Generate Plan
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}