import { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Avatar, AvatarFallback } from './ui/avatar';
import { 
  MessageCircle, 
  Send, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX,
  Bot,
  User,
  Loader2,
  Heart,
  Utensils,
  Dumbbell,
  ArrowLeft
} from 'lucide-react';
import exampleImage from 'figma:asset/a137eef312b3bb72b850c07eb063aee8c9588a28.png';

interface AIChatbotProps {
  user: any;
  onBack: () => void;
}

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  type?: 'text' | 'recommendation';
  data?: any;
}

export function AIChatbot({ user, onBack }: AIChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: `Hi ${user?.name || 'there'}! I'm your AI fitness assistant. I can help you with workouts, nutrition, medical concerns, and answer any fitness questions. How can I help you today?`,
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [speechEnabled, setSpeechEnabled] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  const quickActions = [
    { text: "I'm feeling unwell today", icon: Heart, category: 'medical' },
    { text: "Suggest a healthy meal", icon: Utensils, category: 'nutrition' },
    { text: "I have 30 minutes to workout", icon: Dumbbell, category: 'workout' },
    { text: "I'm having trouble sleeping", icon: Heart, category: 'wellness' }
  ];

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputMessage(transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const generateAIResponse = (userMessage: string): Message => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('sick') || lowerMessage.includes('unwell') || lowerMessage.includes('cold') || lowerMessage.includes('fever')) {
      return {
        id: Date.now().toString(),
        content: "I'm sorry to hear you're not feeling well. For illness, I recommend:\n\n• Rest and hydration are priority\n• Light, easy-to-digest foods like soup, toast, or bananas\n• Avoid intense workouts - gentle stretching or walking only\n• Focus on immune-boosting foods (citrus, ginger, garlic)\n• Consider postponing your workout until you feel better\n\nShould I update your meal plan to focus on recovery foods?",
        sender: 'ai',
        timestamp: new Date(),
        type: 'recommendation'
      };
    }
    
    if (lowerMessage.includes('period') || lowerMessage.includes('menstruat') || lowerMessage.includes('cramps')) {
      return {
        id: Date.now().toString(),
        content: "I understand periods can affect your energy and comfort. Here's how I can help:\n\n• Iron-rich foods to combat fatigue (spinach, lean meat, beans)\n• Anti-inflammatory foods for cramps (berries, fatty fish, turmeric)\n• Gentle yoga or walking for comfort\n• Stay hydrated and consider magnesium-rich foods\n• Modified workout intensity based on how you feel\n\nWould you like me to adjust your current meal and workout plan for this week?",
        sender: 'ai',
        timestamp: new Date(),
        type: 'recommendation'
      };
    }
    
    if (lowerMessage.includes('pregnant') || lowerMessage.includes('pregnancy')) {
      return {
        id: Date.now().toString(),
        content: "Congratulations! I have prenatal-safe recommendations:\n\n• Folic acid rich foods (leafy greens, fortified cereals)\n• Safe protein sources (cooked fish, lean meat, pasteurized dairy)\n• Modified exercises avoiding supine positions after first trimester\n• Avoid raw foods, high-mercury fish, and intense ab work\n• Stay hydrated and listen to your body\n\nI'll adjust all your plans to be pregnancy-safe. Please consult your healthcare provider for personalized advice!",
        sender: 'ai',
        timestamp: new Date(),
        type: 'recommendation'
      };
    }
    
    if (lowerMessage.includes('meal') || lowerMessage.includes('food') || lowerMessage.includes('eat') || lowerMessage.includes('hungry')) {
      const mealSuggestion = user?.currentGoal === 'weight-loss' 
        ? "For weight loss, try: Grilled chicken salad with mixed greens, cherry tomatoes, cucumber, and olive oil vinaigrette. ~350 calories, high protein!"
        : "For muscle building, try: Turkey and avocado wrap with whole grain tortilla, hummus, and spinach. ~480 calories, balanced macros!";
      
      return {
        id: Date.now().toString(),
        content: `Based on your ${user?.currentGoal?.replace('-', ' ') || 'fitness'} goal:\n\n${mealSuggestion}\n\nThis fits your current plan and dietary needs. Would you like more meal ideas or recipe details?`,
        sender: 'ai',
        timestamp: new Date(),
        type: 'recommendation'
      };
    }
    
    if (lowerMessage.includes('workout') || lowerMessage.includes('exercise') || lowerMessage.includes('30 minutes')) {
      const workoutSuggestion = user?.currentGoal === 'weight-loss'
        ? "Perfect! Here's a 30-minute fat-burning workout:\n\n• 5 min warm-up\n• 20 min HIIT circuit (burpees, mountain climbers, jump squats)\n• 5 min cool-down stretching\n\nThis burns ~300 calories and boosts metabolism!"
        : "Great! Here's a 30-minute strength workout:\n\n• 5 min warm-up\n• 20 min compound movements (squats, push-ups, rows)\n• 5 min stretching\n\nFocus on form and controlled movements!";
      
      return {
        id: Date.now().toString(),
        content: workoutSuggestion,
        sender: 'ai',
        timestamp: new Date(),
        type: 'recommendation'
      };
    }
    
    if (lowerMessage.includes('sleep') || lowerMessage.includes('tired') || lowerMessage.includes('stress')) {
      return {
        id: Date.now().toString(),
        content: "Sleep and stress management are crucial for fitness success! Here's what I recommend:\n\n• Magnesium-rich foods before bed (almonds, spinach)\n• Avoid caffeine 6+ hours before sleep\n• Light evening stretching or meditation\n• Consistent sleep schedule\n• Consider reducing workout intensity if overtrained\n\nWould you like me to suggest some relaxing evening routines?",
        sender: 'ai',
        timestamp: new Date(),
        type: 'recommendation'
      };
    }
    
    return {
      id: Date.now().toString(),
      content: "I'm here to help with your fitness journey! I can assist with:\n\n• Workout modifications for your conditions\n• Meal planning and nutrition advice\n• Managing temporary health issues\n• Exercise form and safety tips\n• Motivation and goal tracking\n\nWhat specific area would you like help with today?",
      sender: 'ai',
      timestamp: new Date()
    };
  };

  const sendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    setTimeout(() => {
      const aiResponse = generateAIResponse(inputMessage);
      setMessages(prev => [...prev, aiResponse]);
      setIsLoading(false);
      
      if (speechEnabled) {
        speakText(aiResponse.content);
      }
    }, 1000 + Math.random() * 1000);
  };

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text.replace(/[•\n]/g, ' '));
      utterance.rate = 0.9;
      utterance.pitch = 1;
      window.speechSynthesis.speak(utterance);
    }
  };

  const startListening = () => {
    if (recognitionRef.current) {
      setIsListening(true);
      recognitionRef.current.start();
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const handleQuickAction = (actionText: string) => {
    setInputMessage(actionText);
  };

  const formatTimestamp = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-no-repeat relative"
      style={{ backgroundImage: `url(${exampleImage})` }}
    >
      {/* Glass overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>
      
      {/* Main container */}
      <div className="relative z-10 p-6 max-w-5xl mx-auto">
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 p-8 shadow-2xl h-[90vh] flex flex-col">
          
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <Button 
                onClick={onBack}
                className="bg-white/10 hover:bg-white/20 border border-white/30 text-white backdrop-blur-xl"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className="text-white text-3xl font-medium">AI Fitness Assistant</h1>
                <p className="text-white/70">Get personalized advice for workouts, nutrition, and health concerns</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={() => setSpeechEnabled(!speechEnabled)}
                className="bg-white/10 hover:bg-white/20 border border-white/30 text-white backdrop-blur-xl"
              >
                {speechEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </Button>
            </div>
          </div>

          {/* Chat Area */}
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6 flex-1 flex flex-col">
            <div className="flex items-center gap-3 mb-4">
              <Bot className="w-6 h-6 text-blue-400" />
              <div>
                <h3 className="text-white font-medium">Chat Assistant</h3>
                <p className="text-white/70 text-sm">Ask about workouts, meals, medical concerns, or any fitness questions</p>
              </div>
            </div>
            
            {/* Messages Area */}
            <ScrollArea className="flex-1 pr-4 mb-4">
              <div className="space-y-4">
                {messages.map(message => (
                  <div
                    key={message.id}
                    className={`flex gap-3 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {message.sender === 'ai' && (
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-blue-500/20 backdrop-blur-xl border border-blue-400/30">
                          <Bot className="w-4 h-4 text-blue-400" />
                        </AvatarFallback>
                      </Avatar>
                    )}
                    
                    <div className={`max-w-[80%] ${message.sender === 'user' ? 'order-1' : ''}`}>
                      <div
                        className={`p-4 rounded-lg backdrop-blur-xl ${
                          message.sender === 'user'
                            ? 'bg-blue-500/80 text-white ml-auto'
                            : message.type === 'recommendation'
                            ? 'bg-green-500/20 border border-green-400/30 text-green-100'
                            : 'bg-white/20 border border-white/30 text-white'
                        }`}
                      >
                        <p className="whitespace-pre-line text-sm">{message.content}</p>
                      </div>
                      <p className="text-xs text-white/50 mt-1 px-1">
                        {formatTimestamp(message.timestamp)}
                      </p>
                    </div>
                    
                    {message.sender === 'user' && (
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-white/20 backdrop-blur-xl border border-white/30">
                          <User className="w-4 h-4 text-white" />
                        </AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                ))}
                
                {isLoading && (
                  <div className="flex gap-3 justify-start">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="bg-blue-500/20 backdrop-blur-xl border border-blue-400/30">
                        <Bot className="w-4 h-4 text-blue-400" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="bg-white/20 border border-white/30 p-4 rounded-lg backdrop-blur-xl">
                      <div className="flex items-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin text-white" />
                        <span className="text-sm text-white">AI is thinking...</span>
                      </div>
                    </div>
                  </div>
                )}
                
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>

            {/* Quick Actions */}
            <div className="mb-4 p-4 bg-white/10 rounded-lg backdrop-blur-xl border border-white/20">
              <p className="text-white/90 text-sm mb-3">Quick actions:</p>
              <div className="flex flex-wrap gap-2">
                {quickActions.map((action, index) => {
                  const Icon = action.icon;
                  return (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => handleQuickAction(action.text)}
                      className="bg-white/10 hover:bg-white/20 border border-white/30 text-white backdrop-blur-xl flex items-center gap-2"
                    >
                      <Icon className="w-3 h-3" />
                      {action.text}
                    </Button>
                  );
                })}
              </div>
            </div>

            {/* Input Area */}
            <div className="flex gap-2">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask me about workouts, meals, health concerns..."
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                className="flex-1 bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
              />
              
              {recognitionRef.current && (
                <Button
                  onClick={isListening ? stopListening : startListening}
                  className={isListening 
                    ? 'bg-red-500/80 hover:bg-red-600/80 text-white border-0' 
                    : 'bg-white/10 hover:bg-white/20 border border-white/30 text-white backdrop-blur-xl'
                  }
                >
                  {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                </Button>
              )}
              
              <Button 
                onClick={sendMessage} 
                disabled={!inputMessage.trim() || isLoading}
                className="bg-blue-500 hover:bg-blue-600 text-white border-0"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
            
            {isListening && (
              <div className="flex items-center gap-2 mt-2 text-sm text-red-300">
                <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
                Listening... Speak now
              </div>
            )}
          </div>

          {/* Feature Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="bg-green-500/20 backdrop-blur-xl rounded-xl border border-green-400/30 p-4">
              <div className="flex items-center gap-2 mb-2">
                <Heart className="w-4 h-4 text-green-400" />
                <h4 className="text-green-300 font-medium">Medical Support</h4>
              </div>
              <p className="text-green-200 text-sm">
                Get advice for temporary conditions like illness, menstruation, or stress
              </p>
            </div>

            <div className="bg-blue-500/20 backdrop-blur-xl rounded-xl border border-blue-400/30 p-4">
              <div className="flex items-center gap-2 mb-2">
                <Utensils className="w-4 h-4 text-blue-400" />
                <h4 className="text-blue-300 font-medium">Nutrition Guidance</h4>
              </div>
              <p className="text-blue-200 text-sm">
                Personalized meal suggestions based on your goals and restrictions
              </p>
            </div>

            <div className="bg-purple-500/20 backdrop-blur-xl rounded-xl border border-purple-400/30 p-4">
              <div className="flex items-center gap-2 mb-2">
                <Dumbbell className="w-4 h-4 text-purple-400" />
                <h4 className="text-purple-300 font-medium">Workout Advice</h4>
              </div>
              <p className="text-purple-200 text-sm">
                Exercise modifications and routines tailored to your situation
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}