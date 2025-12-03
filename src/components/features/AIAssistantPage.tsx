import { motion } from 'motion/react';
import { MessageCircle, ArrowLeft, CheckCircle2, Mic, Brain, Clock, Sparkles } from 'lucide-react';
import { Button } from '../ui/button';
import assistantImage from 'figma:asset/a45631f6ce9e2da663e44d0acd9737b3875b61c0.png';

interface AIAssistantPageProps {
  onBack: () => void;
  onGetStarted: () => void;
}

export function AIAssistantPage({ onBack, onGetStarted }: AIAssistantPageProps) {
  const benefits = [
    "24/7 availability for all your wellness questions",
    "Voice and text-based interaction options",
    "Personalized advice based on your profile and goals",
    "Instant answers about workouts, nutrition, and recovery",
    "Motivation and accountability support",
    "Exercise demonstration and technique guidance"
  ];

  const technologies = [
    { icon: MessageCircle, title: "Natural Language", desc: "Conversational AI" },
    { icon: Mic, title: "Voice Recognition", desc: "Hands-free interaction" },
    { icon: Brain, title: "Context Awareness", desc: "Remembers your journey" },
    { icon: Sparkles, title: "Smart Responses", desc: "Personalized guidance" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, rgba(168, 85, 247, 0.3) 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }}></div>

      {/* Content */}
      <div className="relative z-10 px-4 sm:px-6 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto">
          {/* Back button */}
          <Button
            onClick={onBack}
            variant="outline"
            className="mb-8 bg-white/5 backdrop-blur-xl border-white/20 text-white hover:bg-white/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>

          {/* Hero */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-3 bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-xl border border-purple-400/30 rounded-full px-6 py-3 mb-6 shadow-lg">
              <MessageCircle className="w-6 h-6 text-purple-400" />
              <span className="text-purple-300">AI Assistant</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl text-white mb-6 leading-tight">
              Your 24/7 AI fitness guide
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"> with voice support</span>
            </h1>

            <p className="text-lg sm:text-xl text-white/70 max-w-3xl mx-auto mb-8">
              Get instant answers to your wellness questions anytime, anywhere. Our AI assistant understands 
              your journey and provides personalized guidance through voice or text.
            </p>

            <Button
              onClick={onGetStarted}
              className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white border-0 text-lg px-8 py-6 shadow-xl shadow-purple-500/30"
            >
              Chat with AI
            </Button>
          </motion.div>

          {/* Visual mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mb-16"
          >
            <div className="relative bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden shadow-2xl shadow-purple-500/20">
              <img 
                src={assistantImage}
                alt="AI Fitness Assistant with Voice Support"
                className="rounded-2xl w-full h-auto object-cover"
              />

              {/* Floating elements */}
              <motion.div 
                className="absolute top-6 left-6 bg-gradient-to-br from-purple-500/90 to-pink-600/90 backdrop-blur-xl rounded-xl p-4 shadow-xl border border-white/20"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5 text-white" />
                  <div>
                    <div className="text-white text-xs">AI Status</div>
                    <div className="text-white">Online</div>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                className="absolute bottom-6 right-6 bg-gradient-to-br from-pink-500/90 to-purple-600/90 backdrop-blur-xl rounded-xl p-4 shadow-xl border border-white/20"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
              >
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-white" />
                  <div>
                    <div className="text-white text-xs">Response Time</div>
                    <div className="text-white">{'<1 sec'}</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Benefits */}
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl text-white mb-6">
                Key Benefits
              </h2>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 p-2 rounded-lg mt-1 flex-shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-purple-400" />
                    </div>
                    <span className="text-white/80">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl text-white mb-6">
                Technologies Used
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {technologies.map((tech, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white/5 backdrop-blur-xl rounded-xl border border-white/10 p-6 hover:bg-white/10 transition-all"
                  >
                    <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 w-12 h-12 rounded-lg flex items-center justify-center mb-3">
                      <tech.icon className="w-6 h-6 text-purple-400" />
                    </div>
                    <h4 className="text-white mb-2">{tech.title}</h4>
                    <p className="text-white/60 text-sm">{tech.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center bg-gradient-to-br from-purple-600/20 to-pink-600/20 backdrop-blur-xl rounded-3xl border border-white/20 p-8 sm:p-12 shadow-2xl"
          >
            <h2 className="text-3xl sm:text-4xl text-white mb-4">
              Ready for instant guidance?
            </h2>
            <p className="text-lg text-white/70 mb-8 max-w-2xl mx-auto">
              Get personalized support whenever you need it with your AI wellness companion
            </p>
            <Button
              onClick={onGetStarted}
              className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white border-0 text-lg px-12 py-6 shadow-xl shadow-purple-500/30"
            >
              Start Now
            </Button>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
