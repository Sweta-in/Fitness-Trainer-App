# AuraCore - Wellness That Understands You

## Overview

**AuraCore** is a modern, AI-powered wellness and fitness web application featuring a futuristic design with dark glass morphism aesthetic. The platform combines fitness tracking, personalized nutrition, health safeguards, posture detection, AI assistance, and comprehensive progress analytics into one adaptive wellness companion.

## Project Details

- **Name:** AuraCore
- **Tagline:** Wellness that understands you
- **Design Style:** Futuristic minimalism with dark glass morphism
- **Color Palette:** Turquoise (#14B8A6), Violet (#8B5CF6), and Indigo (#6366F1)
- **Typography:** Inter, Poppins, or DM Sans (bold headers, light body text)

## Features

### 🎯 Main Landing Page
A comprehensive landing page with:
- **Hero Section:** Full-screen gradient banner with animated mockup and floating stats
- **About Section:** Introduction to AuraCore's intelligent adaptation
- **Features Overview:** Six gradient cards with glowing borders linking to feature pages
- **Dashboard Showcase:** Interactive preview with parallax effects
- **Testimonials:** User reviews in gradient-glow cards with carousel
- **CTA Section:** Full-width gradient call-to-action
- **Footer:** Dark theme with navigation and quick links

### 📱 Six Feature Subpages

#### 1. AI-Powered Training (`/ai-powered-training`)
- **Gradient:** Teal to Cyan
- **Description:** Smart, adaptive workouts powered by AI that evolve with your progress
- **Key Features:**
  - Personalized workout plans
  - Real-time adjustments
  - Exercise variations
  - Progressive overload optimization

#### 2. Smart Meal Plans (`/smart-meal-plans`)
- **Gradient:** Violet to Purple
- **Description:** Personalized nutrition intelligence designed for your unique needs
- **Key Features:**
  - Custom nutrition based on goals
  - Automatic calorie calculations
  - Dietary restriction accommodation
  - Meal timing optimization

#### 3. Medical Safeguards (`/medical-safeguards`)
- **Gradient:** Indigo to Blue
- **Description:** Intelligent health adaptation that cares about your wellbeing
- **Key Features:**
  - Automatic workout adjustments
  - Temporary exception handling
  - Safe exercise recommendations
  - Recovery period optimization

#### 4. Posture Detection (`/posture-detection`)
- **Gradient:** Teal to Emerald
- **Description:** Real-time posture correction with computer vision feedback
- **Key Features:**
  - Real-time posture analysis
  - Instant form feedback
  - Computer vision tracking
  - Technique scoring

#### 5. AI Assistant (`/ai-assistant`)
- **Gradient:** Purple to Pink
- **Description:** 24/7 AI fitness guide with voice-based support
- **Key Features:**
  - Voice and text interaction
  - Personalized advice
  - Instant workout/nutrition answers
  - Motivation support

#### 6. Progress Tracking (`/progress-tracking`)
- **Gradient:** Blue to Cyan
- **Description:** Data-driven progress analytics with interactive charts
- **Key Features:**
  - Comprehensive analytics
  - Visual dashboards
  - Goal monitoring
  - AI-powered insights

## Technical Stack

### Frontend Framework
- **React 18.3.1** with TypeScript
- **Vite 5.1.0** for build tooling

### Styling
- **Tailwind CSS 4.0** for utility-first styling
- Dark glass morphism with backdrop blur effects
- Gradient overlays and glowing accents
- Responsive design for all screen sizes

### Animation & Interactions
- **Motion (Framer Motion) 10.16.0** for smooth animations
- Scroll-triggered animations
- Hover effects and transitions
- Floating particle animations

### UI Components
- **Lucide React** for consistent iconography
- **Recharts** for data visualization
- **Sonner** for toast notifications
- Custom UI component library

## Project Structure

```
AuraCore/
├── components/
│   ├── AuraCoreLanding.tsx          # Main landing page
│   ├── features/
│   │   ├── AIPoweredTraining.tsx    # Feature page 1
│   │   ├── SmartMealPlans.tsx       # Feature page 2
│   │   ├── MedicalSafeguards.tsx    # Feature page 3
│   │   ├── PostureDetectionPage.tsx # Feature page 4
│   │   ├── AIAssistantPage.tsx      # Feature page 5
│   │   └── ProgressTrackingPage.tsx # Feature page 6
│   ├── Authentication.tsx           # Login/Signup
│   ├── Dashboard.tsx                # Main dashboard
│   ├── UserProfile.tsx              # User profile
│   ├── GoalSelection.tsx            # Goal setting
│   ├── MealWorkoutPlanner.tsx       # Meal/workout planning
│   ├── MedicalExceptions.tsx        # Health exceptions
│   ├── PostureDetection.tsx         # Posture detection tool
│   ├── AIChatbot.tsx                # AI assistant
│   └── ui/                          # Reusable UI components
├── styles/
│   └── globals.css                  # Global styles & Tailwind config
├── App.tsx                          # Main app with routing
├── main.tsx                         # App entry point
└── index.html                       # HTML template
```

## Installation & Setup

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Run Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Step 3: Build for Production
```bash
npm run build
```

## Navigation Flow

```
Landing Page (AuraCoreLanding)
    ↓
    ├─→ Feature Pages (6 dedicated pages)
    │   ├─→ AI-Powered Training
    │   ├─→ Smart Meal Plans
    │   ├─→ Medical Safeguards
    │   ├─→ Posture Detection
    │   ├─→ AI Assistant
    │   └─→ Progress Tracking
    │
    └─→ Get Started → Authentication
            ↓
        Dashboard (Main App)
            ├─→ User Profile
            ├─→ Goal Selection
            ├─→ Meal/Workout Planner
            ├─→ Medical Exceptions
            ├─→ Posture Detection Tool
            └─→ AI Chatbot
```

## Design Elements

### Color Gradients
- **Primary:** Teal (#14B8A6) to Violet (#8B5CF6)
- **Accent 1:** Violet to Purple
- **Accent 2:** Indigo to Blue
- **Accent 3:** Blue to Cyan
- **Background:** Slate-950 via Indigo-950 to Slate-900

### Glass Morphism Effects
- `backdrop-blur-xl` for blur effects
- `bg-white/5` to `bg-white/10` for transparency
- `border border-white/10` to `border-white/20` for subtle borders
- `shadow-2xl shadow-{color}-500/20` for glowing shadows

### Animations
- Floating elements with y-axis motion
- Pulse animations for background gradients
- Hover scale and color transitions
- Scroll-triggered fade-in effects
- Circuit line pattern overlays

## Responsiveness

All components are fully responsive with breakpoints:
- **Mobile:** < 640px (sm)
- **Tablet:** 640px - 1024px (md/lg)
- **Desktop:** > 1024px (lg/xl)

Features:
- Mobile-first design approach
- Collapsible navigation menu
- Stacked layouts on smaller screens
- Optimized typography scaling
- Touch-friendly interactions

## Key Features Implementation

### Smooth Scrolling
```typescript
<a href="#features" className="...">
// Smooth scroll behavior built-in
```

### Interactive Navigation
- Click on feature cards to navigate to detailed pages
- Back buttons on all feature pages
- "Get Started" buttons lead to authentication
- Footer links for quick navigation

### Animations
```typescript
<motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
>
```

### Floating Stats
```typescript
<motion.div 
  animate={{ y: [0, -10, 0] }}
  transition={{ duration: 3, repeat: Infinity }}
>
```

## Deployment

The application is ready for deployment to:
- **Vercel** (recommended for Next.js/React)
- **Netlify** (static site hosting)
- **Firebase Hosting**
- **AWS Amplify**

Build command: `npm run build`
Output directory: `dist`

## Future Enhancements

- [ ] Add actual video demonstrations
- [ ] Implement newsletter signup
- [ ] Add blog/resources section
- [ ] Create pricing page
- [ ] Implement real backend with Supabase
- [ ] Add more interactive dashboard elements
- [ ] Create mobile app version
- [ ] Add social media integration

## Credits

- **Design Inspiration:** FitFlow design aesthetic
- **Icons:** Lucide React
- **Images:** Unsplash
- **Animations:** Motion (Framer Motion)
- **UI Framework:** React + Tailwind CSS

## License

This project is for portfolio/demonstration purposes.

---

**Built with ❤️ using React, Tailwind CSS, and AI-powered design principles**

*AuraCore - Wellness that understands you.*
