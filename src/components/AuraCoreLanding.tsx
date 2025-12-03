import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles,
  Brain, 
  Heart, 
  Utensils, 
  Activity,
  Shield,
  MessageCircle,
  Camera,
  ChevronRight,
  Star,
  ArrowRight,
  Menu,
  X,
  TrendingUp,
  Zap,
  CheckCircle2
} from 'lucide-react';
import { Button } from './ui/button';
import heroImage from 'figma:asset/bca0642e24d55a4bd2d5f5c2b630547fcb3593b3.png';
import transformationImage from 'figma:asset/c5da71fe768411ef74624569aea781281c763b00.png';
import dashboardImage from 'figma:asset/aa03c5bb97495d34c4f10e5e8926126a3b7cc793.png';
import dumbbellImage from 'figma:asset/72a47e05109e2148c7a05ec412801a81402a1228.png';
import bottleImage from 'figma:asset/75456a2782386faf1ee19fe2120163fef698a2eb.png';

interface AuraCoreLandingProps {
  onNavigate: (page: string) => void;
}

export function AuraCoreLanding({ onNavigate }: AuraCoreLandingProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      id: 'ai-powered-training',
      icon: Brain,
      title: "AI-Powered Training",
      description: "Personalized workout plans that evolve with your goals and progress",
      gradient: "from-cyan-500 to-teal-500"
    },
    {
      id: 'smart-meal-plans',
      icon: Utensils,
      title: "Smart Meal Plans",
      description: "Nutrition customized to your dietary needs, preferences, and daily activity",
      gradient: "from-violet-500 to-purple-500"
    },
    {
      id: 'medical-safeguards',
      icon: Shield,
      title: "Medical Safeguards",
      description: "Automatically adjusts routines for chronic conditions or temporary exceptions",
      gradient: "from-indigo-500 to-blue-500"
    },
    {
      id: 'posture-detection',
      icon: Camera,
      title: "Posture Detection",
      description: "Real-time AI feedback to correct your form and prevent injuries",
      gradient: "from-teal-500 to-emerald-500"
    },
    {
      id: 'ai-assistant',
      icon: MessageCircle,
      title: "AI Assistant",
      description: "Always-on voice chat to answer fitness, nutrition, or recovery questions",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      id: 'progress-tracking',
      icon: Activity,
      title: "Progress Tracking",
      description: "Advanced analytics and visual dashboards to monitor growth over time",
      gradient: "from-blue-500 to-cyan-500"
    }
  ];

  const testimonials = [
    {
      name: "Maya Rodriguez",
      role: "Wellness Enthusiast",
      content: "AuraCore transformed my entire approach to health. The AI truly understands my needs and adapts perfectly.",
      rating: 5,
      avatar: "MR"
    },
    {
      name: "James Chen",
      role: "Fitness Professional",
      content: "The posture detection feature is revolutionary. My clients have seen incredible improvements in form and results.",
      rating: 5,
      avatar: "JC"
    },
    {
      name: "Sophia Williams",
      role: "Busy Executive",
      content: "Finally, a wellness platform that actually fits into my hectic schedule. The AI assistant is like having a personal coach 24/7.",
      rating: 5,
      avatar: "SW"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 relative overflow-hidden">
      {/* Animated background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Circuit line pattern overlay */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, rgba(99, 102, 241, 0.3) 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }}></div>

      {/* Navigation */}
      <nav className="relative z-50 px-4 sm:px-6 py-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 px-4 sm:px-6 py-4 shadow-2xl shadow-teal-500/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-teal-400 to-violet-600 p-2 rounded-xl shadow-lg shadow-teal-500/50">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <span className="text-white text-xl font-semibold">AuraCore</span>
                  <p className="text-xs text-teal-300 hidden sm:block">Wellness that understands you</p>
                </div>
              </div>
              
              {/* Desktop Menu */}
              <div className="hidden lg:flex items-center gap-8">
                <a href="#about" className="text-white/70 hover:text-teal-300 transition-colors">About</a>
                <a href="#features" className="text-white/70 hover:text-teal-300 transition-colors">Features</a>
                <a href="#dashboard" className="text-white/70 hover:text-teal-300 transition-colors">Dashboard</a>
                <a href="#testimonials" className="text-white/70 hover:text-teal-300 transition-colors">Testimonials</a>
                <Button 
                  onClick={() => onNavigate('auth')}
                  className="bg-gradient-to-r from-teal-500 to-violet-600 hover:from-teal-600 hover:to-violet-700 text-white border-0 shadow-lg shadow-teal-500/30"
                >
                  Get Started
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>

              {/* Mobile Menu Button */}
              <button 
                className="lg:hidden text-white"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="lg:hidden mt-4 pt-4 border-t border-white/10"
              >
                <div className="flex flex-col gap-4">
                  <a href="#about" className="text-white/70 hover:text-teal-300 transition-colors">About</a>
                  <a href="#features" className="text-white/70 hover:text-teal-300 transition-colors">Features</a>
                  <a href="#dashboard" className="text-white/70 hover:text-teal-300 transition-colors">Dashboard</a>
                  <a href="#testimonials" className="text-white/70 hover:text-teal-300 transition-colors">Testimonials</a>
                  <Button 
                    onClick={() => onNavigate('auth')}
                    className="bg-gradient-to-r from-teal-500 to-violet-600 hover:from-teal-600 hover:to-violet-700 text-white border-0 w-full shadow-lg shadow-teal-500/30"
                  >
                    Get Started
                    <ChevronRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 px-4 sm:px-6 py-12 sm:py-20 lg:py-32">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block bg-gradient-to-r from-teal-500/20 to-violet-500/20 backdrop-blur-xl border border-teal-400/30 rounded-full px-4 py-2 mb-6 shadow-lg shadow-teal-500/20">
                <span className="text-teal-300 text-sm flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  AI Wellness Companion
                </span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                Wellness that
                <span className="bg-gradient-to-r from-teal-400 via-violet-400 to-indigo-400 bg-clip-text text-transparent"> understands you</span>
              </h1>
              
              <p className="text-lg sm:text-xl text-white/70 mb-8 leading-relaxed">
                AuraCore is your AI wellness companion — combining fitness, nutrition, and health intelligence 
                into one adaptive platform that evolves with your journey.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={() => onNavigate('auth')}
                  className="bg-gradient-to-r from-teal-500 to-violet-600 hover:from-teal-600 hover:to-violet-700 text-white border-0 text-lg px-8 py-6 shadow-xl shadow-teal-500/30"
                >
                  Get Started
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button 
                  onClick={() => {
                    const element = document.getElementById('features');
                    element?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-white/5 backdrop-blur-xl border-white/20 text-white hover:bg-white/10 text-lg px-8 py-6 shadow-xl"
                >
                  Explore Features
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-4 sm:gap-8">
                <div>
                  <div className="text-2xl sm:text-3xl text-white mb-1 bg-gradient-to-r from-teal-400 to-violet-400 bg-clip-text text-transparent">50K+</div>
                  <div className="text-white/60 text-xs sm:text-sm">Active Users</div>
                </div>
                <div className="border-l border-white/20 pl-4 sm:pl-8">
                  <div className="text-2xl sm:text-3xl text-white mb-1 bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">98%</div>
                  <div className="text-white/60 text-xs sm:text-sm">Success Rate</div>
                </div>
                <div className="border-l border-white/20 pl-4 sm:pl-8">
                  <div className="text-2xl sm:text-3xl text-white mb-1 bg-gradient-to-r from-indigo-400 to-teal-400 bg-clip-text text-transparent">4.9★</div>
                  <div className="text-white/60 text-xs sm:text-sm">User Rating</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl rounded-3xl border border-white/10 p-6 sm:p-8 shadow-2xl shadow-teal-500/20">
                <img 
                  src={heroImage}
                  alt="Woman working out - fitness journey"
                  className="rounded-2xl w-full h-auto object-cover"
                />
                
                {/* Floating stats */}
                <motion.div 
                  className="absolute -top-4 -left-4 bg-gradient-to-br from-teal-500/90 to-emerald-600/90 backdrop-blur-xl rounded-2xl p-4 shadow-xl border border-white/20"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-white/20 p-2 rounded-lg">
                      <Heart className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-white text-xs">Heart Rate</div>
                      <div className="text-white text-lg">124 BPM</div>
                    </div>
                  </div>
                </motion.div>

                <motion.div 
                  className="absolute -bottom-4 -right-4 bg-gradient-to-br from-violet-500/90 to-purple-600/90 backdrop-blur-xl rounded-2xl p-4 shadow-xl border border-white/20"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="bg-white/20 p-2 rounded-lg">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-white text-xs">AI Score</div>
                      <div className="text-white text-lg">94%</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative z-10 px-4 sm:px-6 py-12 sm:py-20">
        {/* Decorative equipment in section */}
        <motion.img
          src={bottleImage}
          alt=""
          className="absolute top-10 right-4 lg:right-16 w-20 h-20 lg:w-32 lg:h-32 opacity-35 hidden md:block pointer-events-none"
          style={{ mixBlendMode: 'lighten' }}
          animate={{ y: [0, -15, 0], rotate: [0, 12, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative order-2 lg:order-1"
            >
              <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden shadow-2xl shadow-violet-500/20">
                <img 
                  src={transformationImage}
                  alt="Before and after fitness transformation results"
                  className="rounded-2xl w-full h-auto object-cover object-center"
                  style={{ objectPosition: 'center 35%' }}
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <div className="inline-block bg-gradient-to-r from-violet-500/20 to-indigo-500/20 backdrop-blur-xl border border-violet-400/30 rounded-full px-4 py-2 mb-6">
                <span className="text-violet-300 text-sm">Intelligent Adaptation</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-6">
                Your health journey,
                <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent"> intelligently guided</span>
              </h2>
              
              <p className="text-lg text-white/70 mb-6 leading-relaxed">
                AuraCore leverages cutting-edge AI to create a wellness experience that's uniquely yours. 
                From personalized workouts to adaptive meal plans, every recommendation is tailored to your 
                goals, preferences, and health conditions.
              </p>

              <p className="text-lg text-white/70 mb-8 leading-relaxed">
                Our platform doesn't just track your progress — it understands it, learns from it, 
                and evolves with you to ensure you're always moving forward safely and effectively.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <div className="bg-gradient-to-br from-teal-500/20 to-emerald-500/20 p-2 rounded-lg mt-1">
                    <CheckCircle2 className="w-5 h-5 text-teal-400" />
                  </div>
                  <div>
                    <h4 className="text-white mb-1">Adaptive AI</h4>
                    <p className="text-white/60 text-sm">Learns and evolves with you</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-gradient-to-br from-violet-500/20 to-purple-500/20 p-2 rounded-lg mt-1">
                    <CheckCircle2 className="w-5 h-5 text-violet-400" />
                  </div>
                  <div>
                    <h4 className="text-white mb-1">Health-First</h4>
                    <p className="text-white/60 text-sm">Prioritizes your wellbeing</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 px-4 sm:px-6 py-12 sm:py-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <div className="inline-block bg-gradient-to-r from-teal-500/20 to-violet-500/20 backdrop-blur-xl border border-teal-400/30 rounded-full px-4 py-2 mb-6">
              <span className="text-teal-300 text-sm">Comprehensive Features</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-4">
              Everything you need for
              <span className="bg-gradient-to-r from-teal-400 to-violet-400 bg-clip-text text-transparent"> complete wellness</span>
            </h2>
            <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto">
              Six powerful features working together to transform your health journey
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={() => onNavigate(feature.id)}
                className="group bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 sm:p-8 hover:bg-white/10 transition-all hover:scale-105 cursor-pointer shadow-xl hover:shadow-2xl hover:shadow-teal-500/20"
              >
                <div className={`bg-gradient-to-br ${feature.gradient} w-14 h-14 rounded-xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg sm:text-xl text-white mb-3 group-hover:text-teal-300 transition-colors">{feature.title}</h3>
                <p className="text-white/60 mb-4">{feature.description}</p>
                <button className="text-teal-400 hover:text-teal-300 transition-colors flex items-center gap-2 text-sm">
                  Learn More
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard Showcase Section */}
      <section id="dashboard" className="relative z-10 px-4 sm:px-6 py-12 sm:py-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-4">
              Your personal
              <span className="bg-gradient-to-r from-indigo-400 to-teal-400 bg-clip-text text-transparent"> wellness dashboard</span>
            </h2>
            <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto">
              Real-time insights, progress tracking, and AI recommendations — all in one beautiful interface
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-violet-600 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <div className="relative bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl rounded-3xl border border-white/10 p-4 sm:p-8 shadow-2xl overflow-hidden">
              <img 
                src={dashboardImage}
                alt="Personal Wellness Dashboard"
                className="rounded-2xl w-full h-auto object-cover"
                style={{ 
                  objectPosition: 'center center',
                  clipPath: 'inset(2% 1% 3% 1%)'
                }}
              />
              
              {/* Floating dashboard elements */}
              <motion.div 
                className="absolute top-8 left-8 bg-gradient-to-br from-teal-500/90 to-emerald-600/90 backdrop-blur-xl rounded-xl p-3 shadow-xl border border-white/20 hidden sm:block"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-white" />
                  <span className="text-white text-sm">Progress +23%</span>
                </div>
              </motion.div>

              <motion.div 
                className="absolute bottom-8 right-8 bg-gradient-to-br from-violet-500/90 to-purple-600/90 backdrop-blur-xl rounded-xl p-3 shadow-xl border border-white/20 hidden sm:block"
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              >
                <div className="flex items-center gap-2">
                  <Brain className="w-4 h-4 text-white" />
                  <span className="text-white text-sm">AI Active</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="relative z-10 px-4 sm:px-6 py-12 sm:py-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <div className="inline-block bg-gradient-to-r from-violet-500/20 to-indigo-500/20 backdrop-blur-xl border border-violet-400/30 rounded-full px-4 py-2 mb-6">
              <span className="text-violet-300 text-sm">User Stories</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-4">
              Loved by thousands
              <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent"> worldwide</span>
            </h2>
            <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto">
              Join our community of wellness enthusiasts achieving their goals with AuraCore
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6 sm:p-8 shadow-xl hover:bg-white/10 hover:scale-105 transition-all"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-teal-400 text-teal-400" />
                  ))}
                </div>
                <p className="text-white/80 mb-6 italic text-sm sm:text-base">"{testimonial.content}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-teal-500 to-violet-600 rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white text-sm">{testimonial.avatar}</span>
                  </div>
                  <div>
                    <div className="text-white text-sm sm:text-base">{testimonial.name}</div>
                    <div className="text-white/60 text-xs sm:text-sm">{testimonial.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 px-4 sm:px-6 py-12 sm:py-20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-violet-600 rounded-3xl blur-2xl opacity-30 group-hover:opacity-40 transition-opacity"></div>
            <div className="relative bg-gradient-to-br from-teal-600/20 to-violet-600/20 backdrop-blur-xl rounded-3xl border border-white/20 p-8 sm:p-12 text-center shadow-2xl">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white mb-4">
                Start your personalized journey today
              </h2>
              <p className="text-lg sm:text-xl text-white/70 mb-8 max-w-2xl mx-auto">
                Join thousands of users transforming their wellness with AI-powered guidance and support
              </p>
              <Button 
                onClick={() => onNavigate('auth')}
                className="bg-gradient-to-r from-teal-500 to-violet-600 hover:from-teal-600 hover:to-violet-700 text-white border-0 text-lg px-12 py-6 shadow-xl shadow-teal-500/30"
              >
                Join AuraCore Now
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-4 sm:px-6 py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-gradient-to-br from-teal-400 to-violet-600 p-2 rounded-xl shadow-lg shadow-teal-500/50">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <span className="text-white text-xl font-semibold">AuraCore</span>
                </div>
              </div>
              <p className="text-white/60 text-sm">Wellness that understands you. Your AI-powered companion for a healthier tomorrow.</p>
            </div>
            
            <div>
              <h4 className="text-white mb-4">Features</h4>
              <ul className="space-y-2 text-white/60 text-sm">
                <li><button onClick={() => onNavigate('ai-powered-training')} className="hover:text-teal-300 transition-colors">AI-Powered Training</button></li>
                <li><button onClick={() => onNavigate('smart-meal-plans')} className="hover:text-teal-300 transition-colors">Smart Meal Plans</button></li>
                <li><button onClick={() => onNavigate('medical-safeguards')} className="hover:text-teal-300 transition-colors">Medical Safeguards</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white mb-4">More Features</h4>
              <ul className="space-y-2 text-white/60 text-sm">
                <li><button onClick={() => onNavigate('posture-detection')} className="hover:text-teal-300 transition-colors">Posture Detection</button></li>
                <li><button onClick={() => onNavigate('ai-assistant')} className="hover:text-teal-300 transition-colors">AI Assistant</button></li>
                <li><button onClick={() => onNavigate('progress-tracking')} className="hover:text-teal-300 transition-colors">Progress Tracking</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white mb-4">Company</h4>
              <ul className="space-y-2 text-white/60 text-sm">
                <li><a href="#about" className="hover:text-teal-300 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-teal-300 transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-teal-300 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 text-center text-white/60 text-sm">
            <p>© 2025 AuraCore. All rights reserved. Wellness that understands you.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
