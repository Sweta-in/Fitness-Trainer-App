import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Checkbox } from './ui/checkbox';
import { Slider } from './ui/slider';
import { User, ArrowLeft, Camera, Heart, Activity, Utensils, Dumbbell, Moon } from 'lucide-react';
import exampleImage from 'figma:asset/a137eef312b3bb72b850c07eb063aee8c9588a28.png';

interface UserProfileProps {
  user: any;
  onUpdateUser: (userData: any) => void;
  onBack: () => void;
}

export function UserProfile({ user, onUpdateUser, onBack }: UserProfileProps) {
  const [formData, setFormData] = useState({
    name: user?.name || '',
    age: user?.age || '',
    gender: user?.gender || '',
    heightUnit: user?.heightUnit || 'cm',
    heightCm: user?.heightCm || '',
    heightFt: user?.heightFt || '',
    heightIn: user?.heightIn || '',
    weight: user?.weight || '',
    bodyFat: user?.bodyFat || '',
    bodyType: user?.bodyType || '',
    fitnessGoals: user?.fitnessGoals || [],
    otherGoal: user?.otherGoal || '',
    dietType: user?.dietType || '',
    foodLikes: user?.foodLikes || '',
    foodDislikes: user?.foodDislikes || '',
    mealFrequency: user?.mealFrequency || '3',
    activityLevel: user?.activityLevel || '',
    workoutExperience: user?.workoutExperience || '',
    preferredWorkoutTypes: user?.preferredWorkoutTypes || [],
    availableEquipment: user?.availableEquipment || '',
    workoutDuration: user?.workoutDuration || '',
    sleepHours: user?.sleepHours || '',
    workType: user?.workType || '',
    stressLevel: user?.stressLevel || [5],
    medicalConditions: user?.medicalConditions || [],
    allergies: user?.allergies || '',
    emergencyContact: user?.emergencyContact || ''
  });

  const [newCondition, setNewCondition] = useState('');

  const medicalConditionOptions = [
    'Diabetes Type 1',
    'Diabetes Type 2',
    'Hypertension',
    'Heart Disease',
    'Asthma',
    'Arthritis',
    'Pregnancy',
    'Menstruation',
    'Recent Injury',
    'High Cholesterol',
    'Thyroid Issues'
  ];

  const fitnessGoalOptions = [
    'Lose weight / Burn fat',
    'Build muscle / Gain weight',
    'Maintain current shape',
    'Improve endurance',
    'Improve flexibility',
    'Improve strength'
  ];

  const workoutTypeOptions = [
    'Gym',
    'Home',
    'Yoga',
    'Cardio',
    'Strength',
    'Sports'
  ];

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleArrayItem = (field: string, item: string) => {
    setFormData(prev => {
      const array = prev[field] as string[];
      if (array.includes(item)) {
        return { ...prev, [field]: array.filter(i => i !== item) };
      } else {
        return { ...prev, [field]: [...array, item] };
      }
    });
  };

  const addMedicalCondition = (condition: string) => {
    if (condition && !formData.medicalConditions.includes(condition)) {
      setFormData(prev => ({
        ...prev,
        medicalConditions: [...prev.medicalConditions, condition]
      }));
      setNewCondition('');
    }
  };

  const removeMedicalCondition = (condition: string) => {
    setFormData(prev => ({
      ...prev,
      medicalConditions: prev.medicalConditions.filter((c: string) => c !== condition)
    }));
  };

  const handleSave = () => {
    onUpdateUser(formData);
    onBack();
  };

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-no-repeat relative"
      style={{ backgroundImage: `url(${exampleImage})` }}
    >
      {/* Glass overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
      
      {/* Main container */}
      <div className="relative z-10 p-6 max-w-6xl mx-auto">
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
                <h1 className="text-white text-3xl">User Profile</h1>
                <p className="text-white/70">Complete your profile for personalized recommendations</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Profile Picture Section */}
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6">
              <h3 className="text-white mb-4">Profile Picture</h3>
              <div className="flex flex-col items-center space-y-4">
                <Avatar className="w-32 h-32 border-2 border-white/30">
                  <AvatarImage src="/placeholder-avatar.jpg" />
                  <AvatarFallback className="bg-gradient-to-br from-teal-500 to-violet-600 text-white text-2xl">
                    {formData.name.split(' ').map(n => n[0]).join('').toUpperCase() || 'U'}
                  </AvatarFallback>
                </Avatar>
                <Button className="bg-white/10 hover:bg-white/20 border border-white/30 text-white backdrop-blur-xl">
                  <Camera className="w-4 h-4 mr-2" />
                  Change Photo
                </Button>
              </div>
            </div>

            {/* Basic Information */}
            <div className="lg:col-span-2 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6">
              <h3 className="text-white mb-6">Basic Information</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="text-white/90 mb-2 block">Full Name</Label>
                  <Input
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Enter your full name"
                    className="bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
                  />
                </div>
                
                <div>
                  <Label className="text-white/90 mb-2 block">Age</Label>
                  <Input
                    type="number"
                    value={formData.age}
                    onChange={(e) => handleInputChange('age', e.target.value)}
                    placeholder="Enter your age"
                    className="bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
                  />
                </div>

                <div>
                  <Label className="text-white/90 mb-2 block">Gender</Label>
                  <Select value={formData.gender} onValueChange={(value) => handleInputChange('gender', value)}>
                    <SelectTrigger className="bg-white/10 border border-white/30 text-white backdrop-blur-xl">
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-900 border border-white/30 text-white">
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                      <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-white/90 mb-2 block">Height Unit</Label>
                  <Select value={formData.heightUnit} onValueChange={(value) => handleInputChange('heightUnit', value)}>
                    <SelectTrigger className="bg-white/10 border border-white/30 text-white backdrop-blur-xl">
                      <SelectValue placeholder="Select unit" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-900 border border-white/30 text-white">
                      <SelectItem value="cm">Centimeters (cm)</SelectItem>
                      <SelectItem value="ft">Feet & Inches (ft/in)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {formData.heightUnit === 'cm' ? (
                  <div>
                    <Label className="text-white/90 mb-2 block">Height (cm)</Label>
                    <Input
                      type="number"
                      value={formData.heightCm}
                      onChange={(e) => handleInputChange('heightCm', e.target.value)}
                      placeholder="Enter height in cm"
                      className="bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
                    />
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label className="text-white/90 mb-2 block">Feet</Label>
                      <Input
                        type="number"
                        value={formData.heightFt}
                        onChange={(e) => handleInputChange('heightFt', e.target.value)}
                        placeholder="ft"
                        className="bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
                      />
                    </div>
                    <div>
                      <Label className="text-white/90 mb-2 block">Inches</Label>
                      <Input
                        type="number"
                        value={formData.heightIn}
                        onChange={(e) => handleInputChange('heightIn', e.target.value)}
                        placeholder="in"
                        className="bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <Label className="text-white/90 mb-2 block">Weight (kg)</Label>
                  <Input
                    type="number"
                    value={formData.weight}
                    onChange={(e) => handleInputChange('weight', e.target.value)}
                    placeholder="Enter your weight"
                    className="bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
                  />
                </div>

                <div>
                  <Label className="text-white/90 mb-2 block">Body Fat % (Optional)</Label>
                  <Input
                    type="number"
                    value={formData.bodyFat}
                    onChange={(e) => handleInputChange('bodyFat', e.target.value)}
                    placeholder="Enter body fat percentage"
                    className="bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
                  />
                </div>

                <div>
                  <Label className="text-white/90 mb-2 block">Body Type</Label>
                  <Select value={formData.bodyType} onValueChange={(value) => handleInputChange('bodyType', value)}>
                    <SelectTrigger className="bg-white/10 border border-white/30 text-white backdrop-blur-xl">
                      <SelectValue placeholder="Select body type" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-900 border border-white/30 text-white">
                      <SelectItem value="ectomorph">Ectomorph (Lean, slim build)</SelectItem>
                      <SelectItem value="mesomorph">Mesomorph (Athletic, muscular build)</SelectItem>
                      <SelectItem value="endomorph">Endomorph (Larger, rounder build)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>

          {/* Fitness Goals & Preferences */}
          <div className="mt-6 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6">
            <div className="flex items-center gap-3 mb-6">
              <Activity className="w-6 h-6 text-teal-400" />
              <h3 className="text-white">Fitness Goals & Preferences</h3>
            </div>
            
            <div className="space-y-6">
              <div>
                <Label className="text-white/90 mb-3 block">Fitness Goals (Select all that apply)</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {fitnessGoalOptions.map((goal) => (
                    <div key={goal} className="flex items-center space-x-2">
                      <Checkbox
                        id={goal}
                        checked={formData.fitnessGoals.includes(goal)}
                        onCheckedChange={() => toggleArrayItem('fitnessGoals', goal)}
                        className="border-white/30 data-[state=checked]:bg-teal-500 data-[state=checked]:border-teal-500"
                      />
                      <label
                        htmlFor={goal}
                        className="text-white/80 text-sm cursor-pointer"
                      >
                        {goal}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-white/90 mb-2 block">Other Goals (Optional)</Label>
                <Input
                  value={formData.otherGoal}
                  onChange={(e) => handleInputChange('otherGoal', e.target.value)}
                  placeholder="Describe any other fitness goals..."
                  className="bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
                />
              </div>

              <div>
                <Label className="text-white/90 mb-2 block">Current Activity Level</Label>
                <Select value={formData.activityLevel} onValueChange={(value) => handleInputChange('activityLevel', value)}>
                  <SelectTrigger className="bg-white/10 border border-white/30 text-white backdrop-blur-xl">
                    <SelectValue placeholder="Select activity level" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-900 border border-white/30 text-white">
                    <SelectItem value="sedentary">Sedentary (little exercise)</SelectItem>
                    <SelectItem value="lightly-active">Lightly active (1–2 days/week)</SelectItem>
                    <SelectItem value="moderately-active">Moderately active (3–5 days/week)</SelectItem>
                    <SelectItem value="very-active">Very active (6–7 days/week)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-white/90 mb-2 block">Workout Experience</Label>
                <Select value={formData.workoutExperience} onValueChange={(value) => handleInputChange('workoutExperience', value)}>
                  <SelectTrigger className="bg-white/10 border border-white/30 text-white backdrop-blur-xl">
                    <SelectValue placeholder="Select your experience level" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-900 border border-white/30 text-white">
                    <SelectItem value="beginner">Beginner</SelectItem>
                    <SelectItem value="intermediate">Intermediate</SelectItem>
                    <SelectItem value="advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Nutrition & Diet Preferences */}
          <div className="mt-6 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6">
            <div className="flex items-center gap-3 mb-6">
              <Utensils className="w-6 h-6 text-violet-400" />
              <h3 className="text-white">Nutrition & Diet Preferences</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="text-white/90 mb-2 block">Diet Type</Label>
                <Select value={formData.dietType} onValueChange={(value) => handleInputChange('dietType', value)}>
                  <SelectTrigger className="bg-white/10 border border-white/30 text-white backdrop-blur-xl">
                    <SelectValue placeholder="Select diet type" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-900 border border-white/30 text-white">
                    <SelectItem value="vegetarian">Vegetarian</SelectItem>
                    <SelectItem value="non-vegetarian">Non-Vegetarian</SelectItem>
                    <SelectItem value="vegan">Vegan</SelectItem>
                    <SelectItem value="keto">Keto</SelectItem>
                    <SelectItem value="paleo">Paleo</SelectItem>
                    <SelectItem value="custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-white/90 mb-2 block">Meal Frequency (meals per day)</Label>
                <Select value={formData.mealFrequency} onValueChange={(value) => handleInputChange('mealFrequency', value)}>
                  <SelectTrigger className="bg-white/10 border border-white/30 text-white backdrop-blur-xl">
                    <SelectValue placeholder="Select frequency" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-900 border border-white/30 text-white">
                    <SelectItem value="2">2 meals per day</SelectItem>
                    <SelectItem value="3">3 meals per day</SelectItem>
                    <SelectItem value="4">4 meals per day</SelectItem>
                    <SelectItem value="5">5 meals per day</SelectItem>
                    <SelectItem value="6">6 meals per day</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-white/90 mb-2 block">Foods You Like</Label>
                <Textarea
                  value={formData.foodLikes}
                  onChange={(e) => handleInputChange('foodLikes', e.target.value)}
                  placeholder="List foods you enjoy..."
                  className="bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
                  rows={3}
                />
              </div>

              <div>
                <Label className="text-white/90 mb-2 block">Foods You Dislike</Label>
                <Textarea
                  value={formData.foodDislikes}
                  onChange={(e) => handleInputChange('foodDislikes', e.target.value)}
                  placeholder="List foods you avoid..."
                  className="bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
                  rows={3}
                />
              </div>
            </div>
          </div>

          {/* Workout Details */}
          <div className="mt-6 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6">
            <div className="flex items-center gap-3 mb-6">
              <Dumbbell className="w-6 h-6 text-indigo-400" />
              <h3 className="text-white">Workout Details</h3>
            </div>
            
            <div className="space-y-6">
              <div>
                <Label className="text-white/90 mb-3 block">Preferred Workout Types (Select all that apply)</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {workoutTypeOptions.map((type) => (
                    <div key={type} className="flex items-center space-x-2">
                      <Checkbox
                        id={type}
                        checked={formData.preferredWorkoutTypes.includes(type)}
                        onCheckedChange={() => toggleArrayItem('preferredWorkoutTypes', type)}
                        className="border-white/30 data-[state=checked]:bg-indigo-500 data-[state=checked]:border-indigo-500"
                      />
                      <label
                        htmlFor={type}
                        className="text-white/80 text-sm cursor-pointer"
                      >
                        {type}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="text-white/90 mb-2 block">Available Equipment (if any)</Label>
                  <Textarea
                    value={formData.availableEquipment}
                    onChange={(e) => handleInputChange('availableEquipment', e.target.value)}
                    placeholder="e.g., Dumbbells, resistance bands, yoga mat..."
                    className="bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
                    rows={3}
                  />
                </div>

                <div>
                  <Label className="text-white/90 mb-2 block">Workout Duration Available Per Day</Label>
                  <Select value={formData.workoutDuration} onValueChange={(value) => handleInputChange('workoutDuration', value)}>
                    <SelectTrigger className="bg-white/10 border border-white/30 text-white backdrop-blur-xl">
                      <SelectValue placeholder="Select duration" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-900 border border-white/30 text-white">
                      <SelectItem value="15-30">15-30 minutes</SelectItem>
                      <SelectItem value="30-45">30-45 minutes</SelectItem>
                      <SelectItem value="45-60">45-60 minutes</SelectItem>
                      <SelectItem value="60-90">60-90 minutes</SelectItem>
                      <SelectItem value="90+">90+ minutes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          </div>

          {/* Daily Routine & Lifestyle */}
          <div className="mt-6 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6">
            <div className="flex items-center gap-3 mb-6">
              <Moon className="w-6 h-6 text-blue-400" />
              <h3 className="text-white">Daily Routine & Lifestyle</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="text-white/90 mb-2 block">Average Hours of Sleep</Label>
                <Select value={formData.sleepHours} onValueChange={(value) => handleInputChange('sleepHours', value)}>
                  <SelectTrigger className="bg-white/10 border border-white/30 text-white backdrop-blur-xl">
                    <SelectValue placeholder="Select sleep hours" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-900 border border-white/30 text-white">
                    <SelectItem value="less-than-5">Less than 5 hours</SelectItem>
                    <SelectItem value="5-6">5-6 hours</SelectItem>
                    <SelectItem value="6-7">6-7 hours</SelectItem>
                    <SelectItem value="7-8">7-8 hours</SelectItem>
                    <SelectItem value="8-9">8-9 hours</SelectItem>
                    <SelectItem value="more-than-9">More than 9 hours</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label className="text-white/90 mb-2 block">Work Type</Label>
                <Select value={formData.workType} onValueChange={(value) => handleInputChange('workType', value)}>
                  <SelectTrigger className="bg-white/10 border border-white/30 text-white backdrop-blur-xl">
                    <SelectValue placeholder="Select work type" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-900 border border-white/30 text-white">
                    <SelectItem value="desk-job">Desk Job</SelectItem>
                    <SelectItem value="field-job">Field Job</SelectItem>
                    <SelectItem value="mixed">Mixed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="md:col-span-2">
                <Label className="text-white/90 mb-2 block">
                  Stress Level: {formData.stressLevel[0]}/10
                </Label>
                <Slider
                  value={formData.stressLevel}
                  onValueChange={(value) => handleInputChange('stressLevel', value)}
                  min={1}
                  max={10}
                  step={1}
                  className="mt-4"
                />
                <div className="flex justify-between text-white/50 text-xs mt-2">
                  <span>Low Stress</span>
                  <span>High Stress</span>
                </div>
              </div>
            </div>
          </div>

          {/* Medical Information */}
          <div className="mt-6 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6">
            <div className="flex items-center gap-3 mb-6">
              <Heart className="w-6 h-6 text-red-400" />
              <h3 className="text-white">Medical Information</h3>
            </div>
            
            <div className="space-y-6">
              <div>
                <Label className="text-white/90 mb-3 block">Medical Conditions</Label>
                <div className="flex gap-3 mb-4">
                  <Select value={newCondition} onValueChange={setNewCondition}>
                    <SelectTrigger className="flex-1 bg-white/10 border border-white/30 text-white backdrop-blur-xl">
                      <SelectValue placeholder="Select a medical condition" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-900 border border-white/30 text-white">
                      {medicalConditionOptions.map(condition => (
                        <SelectItem key={condition} value={condition}>
                          {condition}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button 
                    onClick={() => addMedicalCondition(newCondition)} 
                    disabled={!newCondition}
                    className="bg-teal-500 hover:bg-teal-600 text-white border-0"
                  >
                    Add
                  </Button>
                </div>
                
                {formData.medicalConditions.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {formData.medicalConditions.map((condition: string, index: number) => (
                      <Badge 
                        key={index} 
                        className="bg-white/20 text-white border border-white/30 cursor-pointer hover:bg-white/30"
                        onClick={() => removeMedicalCondition(condition)}
                      >
                        {condition} ×
                      </Badge>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <Label className="text-white/90 mb-2 block">Food Allergies & Dietary Restrictions</Label>
                <Textarea
                  value={formData.allergies}
                  onChange={(e) => handleInputChange('allergies', e.target.value)}
                  placeholder="List any food allergies, intolerances, or dietary restrictions"
                  className="bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
                />
              </div>

              <div>
                <Label className="text-white/90 mb-2 block">Emergency Contact</Label>
                <Input
                  value={formData.emergencyContact}
                  onChange={(e) => handleInputChange('emergencyContact', e.target.value)}
                  placeholder="Emergency contact name and phone number"
                  className="bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-4 mt-8">
            <Button 
              variant="outline" 
              onClick={onBack}
              className="bg-white/10 hover:bg-white/20 border border-white/30 text-white backdrop-blur-xl"
            >
              Cancel
            </Button>
            <Button 
              onClick={handleSave}
              className="bg-gradient-to-r from-teal-500 to-violet-600 hover:from-teal-600 hover:to-violet-700 text-white border-0"
            >
              Save Profile
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
