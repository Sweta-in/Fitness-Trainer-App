import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { 
  Heart, 
  AlertTriangle, 
  Calendar as CalendarIcon, 
  Plus, 
  Trash2,
  Activity,
  Clock,
  ArrowLeft
} from 'lucide-react';
import { format } from 'date-fns';
import exampleImage from 'figma:asset/a137eef312b3bb72b850c07eb063aee8c9588a28.png';

interface MedicalExceptionsProps {
  user: any;
  onUpdateUser: (userData: any) => void;
  onBack: () => void;
}

const permanentConditions = [
  { name: 'Diabetes Type 1', severity: 'high', adjustments: ['Low carb meals', 'Blood sugar monitoring', 'Moderate intensity workouts'] },
  { name: 'Diabetes Type 2', severity: 'high', adjustments: ['Reduced carb intake', 'Regular glucose checks', 'Weight management focus'] },
  { name: 'Hypertension', severity: 'medium', adjustments: ['Low sodium meals', 'Moderate cardio', 'Stress management exercises'] },
  { name: 'Heart Disease', severity: 'high', adjustments: ['Heart-healthy diet', 'Low intensity cardio', 'Medical supervision required'] },
  { name: 'Asthma', severity: 'medium', adjustments: ['Breathing exercises', 'Avoid high intensity bursts', 'Inhaler accessibility'] },
  { name: 'Arthritis', severity: 'medium', adjustments: ['Anti-inflammatory foods', 'Low impact exercises', 'Joint mobility focus'] },
  { name: 'Pregnancy', severity: 'high', adjustments: ['Prenatal nutrition', 'Modified exercises', 'Regular medical checkups'] },
  { name: 'Thyroid Issues', severity: 'medium', adjustments: ['Metabolism support', 'Energy-focused nutrition', 'Gentle exercise progression'] }
];

const temporaryConditions = [
  { name: 'Menstruation', duration: '3-7 days', adjustments: ['Iron-rich foods', 'Gentle exercises', 'Comfort-focused meals'] },
  { name: 'Cold/Flu', duration: '5-10 days', adjustments: ['Immune-boosting foods', 'Rest and recovery', 'Light movement only'] },
  { name: 'Fever', duration: '2-5 days', adjustments: ['Hydration focus', 'Easy-to-digest foods', 'Complete rest'] },
  { name: 'Injury Recovery', duration: '1-8 weeks', adjustments: ['Anti-inflammatory diet', 'Modified workouts', 'Physical therapy'] },
  { name: 'Stress/Anxiety', duration: '1-4 weeks', adjustments: ['Comfort foods', 'Stress-relief exercises', 'Mindfulness activities'] },
  { name: 'Digestive Issues', duration: '3-14 days', adjustments: ['BRAT diet', 'Gentle movements', 'Probiotics'] }
];

export function MedicalExceptions({ user, onUpdateUser, onBack }: MedicalExceptionsProps) {
  const [permanentList, setPermanentList] = useState(user?.medicalConditions || []);
  const [temporaryList, setTemporaryList] = useState(user?.temporaryConditions || []);
  const [selectedCondition, setSelectedCondition] = useState('');
  const [endDate, setEndDate] = useState<Date>();
  const [severity, setSeverity] = useState('');
  const [notes, setNotes] = useState('');

  const addPermanentCondition = (conditionName: string) => {
    if (conditionName && !permanentList.includes(conditionName)) {
      setPermanentList([...permanentList, conditionName]);
    }
  };

  const removePermanentCondition = (conditionName: string) => {
    setPermanentList(permanentList.filter(c => c !== conditionName));
  };

  const addTemporaryCondition = () => {
    if (selectedCondition && endDate) {
      const newCondition = {
        name: selectedCondition,
        startDate: new Date().toISOString(),
        endDate: endDate.toISOString(),
        severity,
        notes,
        id: Date.now().toString()
      };
      
      setTemporaryList([...temporaryList, newCondition]);
      setSelectedCondition('');
      setEndDate(undefined);
      setSeverity('');
      setNotes('');
    }
  };

  const removeTemporaryCondition = (conditionId: string) => {
    setTemporaryList(temporaryList.filter((c: any) => c.id !== conditionId));
  };

  const handleSave = () => {
    onUpdateUser({
      ...user,
      medicalConditions: permanentList,
      temporaryConditions: temporaryList
    });
    onBack();
  };

  const getConditionInfo = (conditionName: string) => {
    return permanentConditions.find(c => c.name === conditionName) || 
           temporaryConditions.find(c => c.name === conditionName);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-400/20 text-red-300 border-red-400/30';
      case 'medium': return 'bg-yellow-400/20 text-yellow-300 border-yellow-400/30';
      case 'low': return 'bg-green-400/20 text-green-300 border-green-400/30';
      default: return 'bg-white/20 text-white border-white/30';
    }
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
                <h1 className="text-white text-3xl font-medium">Medical Exceptions Manager</h1>
                <p className="text-white/70">
                  Manage your health conditions for personalized meal and workout adjustments
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Permanent Conditions */}
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6">
              <div className="flex items-center gap-3 mb-6">
                <Heart className="w-6 h-6 text-red-400" />
                <div>
                  <h3 className="text-white font-medium">Permanent Medical Conditions</h3>
                  <p className="text-white/70 text-sm">Long-term health conditions that affect your fitness plan</p>
                </div>
              </div>
              
              {/* Add New Condition */}
              <div className="border-2 border-dashed border-white/30 rounded-lg p-4 mb-6 backdrop-blur-xl">
                <Label className="text-white/90 mb-2 block">Add Condition</Label>
                <div className="flex gap-2">
                  <Select onValueChange={(value) => addPermanentCondition(value)}>
                    <SelectTrigger className="flex-1 bg-white/10 border border-white/30 text-white backdrop-blur-xl">
                      <SelectValue placeholder="Select a medical condition" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-900 border border-white/30 text-white">
                      {permanentConditions
                        .filter(condition => !permanentList.includes(condition.name))
                        .map(condition => (
                          <SelectItem key={condition.name} value={condition.name}>
                            <div className="flex items-center justify-between w-full">
                              <span>{condition.name}</span>
                              <Badge className={`ml-2 ${getSeverityColor(condition.severity)}`}>
                                {condition.severity}
                              </Badge>
                            </div>
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Current Conditions */}
              <div className="space-y-4">
                {permanentList.map((conditionName: string, index: number) => {
                  const conditionInfo = getConditionInfo(conditionName);
                  
                  return (
                    <div key={index} className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 border-l-4 border-l-red-400 p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="text-white font-medium">{conditionName}</h4>
                            {conditionInfo && (
                              <Badge className={getSeverityColor(conditionInfo.severity)}>
                                {conditionInfo.severity} priority
                              </Badge>
                            )}
                          </div>
                          
                          {conditionInfo && (
                            <div className="text-sm text-white/70">
                              <p className="mb-2 text-white/90">Plan adjustments:</p>
                              <ul className="list-disc list-inside space-y-1">
                                {conditionInfo.adjustments.map((adjustment, i) => (
                                  <li key={i}>{adjustment}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                        
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removePermanentCondition(conditionName)}
                          className="text-red-400 hover:text-red-300 hover:bg-red-400/20"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Temporary Conditions */}
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6">
              <div className="flex items-center gap-3 mb-6">
                <Clock className="w-6 h-6 text-orange-400" />
                <div>
                  <h3 className="text-white font-medium">Temporary Medical Conditions</h3>
                  <p className="text-white/70 text-sm">Short-term health issues that need immediate plan adjustments</p>
                </div>
              </div>
              
              {/* Add New Temporary Condition */}
              <div className="border-2 border-dashed border-white/30 rounded-lg p-4 mb-6 backdrop-blur-xl space-y-4">
                <Label className="text-white/90">Add Temporary Condition</Label>
                
                <div>
                  <Label className="text-white/90 mb-2 block">Condition Type</Label>
                  <Select value={selectedCondition} onValueChange={setSelectedCondition}>
                    <SelectTrigger className="bg-white/10 border border-white/30 text-white backdrop-blur-xl">
                      <SelectValue placeholder="Select condition" />
                    </SelectTrigger>
                    <SelectContent className="bg-gray-900 border border-white/30 text-white">
                      {temporaryConditions.map(condition => (
                        <SelectItem key={condition.name} value={condition.name}>
                          <div className="flex items-center justify-between w-full">
                            <span>{condition.name}</span>
                            <span className="text-xs text-white/70 ml-2">
                              {condition.duration}
                            </span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-white/90 mb-2 block">Severity</Label>
                    <Select value={severity} onValueChange={setSeverity}>
                      <SelectTrigger className="bg-white/10 border border-white/30 text-white backdrop-blur-xl">
                        <SelectValue placeholder="Select severity" />
                      </SelectTrigger>
                      <SelectContent className="bg-gray-900 border border-white/30 text-white">
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-white/90 mb-2 block">Expected End Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full justify-start text-left font-normal bg-white/10 border border-white/30 text-white hover:bg-white/20 backdrop-blur-xl"
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {endDate ? format(endDate, "PPP") : <span>Pick a date</span>}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0 bg-gray-900 border border-white/30">
                        <Calendar
                          mode="single"
                          selected={endDate}
                          onSelect={setEndDate}
                          initialFocus
                          className="text-white"
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>

                <div>
                  <Label className="text-white/90 mb-2 block">Additional Notes</Label>
                  <Textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Any specific symptoms or requirements..."
                    className="bg-white/10 border border-white/30 text-white placeholder-white/50 focus:border-white/50 backdrop-blur-xl"
                  />
                </div>

                <Button 
                  onClick={addTemporaryCondition}
                  disabled={!selectedCondition || !endDate}
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white border-0"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Temporary Condition
                </Button>
              </div>

              {/* Current Temporary Conditions */}
              <div className="space-y-4">
                {temporaryList.map((condition: any, index: number) => {
                  const conditionInfo = getConditionInfo(condition.name);
                  const isActive = new Date(condition.endDate) > new Date();
                  
                  return (
                    <div 
                      key={index} 
                      className={`bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 border-l-4 ${isActive ? 'border-l-orange-400' : 'border-l-gray-400'} p-4`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="text-white font-medium">{condition.name}</h4>
                            <Badge className={getSeverityColor(condition.severity)}>
                              {condition.severity}
                            </Badge>
                            {!isActive && (
                              <Badge className="bg-gray-500/20 text-gray-300 border border-gray-400/30">Expired</Badge>
                            )}
                          </div>
                          
                          <div className="text-sm text-white/70 space-y-1">
                            <p>Until: {format(new Date(condition.endDate), "PPP")}</p>
                            {condition.notes && <p>Notes: {condition.notes}</p>}
                            
                            {conditionInfo && (
                              <div className="mt-2">
                                <p className="text-white/90 font-medium">Plan adjustments:</p>
                                <ul className="list-disc list-inside space-y-1">
                                  {conditionInfo.adjustments.map((adjustment, i) => (
                                    <li key={i}>{adjustment}</li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        </div>
                        
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeTemporaryCondition(condition.id)}
                          className="text-red-400 hover:text-red-300 hover:bg-red-400/20"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Summary Card */}
          {(permanentList.length > 0 || temporaryList.length > 0) && (
            <div className="mt-8 bg-blue-500/20 backdrop-blur-xl rounded-2xl border border-blue-400/30 p-6">
              <div className="flex items-center gap-3 mb-4">
                <Activity className="w-6 h-6 text-blue-400" />
                <h3 className="text-blue-300 font-medium">Current Plan Adjustments</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-blue-300 font-medium mb-3">Meal Plan Adjustments:</h4>
                  <ul className="text-blue-200 text-sm space-y-1">
                    <li>• Customized macronutrient ratios</li>
                    <li>• Medical condition-specific foods</li>
                    <li>• Adjusted portion sizes</li>
                    <li>• Supplement recommendations</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-blue-300 font-medium mb-3">Workout Adjustments:</h4>
                  <ul className="text-blue-200 text-sm space-y-1">
                    <li>• Modified exercise intensity</li>
                    <li>• Safe movement patterns</li>
                    <li>• Recovery time optimization</li>
                    <li>• Alternative exercise options</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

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
              className="bg-blue-500 hover:bg-blue-600 text-white border-0"
            >
              Save Medical Information
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}