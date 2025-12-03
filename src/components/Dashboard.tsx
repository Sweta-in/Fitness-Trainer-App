import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  Calendar,
  Clock,
  TrendingUp,
  TrendingDown,
  Activity,
  Heart,
  Dumbbell,
  Utensils,
  MessageCircle,
  FileText,
  Plus,
  Home,
  PieChart,
  Settings,
  LogOut
} from 'lucide-react';
import exampleImage from 'figma:asset/a137eef312b3bb72b850c07eb063aee8c9588a28.png';

interface DashboardProps {
  user: any;
  onNavigate: (section: string) => void;
  onLogout?: () => void;
}

export function Dashboard({ user, onNavigate, onLogout }: DashboardProps) {
  const [currentTime] = useState(new Date());
  
  const formatTime = (date: Date) => {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const seconds = date.getSeconds().toString().padStart(2, '0');
    return `${hours}:${minutes}:${seconds}`;
  };

  const workoutData = [
    { year: '2022', value: '18/15', status: 'completed' },
    { year: '2023', value: '19/15', status: 'completed' },
    { year: '2024', value: '5/8', status: 'pending' },
    { year: '2025', value: '1/3', status: 'current' }
  ];

  const approvalItems = [
    { name: 'Workout Gerra', type: 'Sessions', status: 'Approve' },
    { name: 'Meal Sentar', type: 'Plan Reviews', status: 'Approve' },
    { name: 'Daniel Rickie', type: 'Medical Updates', status: 'Approve' },
    { name: 'Felida Vazesa', type: 'Goal Adjustments', status: 'Approve' }
  ];

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-no-repeat relative"
      style={{ backgroundImage: `url(${exampleImage})` }}
    >
      {/* Glass overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
      
      {/* Main dashboard container */}
      <div className="relative z-10 p-6 max-w-7xl mx-auto">
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 p-8 shadow-2xl">
          
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-white/70 text-sm mb-1">Welcome Back</p>
              <h1 className="text-white text-3xl font-medium">{user?.name || 'Alex Johnson'}</h1>
            </div>
            <div className="flex items-center gap-4">
              <button className="text-white/70 hover:text-white transition-colors">Today</button>
              <button className="text-white/70 hover:text-white transition-colors">This month</button>
              <button className="text-white/70 hover:text-white transition-colors flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Date
              </button>
              <div className="flex items-center gap-3">
                {onLogout && (
                  <Button
                    onClick={onLogout}
                    className="bg-red-500/20 hover:bg-red-500/30 border border-red-400/30 text-red-300 hover:text-red-200 backdrop-blur-xl"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Logout
                  </Button>
                )}
                <Avatar className="w-10 h-10">
                  <AvatarImage src="/placeholder-avatar.jpg" />
                  <AvatarFallback className="bg-blue-500 text-white">
                    {user?.name?.split(' ').map((n: string) => n[0]).join('') || 'AJ'}
                  </AvatarFallback>
                </Avatar>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-6">
            
            {/* Left Column */}
            <div className="col-span-4 space-y-6">
              
              {/* Health Tracking */}
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-medium">Health Tracking</h3>
                  <div className="flex items-center gap-2 text-white/70 text-sm">
                    <span>Health Parameters</span>
                    <Activity className="w-4 h-4" />
                  </div>
                </div>
                
                <div className="flex items-center gap-3 mb-4">
                  <Calendar className="w-5 h-5 text-white/70" />
                  <span className="text-white">June, Thursday 17</span>
                </div>
                
                <div className="text-white/70 text-sm mb-2">
                  <span className="text-green-400">●</span> Live Calorie Head Office
                </div>
                <div className="text-white/70 text-sm mb-6">Tracking 15:15:40 AM</div>
                
                <div className="text-center text-3xl text-white font-light mb-2">
                  {formatTime(currentTime)}
                </div>
                <div className="text-center text-white/70 text-sm mb-6">Active Hours</div>
                
                <div className="flex gap-4">
                  <Button 
                    className="flex-1 bg-blue-500 hover:bg-blue-600 text-white border-0"
                    onClick={() => onNavigate('workouts')}
                  >
                    Out for Lunch
                  </Button>
                  <Button 
                    className="flex-1 bg-transparent border border-white/30 text-white hover:bg-white/10"
                    onClick={() => onNavigate('meals')}
                  >
                    Out for Break
                  </Button>
                </div>
                
                <div className="mt-4 text-center">
                  <button className="text-red-400 text-sm hover:text-red-300 transition-colors flex items-center justify-center gap-2 w-full">
                    <LogOut className="w-4 h-4" />
                    Check Out
                  </button>
                </div>
              </div>

              {/* Health Metrics */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-white/70 text-sm">Calories</h4>
                    <TrendingUp className="w-4 h-4 text-green-400" />
                  </div>
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingUp className="w-4 h-4 text-green-400" />
                    <span className="text-green-400 text-sm">7.3%</span>
                    <span className="text-white/70 text-sm">Higher</span>
                  </div>
                  <div className="text-white text-xl font-light">$ 12,800.00</div>
                </div>

                <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-white/70 text-sm">Exercise</h4>
                    <TrendingDown className="w-4 h-4 text-red-400" />
                  </div>
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingDown className="w-4 h-4 text-red-400" />
                    <span className="text-red-400 text-sm">4.8%</span>
                  </div>
                  <div className="text-white text-xl font-light">$ 2,800.00</div>
                </div>
              </div>

              {/* Progress Summary */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-white/70 text-sm">Message...</h4>
                    <MessageCircle className="w-4 h-4 text-white/70" />
                  </div>
                  <div className="text-white/70 text-sm mb-2">+3 Unread</div>
                  <div className="text-white/70 text-sm">Chat</div>
                  <div className="text-white text-xl font-light">15</div>
                </div>

                <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-white/70 text-sm">Health Reports</h4>
                    <FileText className="w-4 h-4 text-white/70" />
                  </div>
                  <div className="text-white/70 text-sm mb-2">Status</div>
                  <div className="text-white text-xl font-light">21</div>
                  <div className="text-green-400 text-sm">Approved</div>
                </div>
              </div>
            </div>

            {/* Middle Column */}
            <div className="col-span-4 space-y-6">
              
              {/* Workout Summary */}
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-white font-medium">Workout Summary</h3>
                    <p className="text-white/70 text-sm">2024</p>
                  </div>
                  <span className="text-white/70 text-sm">This year</span>
                </div>

                <div className="space-y-3">
                  {workoutData.map((item, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${
                          item.status === 'current' ? 'bg-yellow-400' : 
                          item.status === 'completed' ? 'bg-green-400' : 'bg-white/50'
                        }`}></div>
                        <span className="text-white/70">{item.year}</span>
                      </div>
                      <span className="text-white">{item.value}</span>
                    </div>
                  ))}
                </div>

                <Button 
                  className="w-full mt-4 bg-transparent border border-white/30 text-white hover:bg-white/10"
                  onClick={() => onNavigate('workouts')}
                >
                  <Plus className="w-4 h-4 mr-2" />
                </Button>
              </div>

              {/* Health Summary */}
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-medium">Health Summary</h3>
                  <Button 
                    size="sm" 
                    className="bg-transparent border border-white/30 text-white hover:bg-white/10"
                    onClick={() => onNavigate('medical')}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                <div className="text-white/70 text-sm mb-4">This Month</div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-white/70">BMI Progress</span>
                    <span className="text-green-400">89.9%</span>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-white text-4xl font-light mb-2">6.75</div>
                    <div className="text-white/70 text-sm">Avg Time Spent (Hours)</div>
                    <div className="text-green-400 text-sm">↗ Higher</div>
                  </div>

                  <div className="border-t border-white/20 pt-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white/70 text-sm">Heart Rate</span>
                      <span className="text-red-400 text-sm">12.4%</span>
                    </div>
                    <div className="text-white text-xl">02</div>
                    <div className="text-white/70 text-sm">Resting Avg (BPM)</div>
                    <div className="text-white/50 text-xs">4 days remaining</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="col-span-4 space-y-6">
              
              {/* Waiting For Approval */}
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-medium">Waiting For Approval</h3>
                  <Button 
                    size="sm"
                    className="bg-transparent border border-white/30 text-white hover:bg-white/10"
                    onClick={() => onNavigate('profile')}
                  >
                    →
                  </Button>
                </div>

                <div className="space-y-3">
                  {approvalItems.map((item, index) => (
                    <div key={index} className="flex items-center justify-between py-2">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8">
                          <AvatarFallback className="bg-blue-500 text-white text-xs">
                            {item.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-white text-sm">{item.name}</p>
                          <p className="text-white/70 text-xs">{item.type}</p>
                        </div>
                      </div>
                      <Button 
                        size="sm"
                        className="bg-transparent border border-white/30 text-white hover:bg-white/10 text-xs px-3"
                      >
                        {item.status}
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Fitness Plans */}
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-white font-medium">Forms</h3>
                  <Button 
                    size="sm"
                    className="bg-transparent border border-white/30 text-white hover:bg-white/10"
                    onClick={() => onNavigate('goals')}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>

                <div className="space-y-4">
                  <input 
                    type="text" 
                    placeholder="Search Form"
                    className="w-full bg-white/10 border border-white/30 rounded-lg px-3 py-2 text-white placeholder-white/50 focus:outline-none focus:border-white/50"
                  />
                  
                  <Button 
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white border-0"
                    onClick={() => onNavigate('meals')}
                  >
                    Fill Form
                  </Button>

                  <div className="text-center pt-4">
                    <Button 
                      size="sm"
                      className="bg-transparent border border-white/30 text-white hover:bg-white/10"
                      onClick={() => onNavigate('chatbot')}
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add widget
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Navigation */}
          <div className="flex items-center justify-center gap-8 mt-8 pt-6 border-t border-white/20">
            <button 
              className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
              onClick={() => onNavigate('dashboard')}
            >
              <Home className="w-5 h-5" />
              <span>Dashboard</span>
            </button>
            <button 
              className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
              onClick={() => onNavigate('workouts')}
            >
              <Dumbbell className="w-5 h-5" />
              <span>Exercise</span>
            </button>
            <button 
              className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
              onClick={() => onNavigate('meals')}
            >
              <Clock className="w-5 h-5" />
              <span>Timesheet</span>
            </button>
            <button 
              className="flex items-center gap-2 text-white/70 hover:text-white transition-colors"
              onClick={() => onNavigate('medical')}
            >
              <Settings className="w-5 h-5" />
              <span>Settings</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}