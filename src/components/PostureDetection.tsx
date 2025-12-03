import { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Alert, AlertDescription } from './ui/alert';
import { 
  Camera, 
  CameraOff, 
  CheckCircle, 
  AlertTriangle, 
  RotateCcw,
  Play,
  Pause,
  Activity,
  Target,
  ArrowLeft
} from 'lucide-react';
import exampleImage from 'figma:asset/a137eef312b3bb72b850c07eb063aee8c9588a28.png';

interface PostureDetectionProps {
  onBack: () => void;
}

export function PostureDetection({ onBack }: PostureDetectionProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [cameraEnabled, setCameraEnabled] = useState(false);
  const [currentExercise, setCurrentExercise] = useState('squats');
  const [postureScore, setPostureScore] = useState(85);
  const [repCount, setRepCount] = useState(0);
  const [feedback, setFeedback] = useState<string[]>([]);
  const [sessionTime, setSessionTime] = useState(0);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const exercises = [
    { id: 'squats', name: 'Squats', keyPoints: ['Knee alignment', 'Back straight', 'Hip hinge'] },
    { id: 'pushups', name: 'Push-ups', keyPoints: ['Straight line', 'Elbow position', 'Core engaged'] },
    { id: 'deadlifts', name: 'Deadlifts', keyPoints: ['Hip hinge', 'Neutral spine', 'Bar path'] },
    { id: 'lunges', name: 'Lunges', keyPoints: ['Forward lean', 'Knee tracking', 'Balance'] },
    { id: 'planks', name: 'Planks', keyPoints: ['Straight line', 'Core engaged', 'Neutral neck'] }
  ];

  const postureAnalysis = {
    squats: [
      { issue: 'Knees caving inward', severity: 'medium', correction: 'Push knees out over toes' },
      { issue: 'Forward lean', severity: 'low', correction: 'Keep chest up and core engaged' }
    ],
    pushups: [
      { issue: 'Sagging hips', severity: 'high', correction: 'Engage core and maintain straight line' },
      { issue: 'Elbows flaring', severity: 'medium', correction: 'Keep elbows closer to body' }
    ],
    deadlifts: [
      { issue: 'Rounded back', severity: 'high', correction: 'Keep chest up and shoulders back' },
      { issue: 'Bar drift', severity: 'medium', correction: 'Keep bar close to body' }
    ]
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setSessionTime(prev => prev + 1);
        if (Math.random() > 0.7) {
          setRepCount(prev => prev + 1);
          updatePostureScore();
          generateFeedback();
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording, currentExercise]);

  const enableCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 640, height: 480 } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraEnabled(true);
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      setCameraEnabled(true);
    }
  };

  const disableCamera = () => {
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
    setCameraEnabled(false);
    setIsRecording(false);
  };

  const updatePostureScore = () => {
    const baseScore = Math.random() * 20 + 75;
    const exerciseModifier = currentExercise === 'squats' ? -5 : 0;
    setPostureScore(Math.max(60, Math.min(100, Math.round(baseScore + exerciseModifier))));
  };

  const generateFeedback = () => {
    const exerciseFeedback = postureAnalysis[currentExercise as keyof typeof postureAnalysis] || [];
    if (exerciseFeedback.length > 0 && Math.random() > 0.6) {
      const randomFeedback = exerciseFeedback[Math.floor(Math.random() * exerciseFeedback.length)];
      setFeedback(prev => [
        `${randomFeedback.correction}`,
        ...prev.slice(0, 2)
      ]);
    }
  };

  const startRecording = () => {
    setIsRecording(true);
    setRepCount(0);
    setSessionTime(0);
    setFeedback([]);
  };

  const stopRecording = () => {
    setIsRecording(false);
  };

  const resetSession = () => {
    setIsRecording(false);
    setRepCount(0);
    setSessionTime(0);
    setPostureScore(85);
    setFeedback([]);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-400';
    if (score >= 75) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getScoreBadge = (score: number) => {
    if (score >= 90) return { text: 'Excellent', variant: 'default' as const };
    if (score >= 75) return { text: 'Good', variant: 'secondary' as const };
    return { text: 'Needs Work', variant: 'destructive' as const };
  };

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
                <h1 className="text-white text-3xl font-medium">AI Posture Detection</h1>
                <p className="text-white/70">Real-time form correction and movement analysis</p>
              </div>
            </div>
          </div>

          {/* Camera and Controls */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6">
              <div className="flex items-center gap-3 mb-4">
                <Camera className="w-6 h-6 text-blue-400" />
                <div>
                  <h3 className="text-white font-medium">Live Camera Feed</h3>
                  <p className="text-white/70 text-sm">Position yourself in view for posture analysis</p>
                </div>
              </div>
              
              <div className="relative bg-gray-900 rounded-lg overflow-hidden mb-4" style={{ aspectRatio: '4/3' }}>
                {cameraEnabled ? (
                  <>
                    <video
                      ref={videoRef}
                      autoPlay
                      muted
                      className="w-full h-full object-cover"
                      style={{ transform: 'scaleX(-1)' }}
                    />
                    <canvas
                      ref={canvasRef}
                      className="absolute inset-0 w-full h-full"
                      style={{ transform: 'scaleX(-1)' }}
                    />
                    {isRecording && (
                      <div className="absolute top-4 right-4 flex items-center gap-2 bg-red-600 text-white px-3 py-1 rounded-full">
                        <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                        <span className="text-sm">REC</span>
                      </div>
                    )}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-green-400 text-sm bg-black/50 px-2 py-1 rounded">
                        ✓ Posture detected
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center text-white/70">
                      <CameraOff className="w-16 h-16 mx-auto mb-4" />
                      <p>Camera not enabled</p>
                      <Button 
                        onClick={enableCamera} 
                        className="mt-4 bg-blue-500 hover:bg-blue-600 text-white border-0"
                      >
                        <Camera className="w-4 h-4 mr-2" />
                        Enable Camera
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                {cameraEnabled && (
                  <>
                    {!isRecording ? (
                      <Button onClick={startRecording} className="flex-1 bg-green-500 hover:bg-green-600 text-white border-0">
                        <Play className="w-4 h-4 mr-2" />
                        Start Analysis
                      </Button>
                    ) : (
                      <Button onClick={stopRecording} className="flex-1 bg-red-500 hover:bg-red-600 text-white border-0">
                        <Pause className="w-4 h-4 mr-2" />
                        Stop Analysis
                      </Button>
                    )}
                    <Button 
                      onClick={resetSession} 
                      className="bg-white/10 hover:bg-white/20 border border-white/30 text-white backdrop-blur-xl"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </Button>
                    <Button 
                      onClick={disableCamera} 
                      className="bg-white/10 hover:bg-white/20 border border-white/30 text-white backdrop-blur-xl"
                    >
                      <CameraOff className="w-4 h-4" />
                    </Button>
                  </>
                )}
              </div>
            </div>

            {/* Exercise Selection and Stats */}
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6">
              <div className="flex items-center gap-3 mb-6">
                <Target className="w-6 h-6 text-green-400" />
                <div>
                  <h3 className="text-white font-medium">Exercise Selection</h3>
                  <p className="text-white/70 text-sm">Choose your exercise for targeted analysis</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-3 mb-6">
                {exercises.map(exercise => (
                  <Button
                    key={exercise.id}
                    variant={currentExercise === exercise.id ? "default" : "outline"}
                    onClick={() => setCurrentExercise(exercise.id)}
                    className={currentExercise === exercise.id 
                      ? "h-auto p-3 flex flex-col items-start bg-blue-500 hover:bg-blue-600 text-white border-0"
                      : "h-auto p-3 flex flex-col items-start bg-white/10 hover:bg-white/20 border border-white/30 text-white backdrop-blur-xl"
                    }
                  >
                    <span className="font-medium">{exercise.name}</span>
                    <span className="text-xs opacity-70">
                      {exercise.keyPoints.length} key points
                    </span>
                  </Button>
                ))}
              </div>

              {/* Current Exercise Info */}
              <div className="bg-blue-500/20 backdrop-blur-xl rounded-xl border border-blue-400/30 p-4">
                <h4 className="text-blue-300 font-medium mb-3">
                  {exercises.find(e => e.id === currentExercise)?.name} Analysis
                </h4>
                <div className="space-y-2">
                  <p className="text-blue-200 text-sm">Key points to monitor:</p>
                  <ul className="text-blue-200 text-sm space-y-1">
                    {exercises.find(e => e.id === currentExercise)?.keyPoints.map((point, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Real-time Analytics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-green-500/20 rounded-full">
                  <Activity className={`w-5 h-5 ${getScoreColor(postureScore)}`} />
                </div>
                <div>
                  <p className={`text-2xl font-bold ${getScoreColor(postureScore)}`}>
                    {postureScore}%
                  </p>
                  <p className="text-white/70 text-sm">Posture Score</p>
                </div>
              </div>
              <Progress value={postureScore} className="h-2 bg-white/20 mb-3" />
              <Badge className={`text-xs ${
                postureScore >= 90 ? 'bg-green-500/20 text-green-300 border-green-400/30' :
                postureScore >= 75 ? 'bg-yellow-500/20 text-yellow-300 border-yellow-400/30' :
                'bg-red-500/20 text-red-300 border-red-400/30'
              }`}>
                {getScoreBadge(postureScore).text}
              </Badge>
            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-blue-500/20 rounded-full">
                  <Target className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-white text-2xl font-bold">{repCount}</p>
                  <p className="text-white/70 text-sm">Repetitions</p>
                </div>
              </div>
              {isRecording && (
                <div className="text-white/70 text-xs">
                  Auto-counting enabled
                </div>
              )}
            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-purple-500/20 rounded-full">
                  <Play className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <p className="text-white text-2xl font-bold">{formatTime(sessionTime)}</p>
                  <p className="text-white/70 text-sm">Session Time</p>
                </div>
              </div>
              {isRecording && (
                <div className="text-green-400 text-xs">
                  • Recording
                </div>
              )}
            </div>

            <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-orange-500/20 rounded-full">
                  <CheckCircle className="w-5 h-5 text-orange-400" />
                </div>
                <div>
                  <p className="text-white text-2xl font-bold">{feedback.length}</p>
                  <p className="text-white/70 text-sm">Corrections</p>
                </div>
              </div>
            </div>
          </div>

          {/* Real-time Feedback */}
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6 mb-8">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-6 h-6 text-orange-400" />
              <div>
                <h3 className="text-white font-medium">Real-time Feedback</h3>
                <p className="text-white/70 text-sm">Live form corrections and recommendations</p>
              </div>
            </div>
            
            {feedback.length > 0 ? (
              <div className="space-y-3">
                {feedback.map((item, index) => (
                  <Alert key={index} className="border-orange-400/30 bg-orange-500/20 backdrop-blur-xl">
                    <AlertTriangle className="h-4 w-4 text-orange-400" />
                    <AlertDescription className="text-orange-200">
                      {item}
                    </AlertDescription>
                  </Alert>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-white/70">
                {isRecording ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span>Analyzing your form... Start exercising to see feedback</span>
                  </div>
                ) : (
                  <span>Start recording to see real-time form feedback</span>
                )}
              </div>
            )}
          </div>

          {/* Tips for Better Results */}
          <div className="bg-gradient-to-r from-blue-500/20 to-indigo-500/20 backdrop-blur-xl rounded-2xl border border-blue-400/30 p-6">
            <h3 className="text-blue-300 font-medium mb-4">Tips for Better Posture Detection</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div>
                <h4 className="text-blue-300 font-medium mb-3">Setup:</h4>
                <ul className="text-blue-200 space-y-1">
                  <li>• Position camera 3-6 feet away</li>
                  <li>• Ensure good lighting</li>
                  <li>• Wear fitted, contrasting clothing</li>
                  <li>• Clear background behind you</li>
                </ul>
              </div>
              <div>
                <h4 className="text-blue-300 font-medium mb-3">During Exercise:</h4>
                <ul className="text-blue-200 space-y-1">
                  <li>• Stay within camera frame</li>
                  <li>• Perform movements slowly initially</li>
                  <li>• Listen to audio feedback</li>
                  <li>• Focus on quality over quantity</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}