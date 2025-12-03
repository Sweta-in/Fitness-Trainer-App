import { useState } from 'react';
import { AuraCoreLanding } from './components/AuraCoreLanding';
import { AIPoweredTraining } from './components/features/AIPoweredTraining';
import { SmartMealPlans } from './components/features/SmartMealPlans';
import { MedicalSafeguards } from './components/features/MedicalSafeguards';
import { PostureDetectionPage } from './components/features/PostureDetectionPage';
import { AIAssistantPage } from './components/features/AIAssistantPage';
import { ProgressTrackingPage } from './components/features/ProgressTrackingPage';
import { Authentication } from './components/Authentication';
import { Dashboard } from './components/Dashboard';
import { UserProfile } from './components/UserProfile';
import { GoalSelection } from './components/GoalSelection';
import { MealWorkoutPlanner } from './components/MealWorkoutPlanner';
import { MedicalExceptions } from './components/MedicalExceptions';
import { PostureDetection } from './components/PostureDetection';
import { AIChatbot } from './components/AIChatbot';

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing'); // landing, feature pages, or app pages
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentSection, setCurrentSection] = useState('dashboard');
  const [user, setUser] = useState<any>(null);

  const handleLogin = (userData: any) => {
    setUser(userData);
    setIsAuthenticated(true);
    
    // If it's a new user (from signup), redirect to profile setup
    if (userData.isNewUser) {
      setCurrentSection('profile');
    } else {
      setCurrentSection('dashboard');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    setCurrentSection('dashboard');
  };

  const handleUpdateUser = (userData: any) => {
    setUser(prev => ({ ...prev, ...userData }));
  };

  const handlePageNavigation = (page: string) => {
    setCurrentPage(page);
  };

  const handleNavigation = (section: string) => {
    setCurrentSection(section);
  };

  const handleGetStarted = () => {
    setCurrentPage('auth');
  };

  // Feature pages routing
  if (currentPage === 'landing') {
    return <AuraCoreLanding onNavigate={handlePageNavigation} />;
  }

  if (currentPage === 'ai-powered-training') {
    return <AIPoweredTraining onBack={() => setCurrentPage('landing')} onGetStarted={handleGetStarted} />;
  }

  if (currentPage === 'smart-meal-plans') {
    return <SmartMealPlans onBack={() => setCurrentPage('landing')} onGetStarted={handleGetStarted} />;
  }

  if (currentPage === 'medical-safeguards') {
    return <MedicalSafeguards onBack={() => setCurrentPage('landing')} onGetStarted={handleGetStarted} />;
  }

  if (currentPage === 'posture-detection') {
    return <PostureDetectionPage onBack={() => setCurrentPage('landing')} onGetStarted={handleGetStarted} />;
  }

  if (currentPage === 'ai-assistant') {
    return <AIAssistantPage onBack={() => setCurrentPage('landing')} onGetStarted={handleGetStarted} />;
  }

  if (currentPage === 'progress-tracking') {
    return <ProgressTrackingPage onBack={() => setCurrentPage('landing')} onGetStarted={handleGetStarted} />;
  }

  // Show authentication if not logged in
  if (currentPage === 'auth' && !isAuthenticated) {
    return <Authentication onLogin={handleLogin} />;
  }

  // App pages routing (after authentication)
  const renderCurrentSection = () => {
    switch (currentSection) {
      case 'profile':
        return (
          <UserProfile
            user={user}
            onUpdateUser={handleUpdateUser}
            onBack={() => setCurrentSection('dashboard')}
          />
        );
      case 'goals':
        return (
          <GoalSelection
            user={user}
            onUpdateUser={handleUpdateUser}
            onBack={() => setCurrentSection('dashboard')}
          />
        );
      case 'meals':
      case 'workouts':
        return (
          <MealWorkoutPlanner
            user={user}
            onBack={() => setCurrentSection('dashboard')}
          />
        );
      case 'medical':
        return (
          <MedicalExceptions
            user={user}
            onUpdateUser={handleUpdateUser}
            onBack={() => setCurrentSection('dashboard')}
          />
        );
      case 'posture':
        return (
          <PostureDetection
            onBack={() => setCurrentSection('dashboard')}
          />
        );
      case 'chatbot':
        return (
          <AIChatbot
            user={user}
            onBack={() => setCurrentSection('dashboard')}
          />
        );
      default:
        return (
          <Dashboard
            user={user}
            onNavigate={handleNavigation}
            onLogout={handleLogout}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {renderCurrentSection()}
    </div>
  );
}