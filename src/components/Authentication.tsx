import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Checkbox } from './ui/checkbox';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Slider } from './ui/slider';
import { 
  User, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  UserPlus,
  LogIn,
  Shield,
  Heart,
  Dumbbell,
  Brain,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Activity,
  Utensils,
  Moon
} from 'lucide-react';
import exampleImage from 'figma:asset/a137eef312b3bb72b850c07eb063aee8c9588a28.png';

interface AuthenticationProps {
  onLogin: (userData: any) => void;
}

export function Authentication({ onLogin }: AuthenticationProps) {
  const [activeTab, setActiveTab] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [signupStep, setSignupStep] = useState(1);
  
  // Login form state
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });

  // Comprehensive signup form state
  const [signupData, setSignupData] = useState({
    // Step 1: Account basics
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
    subscribeNewsletter: false,
    
    // Step 2: Personal details
    age: '',
    gender: '',
    heightUnit: 'cm',
    heightCm: '',
    heightFt: '',
    heightIn: '',
    weight: '',
    bodyFat: '',
    bodyType: '',
    
    // Step 3: Fitness goals & preferences
    fitnessGoals: [] as string[],
    otherGoal: '',
    activityLevel: '',
    workoutExperience: '',
    dietType: '',
    mealFrequency: '3',
    foodLikes: '',
    foodDislikes: '',
    
    // Step 4: Workout details & lifestyle
    preferredWorkoutTypes: [] as string[],
    availableEquipment: '',
    workoutDuration: '',
    sleepHours: '',
    workType: '',
    stressLevel: [5],
    
    // Step 5: Medical information
    medicalConditions: [] as string[],
    allergies: '',
    emergencyContact: ''
  });

  const [newCondition, setNewCondition] = useState('');

  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Coaching',
      description: 'Personalized workouts and meal plans driven by advanced AI',
      color: 'text-teal-400'
    },
    {
      icon: Heart,
      title: 'Medical-Safe Planning',
      description: 'Automatic adjustments for health conditions and temporary issues',
      color: 'text-red-400'
    },
    {
      icon: Dumbbell,
      title: 'Real-time Form Correction',
      description: 'AI posture detection for perfect exercise form',
      color: 'text-violet-400'
    },
    {
      icon: Shield,
      title: 'Privacy & Security',
      description: 'Your health data is encrypted and completely secure',
      color: 'text-indigo-400'
    }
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

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const userData = {
        name: 'Alex Johnson',
        email: loginData.email,
        age: '28',
        gender: 'female',
        heightUnit: 'cm',
        heightCm: '165',
        weight: '68',
        bodyFat: '22',
        bodyType: 'mesomorph',
        activityLevel: 'moderately-active',
        workoutExperience: 'intermediate',
        fitnessGoals: ['Lose weight / Burn fat', 'Improve strength'],
        dietType: 'vegetarian',
        mealFrequency: '3',
        preferredWorkoutTypes: ['Gym', 'Yoga'],
        workoutDuration: '45-60',
        sleepHours: '7-8',
        workType: 'desk-job',
        stressLevel: [4],
        medicalConditions: ['Menstruation'],
        allergies: 'None',
        emergencyContact: 'John Johnson - 555-0123'
      };
      
      onLogin(userData);
      setIsLoading(false);
    }, 1500);
  };

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const userData = {
        name: signupData.fullName,
        email: signupData.email,
        age: signupData.age,
        gender: signupData.gender,
        heightUnit: signupData.heightUnit,
        heightCm: signupData.heightCm,
        heightFt: signupData.heightFt,
        heightIn: signupData.heightIn,
        weight: signupData.weight,
        bodyFat: signupData.bodyFat,
        bodyType: signupData.bodyType,
        fitnessGoals: signupData.fitnessGoals,
        otherGoal: signupData.otherGoal,
        activityLevel: signupData.activityLevel,
        workoutExperience: signupData.workoutExperience,
        dietType: signupData.dietType,
        mealFrequency: signupData.mealFrequency,
        foodLikes: signupData.foodLikes,
        foodDislikes: signupData.foodDislikes,
        preferredWorkoutTypes: signupData.preferredWorkoutTypes,
        availableEquipment: signupData.availableEquipment,
        workoutDuration: signupData.workoutDuration,
        sleepHours: signupData.sleepHours,
        workType: signupData.workType,
        stressLevel: signupData.stressLevel,
        medicalConditions: signupData.medicalConditions,
        allergies: signupData.allergies,
        emergencyContact: signupData.emergencyContact,
        isNewUser: true
      };
      
      onLogin(userData);
      setIsLoading(false);
    }, 1500);
  };

  const updateLoginData = (field: string, value: any) => {
    setLoginData(prev => ({ ...prev, [field]: value }));
  };

  const updateSignupData = (field: string, value: any) => {
    setSignupData(prev => ({ ...prev, [field]: value }));
  };

  const toggleArrayItem = (field: string, item: string) => {
    setSignupData(prev => {
      const array = prev[field] as string[];
      if (array.includes(item)) {
        return { ...prev, [field]: array.filter(i => i !== item) };
      } else {
        return { ...prev, [field]: [...array, item] };
      }
    });
  };

  const addMedicalCondition = (condition: string) => {
    if (condition && !signupData.medicalConditions.includes(condition)) {
      setSignupData(prev => ({
        ...prev,
        medicalConditions: [...prev.medicalConditions, condition]
      }));
      setNewCondition('');
    }
  };

  const removeMedicalCondition = (condition: string) => {
    setSignupData(prev => ({
      ...prev,
      medicalConditions: prev.medicalConditions.filter((c: string) => c !== condition)
    }));
  };

  const nextStep = () => {
    // Basic validation for each step
    if (signupStep === 1) {
      if (!signupData.fullName || !signupData.email || !signupData.password || !signupData.confirmPassword) {
        alert('Please fill in all required fields');
        return;
      }
      if (signupData.password !== signupData.confirmPassword) {
        alert('Passwords do not match');
        return;
      }
      if (!signupData.agreeToTerms) {
        alert('Please agree to the terms and conditions');
        return;
      }
    }
    setSignupStep(prev => Math.min(prev + 1, 5));
  };

  const prevStep = () => {
    setSignupStep(prev => Math.max(prev - 1, 1));
  };

  const getStepTitle = () => {
    switch (signupStep) {
      case 1: return 'Create Your Account';
      case 2: return 'Personal Details';
      case 3: return 'Fitness & Nutrition';
      case 4: return 'Workout & Lifestyle';
      case 5: return 'Medical Information';
      default: return '';
    }
  };

  const getStepDescription = () => {
    switch (signupStep) {
      case 1: return 'Start your personalized fitness journey';
      case 2: return 'Tell us about yourself';
      case 3: return 'Your goals and diet preferences';
      case 4: return 'Your workout habits and daily routine';
      case 5: return 'Health conditions and emergency contact';
      default: return '';
    }
  };

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-no-repeat relative flex items-center justify-center"
      style={{ backgroundImage: `url(${exampleImage})` }}
    >
      {/* Glass overlay */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
      
      {/* Main container */}
      <div className="relative z-10 w-full max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start min-h-[90vh]">
          
          {/* Left Column - Branding & Features */}
          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl border border-white/20 p-8 shadow-2xl sticky top-6">
            <div className="text-center mb-8">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="p-3 bg-gradient-to-br from-teal-500/20 to-violet-500/20 rounded-full backdrop-blur-xl">
                  <Brain className="w-8 h-8 text-teal-400" />
                </div>
                <h1 className="text-white text-4xl">AuraCore</h1>
              </div>
              <p className="text-white/80 text-xl">
                Wellness That Understands You
              </p>
              <p className="text-white/60 mt-2">
                AI-powered fitness, nutrition, and personalized health intelligence
              </p>
            </div>

            {/* Features Grid */}
            <div className="space-y-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-white/20 rounded-full backdrop-blur-xl flex-shrink-0">
                        <Icon className={`w-6 h-6 ${feature.color}`} />
                      </div>
                      <div>
                        <h3 className="text-white mb-2">{feature.title}</h3>
                        <p className="text-white/70 text-sm">{feature.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Trust Indicators */}
            <div className="mt-8 grid grid-cols-3 gap-4 text-center">
              <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-4">
                <p className="text-white text-2xl">50K+</p>
                <p className="text-white/70 text-sm">Active Users</p>
              </div>
              <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-4">
                <p className="text-white text-2xl">98%</p>
                <p className="text-white/70 text-sm">Success Rate</p>
              </div>
              <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-4">
                <p className="text-white text-2xl">4.9★</p>
                <p className="text-white/70 text-sm">User Rating</p>
              </div>
            </div>
          </div>

          {/* Right Column - Authentication Forms */}
          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl border border-white/20 p-8 shadow-2xl">
            <Tabs value={activeTab} onValueChange={(val) => {
              setActiveTab(val);
              setSignupStep(1); // Reset step when switching tabs
            }} className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-white/10 backdrop-blur-xl border border-white/20 mb-8">
                <TabsTrigger 
                  value="login" 
                  className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white"
                >
                  <LogIn className="w-4 h-4 mr-2" />
                  Sign In
                </TabsTrigger>
                <TabsTrigger 
                  value="signup" 
                  className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white"
                >
                  <UserPlus className="w-4 h-4 mr-2" />
                  Sign Up
                </TabsTrigger>
              </TabsList>

              {/* Login Form */}
              <TabsContent value="login">
                <div className="space-y-6">
                  <div className="text-center mb-6">
                    <h2 className="text-white text-2xl mb-2">Welcome Back!</h2>
                    <p className="text-white/70">Sign in to continue your wellness journey</p>
                  </div>

                  <form onSubmit={handleLoginSubmit} className="space-y-6">
                    <div>
                      <Label className="text-white/90 mb-2 block">Email Address</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 w-5 h-5 text-white/50" />
                        <Input
                          type="email"
                          value={loginData.email}
                          onChange={(e) => updateLoginData('email', e.target.value)}
                          placeholder="Enter your email"
                          className="pl-12 bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <Label className="text-white/90 mb-2 block">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 w-5 h-5 text-white/50" />
                        <Input
                          type={showPassword ? 'text' : 'password'}
                          value={loginData.password}
                          onChange={(e) => updateLoginData('password', e.target.value)}
                          placeholder="Enter your password"
                          className="pl-12 pr-12 bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
                          required
                        />
                        <Button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-2 bg-transparent hover:bg-white/10 text-white/50 hover:text-white/70 p-1"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </Button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="remember"
                          checked={loginData.rememberMe}
                          onCheckedChange={(checked) => updateLoginData('rememberMe', checked)}
                          className="border-white/30 data-[state=checked]:bg-teal-500 data-[state=checked]:border-teal-500"
                        />
                        <Label htmlFor="remember" className="text-white/90 text-sm">
                          Remember me
                        </Label>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        className="text-teal-300 hover:text-teal-200 hover:bg-white/10 text-sm p-0"
                      >
                        Forgot password?
                      </Button>
                    </div>

                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="w-full bg-gradient-to-r from-teal-500 to-violet-600 hover:from-teal-600 hover:to-violet-700 text-white border-0 h-12"
                    >
                      {isLoading ? (
                        <div className="flex items-center gap-2">
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          Signing In...
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <LogIn className="w-5 h-5" />
                          Sign In
                          <ArrowRight className="w-5 h-5" />
                        </div>
                      )}
                    </Button>
                  </form>

                  {/* Demo Account */}
                  <div className="bg-teal-500/20 backdrop-blur-xl rounded-xl border border-teal-400/30 p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-4 h-4 text-teal-400" />
                      <h4 className="text-teal-300 text-sm">Try Demo Account</h4>
                    </div>
                    <p className="text-teal-200 text-sm mb-3">
                      Use any email and password to explore the platform
                    </p>
                    <Button
                      type="button"
                      onClick={() => {
                        updateLoginData('email', 'demo@auracore.ai');
                        updateLoginData('password', 'demo123');
                      }}
                      className="bg-teal-500/30 hover:bg-teal-500/40 text-teal-200 border border-teal-400/30 text-sm"
                    >
                      Load Demo Credentials
                    </Button>
                  </div>
                </div>
              </TabsContent>

              {/* Signup Form - Multi-step */}
              <TabsContent value="signup">
                <div className="space-y-6">
                  {/* Step Indicator */}
                  <div className="mb-6">
                    <div className="flex justify-between items-center mb-4">
                      {[1, 2, 3, 4, 5].map((step) => (
                        <div key={step} className="flex items-center flex-1">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                            step === signupStep 
                              ? 'bg-gradient-to-r from-teal-500 to-violet-600 text-white' 
                              : step < signupStep 
                                ? 'bg-teal-500/30 text-teal-300' 
                                : 'bg-white/10 text-white/50'
                          }`}>
                            {step < signupStep ? <CheckCircle className="w-4 h-4" /> : step}
                          </div>
                          {step < 5 && (
                            <div className={`h-1 flex-1 mx-2 rounded ${
                              step < signupStep ? 'bg-teal-500/30' : 'bg-white/10'
                            }`} />
                          )}
                        </div>
                      ))}
                    </div>
                    <div className="text-center">
                      <h2 className="text-white text-2xl mb-2">{getStepTitle()}</h2>
                      <p className="text-white/70">{getStepDescription()}</p>
                    </div>
                  </div>

                  <form onSubmit={handleSignupSubmit} className="space-y-6">
                    {/* Step 1: Account Basics */}
                    {signupStep === 1 && (
                      <div className="space-y-6">
                        <div>
                          <Label className="text-white/90 mb-2 block">Full Name</Label>
                          <div className="relative">
                            <User className="absolute left-3 top-3 w-5 h-5 text-white/50" />
                            <Input
                              value={signupData.fullName}
                              onChange={(e) => updateSignupData('fullName', e.target.value)}
                              placeholder="Enter your full name"
                              className="pl-12 bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
                              required
                            />
                          </div>
                        </div>

                        <div>
                          <Label className="text-white/90 mb-2 block">Email Address</Label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-3 w-5 h-5 text-white/50" />
                            <Input
                              type="email"
                              value={signupData.email}
                              onChange={(e) => updateSignupData('email', e.target.value)}
                              placeholder="Enter your email"
                              className="pl-12 bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
                              required
                            />
                          </div>
                        </div>

                        <div>
                          <Label className="text-white/90 mb-2 block">Password</Label>
                          <div className="relative">
                            <Lock className="absolute left-3 top-3 w-5 h-5 text-white/50" />
                            <Input
                              type={showPassword ? 'text' : 'password'}
                              value={signupData.password}
                              onChange={(e) => updateSignupData('password', e.target.value)}
                              placeholder="Create a password"
                              className="pl-12 pr-12 bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
                              required
                            />
                            <Button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3 top-2 bg-transparent hover:bg-white/10 text-white/50 hover:text-white/70 p-1"
                            >
                              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </Button>
                          </div>
                        </div>

                        <div>
                          <Label className="text-white/90 mb-2 block">Confirm Password</Label>
                          <div className="relative">
                            <Lock className="absolute left-3 top-3 w-5 h-5 text-white/50" />
                            <Input
                              type={showConfirmPassword ? 'text' : 'password'}
                              value={signupData.confirmPassword}
                              onChange={(e) => updateSignupData('confirmPassword', e.target.value)}
                              placeholder="Confirm your password"
                              className="pl-12 pr-12 bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
                              required
                            />
                            <Button
                              type="button"
                              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                              className="absolute right-3 top-2 bg-transparent hover:bg-white/10 text-white/50 hover:text-white/70 p-1"
                            >
                              {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </Button>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div className="flex items-start space-x-2">
                            <Checkbox
                              id="terms"
                              checked={signupData.agreeToTerms}
                              onCheckedChange={(checked) => updateSignupData('agreeToTerms', checked)}
                              className="border-white/30 data-[state=checked]:bg-teal-500 data-[state=checked]:border-teal-500 mt-1"
                            />
                            <Label htmlFor="terms" className="text-white/90 text-sm leading-relaxed">
                              I agree to the Terms of Service and Privacy Policy
                            </Label>
                          </div>

                          <div className="flex items-center space-x-2">
                            <Checkbox
                              id="newsletter"
                              checked={signupData.subscribeNewsletter}
                              onCheckedChange={(checked) => updateSignupData('subscribeNewsletter', checked)}
                              className="border-white/30 data-[state=checked]:bg-teal-500 data-[state=checked]:border-teal-500"
                            />
                            <Label htmlFor="newsletter" className="text-white/90 text-sm">
                              Subscribe to wellness tips and updates
                            </Label>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Step 2: Personal Details */}
                    {signupStep === 2 && (
                      <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label className="text-white/90 mb-2 block">Age</Label>
                            <Input
                              type="number"
                              value={signupData.age}
                              onChange={(e) => updateSignupData('age', e.target.value)}
                              placeholder="Age"
                              className="bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
                            />
                          </div>

                          <div>
                            <Label className="text-white/90 mb-2 block">Gender</Label>
                            <Select value={signupData.gender} onValueChange={(value) => updateSignupData('gender', value)}>
                              <SelectTrigger className="bg-white/10 border border-white/30 text-white backdrop-blur-xl">
                                <SelectValue placeholder="Select" />
                              </SelectTrigger>
                              <SelectContent className="bg-gray-900 border border-white/30 text-white">
                                <SelectItem value="male">Male</SelectItem>
                                <SelectItem value="female">Female</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                                <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div>
                          <Label className="text-white/90 mb-2 block">Height Unit</Label>
                          <Select value={signupData.heightUnit} onValueChange={(value) => updateSignupData('heightUnit', value)}>
                            <SelectTrigger className="bg-white/10 border border-white/30 text-white backdrop-blur-xl">
                              <SelectValue placeholder="Select unit" />
                            </SelectTrigger>
                            <SelectContent className="bg-gray-900 border border-white/30 text-white">
                              <SelectItem value="cm">Centimeters (cm)</SelectItem>
                              <SelectItem value="ft">Feet & Inches (ft/in)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        {signupData.heightUnit === 'cm' ? (
                          <div>
                            <Label className="text-white/90 mb-2 block">Height (cm)</Label>
                            <Input
                              type="number"
                              value={signupData.heightCm}
                              onChange={(e) => updateSignupData('heightCm', e.target.value)}
                              placeholder="Height in cm"
                              className="bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
                            />
                          </div>
                        ) : (
                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <Label className="text-white/90 mb-2 block">Feet</Label>
                              <Input
                                type="number"
                                value={signupData.heightFt}
                                onChange={(e) => updateSignupData('heightFt', e.target.value)}
                                placeholder="ft"
                                className="bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
                              />
                            </div>
                            <div>
                              <Label className="text-white/90 mb-2 block">Inches</Label>
                              <Input
                                type="number"
                                value={signupData.heightIn}
                                onChange={(e) => updateSignupData('heightIn', e.target.value)}
                                placeholder="in"
                                className="bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
                              />
                            </div>
                          </div>
                        )}

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label className="text-white/90 mb-2 block">Weight (kg)</Label>
                            <Input
                              type="number"
                              value={signupData.weight}
                              onChange={(e) => updateSignupData('weight', e.target.value)}
                              placeholder="Weight"
                              className="bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
                            />
                          </div>

                          <div>
                            <Label className="text-white/90 mb-2 block">Body Fat % (Optional)</Label>
                            <Input
                              type="number"
                              value={signupData.bodyFat}
                              onChange={(e) => updateSignupData('bodyFat', e.target.value)}
                              placeholder="Body fat"
                              className="bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
                            />
                          </div>
                        </div>

                        <div>
                          <Label className="text-white/90 mb-2 block">Body Type</Label>
                          <Select value={signupData.bodyType} onValueChange={(value) => updateSignupData('bodyType', value)}>
                            <SelectTrigger className="bg-white/10 border border-white/30 text-white backdrop-blur-xl">
                              <SelectValue placeholder="Select body type" />
                            </SelectTrigger>
                            <SelectContent className="bg-gray-900 border border-white/30 text-white">
                              <SelectItem value="ectomorph">Ectomorph (Lean, slim)</SelectItem>
                              <SelectItem value="mesomorph">Mesomorph (Athletic, muscular)</SelectItem>
                              <SelectItem value="endomorph">Endomorph (Larger, rounder)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    )}

                    {/* Step 3: Fitness & Nutrition */}
                    {signupStep === 3 && (
                      <div className="space-y-6">
                        <div>
                          <Label className="text-white/90 mb-3 block">Fitness Goals (Select all that apply)</Label>
                          <div className="grid grid-cols-1 gap-2 max-h-48 overflow-y-auto pr-2">
                            {fitnessGoalOptions.map((goal) => (
                              <div key={goal} className="flex items-center space-x-2">
                                <Checkbox
                                  id={`goal-${goal}`}
                                  checked={signupData.fitnessGoals.includes(goal)}
                                  onCheckedChange={() => toggleArrayItem('fitnessGoals', goal)}
                                  className="border-white/30 data-[state=checked]:bg-teal-500 data-[state=checked]:border-teal-500"
                                />
                                <label htmlFor={`goal-${goal}`} className="text-white/80 text-sm cursor-pointer">
                                  {goal}
                                </label>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <Label className="text-white/90 mb-2 block">Other Goals (Optional)</Label>
                          <Input
                            value={signupData.otherGoal}
                            onChange={(e) => updateSignupData('otherGoal', e.target.value)}
                            placeholder="Any other fitness goals..."
                            className="bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label className="text-white/90 mb-2 block">Activity Level</Label>
                            <Select value={signupData.activityLevel} onValueChange={(value) => updateSignupData('activityLevel', value)}>
                              <SelectTrigger className="bg-white/10 border border-white/30 text-white backdrop-blur-xl">
                                <SelectValue placeholder="Select" />
                              </SelectTrigger>
                              <SelectContent className="bg-gray-900 border border-white/30 text-white">
                                <SelectItem value="sedentary">Sedentary</SelectItem>
                                <SelectItem value="lightly-active">Lightly active</SelectItem>
                                <SelectItem value="moderately-active">Moderately active</SelectItem>
                                <SelectItem value="very-active">Very active</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div>
                            <Label className="text-white/90 mb-2 block">Workout Experience</Label>
                            <Select value={signupData.workoutExperience} onValueChange={(value) => updateSignupData('workoutExperience', value)}>
                              <SelectTrigger className="bg-white/10 border border-white/30 text-white backdrop-blur-xl">
                                <SelectValue placeholder="Select" />
                              </SelectTrigger>
                              <SelectContent className="bg-gray-900 border border-white/30 text-white">
                                <SelectItem value="beginner">Beginner</SelectItem>
                                <SelectItem value="intermediate">Intermediate</SelectItem>
                                <SelectItem value="advanced">Advanced</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label className="text-white/90 mb-2 block">Diet Type</Label>
                            <Select value={signupData.dietType} onValueChange={(value) => updateSignupData('dietType', value)}>
                              <SelectTrigger className="bg-white/10 border border-white/30 text-white backdrop-blur-xl">
                                <SelectValue placeholder="Select" />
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
                            <Label className="text-white/90 mb-2 block">Meals Per Day</Label>
                            <Select value={signupData.mealFrequency} onValueChange={(value) => updateSignupData('mealFrequency', value)}>
                              <SelectTrigger className="bg-white/10 border border-white/30 text-white backdrop-blur-xl">
                                <SelectValue placeholder="Select" />
                              </SelectTrigger>
                              <SelectContent className="bg-gray-900 border border-white/30 text-white">
                                <SelectItem value="2">2 meals</SelectItem>
                                <SelectItem value="3">3 meals</SelectItem>
                                <SelectItem value="4">4 meals</SelectItem>
                                <SelectItem value="5">5 meals</SelectItem>
                                <SelectItem value="6">6 meals</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label className="text-white/90 mb-2 block">Foods You Like</Label>
                            <Textarea
                              value={signupData.foodLikes}
                              onChange={(e) => updateSignupData('foodLikes', e.target.value)}
                              placeholder="e.g., Chicken, rice, broccoli..."
                              className="bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
                              rows={2}
                            />
                          </div>

                          <div>
                            <Label className="text-white/90 mb-2 block">Foods You Dislike</Label>
                            <Textarea
                              value={signupData.foodDislikes}
                              onChange={(e) => updateSignupData('foodDislikes', e.target.value)}
                              placeholder="e.g., Mushrooms, fish..."
                              className="bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
                              rows={2}
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Step 4: Workout & Lifestyle */}
                    {signupStep === 4 && (
                      <div className="space-y-6">
                        <div>
                          <Label className="text-white/90 mb-3 block">Preferred Workout Types</Label>
                          <div className="grid grid-cols-2 gap-2">
                            {workoutTypeOptions.map((type) => (
                              <div key={type} className="flex items-center space-x-2">
                                <Checkbox
                                  id={`workout-${type}`}
                                  checked={signupData.preferredWorkoutTypes.includes(type)}
                                  onCheckedChange={() => toggleArrayItem('preferredWorkoutTypes', type)}
                                  className="border-white/30 data-[state=checked]:bg-violet-500 data-[state=checked]:border-violet-500"
                                />
                                <label htmlFor={`workout-${type}`} className="text-white/80 text-sm cursor-pointer">
                                  {type}
                                </label>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <Label className="text-white/90 mb-2 block">Available Equipment</Label>
                          <Textarea
                            value={signupData.availableEquipment}
                            onChange={(e) => updateSignupData('availableEquipment', e.target.value)}
                            placeholder="e.g., Dumbbells, resistance bands..."
                            className="bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
                            rows={2}
                          />
                        </div>

                        <div>
                          <Label className="text-white/90 mb-2 block">Daily Workout Duration</Label>
                          <Select value={signupData.workoutDuration} onValueChange={(value) => updateSignupData('workoutDuration', value)}>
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

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label className="text-white/90 mb-2 block">Sleep Hours</Label>
                            <Select value={signupData.sleepHours} onValueChange={(value) => updateSignupData('sleepHours', value)}>
                              <SelectTrigger className="bg-white/10 border border-white/30 text-white backdrop-blur-xl">
                                <SelectValue placeholder="Select" />
                              </SelectTrigger>
                              <SelectContent className="bg-gray-900 border border-white/30 text-white">
                                <SelectItem value="less-than-5">Less than 5</SelectItem>
                                <SelectItem value="5-6">5-6 hours</SelectItem>
                                <SelectItem value="6-7">6-7 hours</SelectItem>
                                <SelectItem value="7-8">7-8 hours</SelectItem>
                                <SelectItem value="8-9">8-9 hours</SelectItem>
                                <SelectItem value="more-than-9">More than 9</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>

                          <div>
                            <Label className="text-white/90 mb-2 block">Work Type</Label>
                            <Select value={signupData.workType} onValueChange={(value) => updateSignupData('workType', value)}>
                              <SelectTrigger className="bg-white/10 border border-white/30 text-white backdrop-blur-xl">
                                <SelectValue placeholder="Select" />
                              </SelectTrigger>
                              <SelectContent className="bg-gray-900 border border-white/30 text-white">
                                <SelectItem value="desk-job">Desk Job</SelectItem>
                                <SelectItem value="field-job">Field Job</SelectItem>
                                <SelectItem value="mixed">Mixed</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>

                        <div>
                          <Label className="text-white/90 mb-2 block">
                            Stress Level: {signupData.stressLevel[0]}/10
                          </Label>
                          <Slider
                            value={signupData.stressLevel}
                            onValueChange={(value) => updateSignupData('stressLevel', value)}
                            min={1}
                            max={10}
                            step={1}
                            className="mt-4"
                          />
                          <div className="flex justify-between text-white/50 text-xs mt-2">
                            <span>Low</span>
                            <span>High</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Step 5: Medical Information */}
                    {signupStep === 5 && (
                      <div className="space-y-6">
                        <div>
                          <Label className="text-white/90 mb-3 block">Medical Conditions</Label>
                          <div className="flex gap-2 mb-3">
                            <Select value={newCondition} onValueChange={setNewCondition}>
                              <SelectTrigger className="flex-1 bg-white/10 border border-white/30 text-white backdrop-blur-xl">
                                <SelectValue placeholder="Select condition" />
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
                              type="button"
                              onClick={() => addMedicalCondition(newCondition)} 
                              disabled={!newCondition}
                              className="bg-teal-500 hover:bg-teal-600 text-white border-0"
                            >
                              Add
                            </Button>
                          </div>
                          
                          {signupData.medicalConditions.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                              {signupData.medicalConditions.map((condition: string, index: number) => (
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
                          <Label className="text-white/90 mb-2 block">Food Allergies & Restrictions</Label>
                          <Textarea
                            value={signupData.allergies}
                            onChange={(e) => updateSignupData('allergies', e.target.value)}
                            placeholder="List any food allergies or dietary restrictions..."
                            className="bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
                            rows={3}
                          />
                        </div>

                        <div>
                          <Label className="text-white/90 mb-2 block">Emergency Contact</Label>
                          <Input
                            value={signupData.emergencyContact}
                            onChange={(e) => updateSignupData('emergencyContact', e.target.value)}
                            placeholder="Name and phone number"
                            className="bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
                          />
                        </div>
                      </div>
                    )}

                    {/* Navigation Buttons */}
                    <div className="flex gap-3 pt-4">
                      {signupStep > 1 && (
                        <Button
                          type="button"
                          onClick={prevStep}
                          className="flex-1 bg-white/10 hover:bg-white/20 border border-white/30 text-white backdrop-blur-xl"
                        >
                          <ArrowLeft className="w-4 h-4 mr-2" />
                          Previous
                        </Button>
                      )}
                      
                      {signupStep < 5 ? (
                        <Button
                          type="button"
                          onClick={nextStep}
                          className="flex-1 bg-gradient-to-r from-teal-500 to-violet-600 hover:from-teal-600 hover:to-violet-700 text-white border-0"
                        >
                          Next
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      ) : (
                        <Button
                          type="submit"
                          disabled={isLoading}
                          className="flex-1 bg-gradient-to-r from-teal-500 to-violet-600 hover:from-teal-600 hover:to-violet-700 text-white border-0"
                        >
                          {isLoading ? (
                            <div className="flex items-center gap-2">
                              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                              Creating Account...
                            </div>
                          ) : (
                            <div className="flex items-center gap-2">
                              <UserPlus className="w-5 h-5" />
                              Complete Sign Up
                            </div>
                          )}
                        </Button>
                      )}
                    </div>
                  </form>
                </div>
              </TabsContent>
            </Tabs>

            {/* Footer */}
            <div className="mt-8 text-center">
              <p className="text-white/50 text-sm">
                © 2024 AuraCore. Secure, encrypted, built for your privacy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
