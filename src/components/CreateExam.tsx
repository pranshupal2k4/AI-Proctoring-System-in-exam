import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Switch } from "./ui/switch";
import { Badge } from "./ui/badge";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Plus, Trash2, Copy, Calendar as CalendarIcon, Clock, Settings, Eye, Save } from "lucide-react";
import { format } from "date-fns";

interface CreateExamProps {
  user: any;
  onNavigate: (page: string) => void;
}

export function CreateExam({ user, onNavigate }: CreateExamProps) {
  const [examData, setExamData] = useState({
    title: "",
    course: "",
    description: "",
    duration: 120, // minutes
    totalPoints: 0,
    passingScore: 70,
    attempts: 1,
    startDate: undefined as Date | undefined,
    endDate: undefined as Date | undefined,
    instructions: "",
    proctoring: {
      enabled: true,
      faceRecognition: true,
      screenRecording: true,
      audioMonitoring: true,
      browserLockdown: true,
      allowTabSwitching: false,
      allowCopyPaste: false
    },
    notifications: {
      studentReminders: true,
      proctorAlerts: true,
      timeWarnings: true
    }
  });

  const [questions, setQuestions] = useState<any[]>([]);
  const [currentTab, setCurrentTab] = useState("details");

  const addQuestion = (type: string) => {
    const newQuestion = {
      id: Date.now(),
      type,
      question: "",
      points: 1,
      required: true,
      ...(type === "multiple-choice" && {
        options: ["", "", "", ""],
        correctAnswer: 0
      }),
      ...(type === "true-false" && {
        correctAnswer: true
      }),
      ...(type === "short-answer" && {
        maxLength: 500
      }),
      ...(type === "essay" && {
        maxLength: 2000,
        rubric: ""
      })
    };
    
    setQuestions([...questions, newQuestion]);
    updateTotalPoints([...questions, newQuestion]);
  };

  const updateQuestion = (id: number, updates: any) => {
    const updatedQuestions = questions.map(q => 
      q.id === id ? { ...q, ...updates } : q
    );
    setQuestions(updatedQuestions);
    updateTotalPoints(updatedQuestions);
  };

  const removeQuestion = (id: number) => {
    const updatedQuestions = questions.filter(q => q.id !== id);
    setQuestions(updatedQuestions);
    updateTotalPoints(updatedQuestions);
  };

  const duplicateQuestion = (question: any) => {
    const newQuestion = { ...question, id: Date.now() };
    setQuestions([...questions, newQuestion]);
    updateTotalPoints([...questions, newQuestion]);
  };

  const updateTotalPoints = (questionList: any[]) => {
    const total = questionList.reduce((sum, q) => sum + (q.points || 0), 0);
    setExamData(prev => ({ ...prev, totalPoints: total }));
  };

  const updateExamData = (field: string, value: any) => {
    setExamData(prev => ({ ...prev, [field]: value }));
  };

  const updateProctoringSettings = (field: string, value: any) => {
    setExamData(prev => ({
      ...prev,
      proctoring: { ...prev.proctoring, [field]: value }
    }));
  };

  const saveExam = () => {
    // Mock save - in real implementation, this would save to backend
    const examToSave = { ...examData, questions };
    console.log("Saving exam:", examToSave);
    alert("Exam created successfully!");
    onNavigate('dashboard');
  };

  const previewExam = () => {
    // Mock preview
    alert("Exam preview would open in a new window");
  };

  return (
    <div className="min-h-screen p-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl mb-2">Create New Exam</h1>
              <p className="text-muted-foreground">Set up a new proctored examination</p>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline" onClick={previewExam}>
                <Eye className="w-4 h-4 mr-2" />
                Preview
              </Button>
              <Button onClick={saveExam} className="bg-green-600 hover:bg-green-700">
                <Save className="w-4 h-4 mr-2" />
                Create Exam
              </Button>
            </div>
          </div>
        </div>

        <Tabs value={currentTab} onValueChange={setCurrentTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="details">Exam Details</TabsTrigger>
            <TabsTrigger value="questions">Questions ({questions.length})</TabsTrigger>
            <TabsTrigger value="proctoring">Proctoring</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          {/* Exam Details Tab */}
          <TabsContent value="details" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Basic Information</CardTitle>
                <CardDescription>Enter the fundamental details of your exam</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="title">Exam Title</Label>
                    <Input
                      id="title"
                      value={examData.title}
                      onChange={(e) => updateExamData('title', e.target.value)}
                      placeholder="e.g., Computer Science Final Exam"
                    />
                  </div>
                  <div>
                    <Label htmlFor="course">Course Code</Label>
                    <Input
                      id="course"
                      value={examData.course}
                      onChange={(e) => updateExamData('course', e.target.value)}
                      placeholder="e.g., CS 301"
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={examData.description}
                    onChange={(e) => updateExamData('description', e.target.value)}
                    placeholder="Brief description of the exam content and objectives"
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="duration">Duration (minutes)</Label>
                    <Input
                      id="duration"
                      type="number"
                      value={examData.duration}
                      onChange={(e) => updateExamData('duration', parseInt(e.target.value))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="passingScore">Passing Score (%)</Label>
                    <Input
                      id="passingScore"
                      type="number"
                      value={examData.passingScore}
                      onChange={(e) => updateExamData('passingScore', parseInt(e.target.value))}
                      min="0"
                      max="100"
                    />
                  </div>
                  <div>
                    <Label htmlFor="attempts">Max Attempts</Label>
                    <Select value={examData.attempts.toString()} onValueChange={(value) => updateExamData('attempts', parseInt(value))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 Attempt</SelectItem>
                        <SelectItem value="2">2 Attempts</SelectItem>
                        <SelectItem value="3">3 Attempts</SelectItem>
                        <SelectItem value="999">Unlimited</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Schedule</CardTitle>
                <CardDescription>Set the exam availability window</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>Start Date & Time</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start">
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {examData.startDate ? format(examData.startDate, "PPP") : "Select start date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={examData.startDate}
                          onSelect={(date) => updateExamData('startDate', date)}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div>
                    <Label>End Date & Time</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button variant="outline" className="w-full justify-start">
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {examData.endDate ? format(examData.endDate, "PPP") : "Select end date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={examData.endDate}
                          onSelect={(date) => updateExamData('endDate', date)}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Instructions</CardTitle>
                <CardDescription>Instructions that will be shown to students before the exam</CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  value={examData.instructions}
                  onChange={(e) => updateExamData('instructions', e.target.value)}
                  placeholder="Enter detailed instructions for students..."
                  rows={6}
                />
              </CardContent>
            </Card>
          </TabsContent>

          {/* Questions Tab */}
          <TabsContent value="questions" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Exam Questions</CardTitle>
                    <CardDescription>
                      {questions.length} questions • Total Points: {examData.totalPoints}
                    </CardDescription>
                  </div>
                  <div className="flex space-x-2">
                    <Select onValueChange={addQuestion}>
                      <SelectTrigger className="w-48">
                        <SelectValue placeholder="Add Question" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="multiple-choice">Multiple Choice</SelectItem>
                        <SelectItem value="true-false">True/False</SelectItem>
                        <SelectItem value="short-answer">Short Answer</SelectItem>
                        <SelectItem value="essay">Essay</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {questions.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Plus className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No questions added yet. Use the dropdown above to add your first question.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {questions.map((question, index) => (
                      <QuestionEditor
                        key={question.id}
                        question={question}
                        index={index}
                        onUpdate={(updates) => updateQuestion(question.id, updates)}
                        onRemove={() => removeQuestion(question.id)}
                        onDuplicate={() => duplicateQuestion(question)}
                      />
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Proctoring Tab */}
          <TabsContent value="proctoring" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>AI Proctoring Settings</CardTitle>
                <CardDescription>Configure automated monitoring and security features</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Enable AI Proctoring</Label>
                    <p className="text-sm text-muted-foreground">Turn on automated monitoring for this exam</p>
                  </div>
                  <Switch
                    checked={examData.proctoring.enabled}
                    onCheckedChange={(checked) => updateProctoringSettings('enabled', checked)}
                  />
                </div>

                {examData.proctoring.enabled && (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h4 className="font-medium">Monitoring Features</h4>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <Label>Face Recognition</Label>
                            <p className="text-xs text-muted-foreground">Verify identity and detect multiple faces</p>
                          </div>
                          <Switch
                            checked={examData.proctoring.faceRecognition}
                            onCheckedChange={(checked) => updateProctoringSettings('faceRecognition', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label>Screen Recording</Label>
                            <p className="text-xs text-muted-foreground">Record student's screen activity</p>
                          </div>
                          <Switch
                            checked={examData.proctoring.screenRecording}
                            onCheckedChange={(checked) => updateProctoringSettings('screenRecording', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label>Audio Monitoring</Label>
                            <p className="text-xs text-muted-foreground">Listen for suspicious sounds</p>
                          </div>
                          <Switch
                            checked={examData.proctoring.audioMonitoring}
                            onCheckedChange={(checked) => updateProctoringSettings('audioMonitoring', checked)}
                          />
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h4 className="font-medium">Browser Security</h4>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <Label>Browser Lockdown</Label>
                            <p className="text-xs text-muted-foreground">Prevent browser navigation</p>
                          </div>
                          <Switch
                            checked={examData.proctoring.browserLockdown}
                            onCheckedChange={(checked) => updateProctoringSettings('browserLockdown', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label>Allow Tab Switching</Label>
                            <p className="text-xs text-muted-foreground">Permit navigation between tabs</p>
                          </div>
                          <Switch
                            checked={examData.proctoring.allowTabSwitching}
                            onCheckedChange={(checked) => updateProctoringSettings('allowTabSwitching', checked)}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label>Allow Copy/Paste</Label>
                            <p className="text-xs text-muted-foreground">Enable clipboard operations</p>
                          </div>
                          <Switch
                            checked={examData.proctoring.allowCopyPaste}
                            onCheckedChange={(checked) => updateProctoringSettings('allowCopyPaste', checked)}
                          />
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Notification Settings</CardTitle>
                <CardDescription>Configure automatic notifications and alerts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Student Reminders</Label>
                    <p className="text-sm text-muted-foreground">Send email reminders before exam starts</p>
                  </div>
                  <Switch
                    checked={examData.notifications.studentReminders}
                    onCheckedChange={(checked) => updateExamData('notifications', { ...examData.notifications, studentReminders: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Proctor Alerts</Label>
                    <p className="text-sm text-muted-foreground">Real-time alerts for suspicious activities</p>
                  </div>
                  <Switch
                    checked={examData.notifications.proctorAlerts}
                    onCheckedChange={(checked) => updateExamData('notifications', { ...examData.notifications, proctorAlerts: checked })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Time Warnings</Label>
                    <p className="text-sm text-muted-foreground">Warn students when time is running out</p>
                  </div>
                  <Switch
                    checked={examData.notifications.timeWarnings}
                    onCheckedChange={(checked) => updateExamData('notifications', { ...examData.notifications, timeWarnings: checked })}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Exam Summary</CardTitle>
                <CardDescription>Review your exam configuration</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Title:</span>
                        <span>{examData.title || "Not set"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Course:</span>
                        <span>{examData.course || "Not set"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Duration:</span>
                        <span>{examData.duration} minutes</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Questions:</span>
                        <span>{questions.length}</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Total Points:</span>
                        <span>{examData.totalPoints}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Passing Score:</span>
                        <span>{examData.passingScore}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Max Attempts:</span>
                        <span>{examData.attempts === 999 ? "Unlimited" : examData.attempts}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Proctoring:</span>
                        <Badge variant={examData.proctoring.enabled ? "destructive" : "outline"}>
                          {examData.proctoring.enabled ? "Enabled" : "Disabled"}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

// Question Editor Component
interface QuestionEditorProps {
  question: any;
  index: number;
  onUpdate: (updates: any) => void;
  onRemove: () => void;
  onDuplicate: () => void;
}

function QuestionEditor({ question, index, onUpdate, onRemove, onDuplicate }: QuestionEditorProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg">Question {index + 1}</CardTitle>
            <div className="flex items-center space-x-2">
              <Badge variant="outline">{question.type.replace('-', ' ')}</Badge>
              <span className="text-sm text-muted-foreground">{question.points} points</span>
            </div>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" size="sm" onClick={onDuplicate}>
              <Copy className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={onRemove}>
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label>Question Text</Label>
          <Textarea
            value={question.question}
            onChange={(e) => onUpdate({ question: e.target.value })}
            placeholder="Enter your question here..."
            rows={3}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label>Points</Label>
            <Input
              type="number"
              value={question.points}
              onChange={(e) => onUpdate({ points: parseInt(e.target.value) || 0 })}
              min="0"
            />
          </div>
          <div className="flex items-center space-x-2 pt-6">
            <Switch
              checked={question.required}
              onCheckedChange={(checked) => onUpdate({ required: checked })}
            />
            <Label>Required</Label>
          </div>
        </div>

        {question.type === "multiple-choice" && (
          <div>
            <Label>Answer Options</Label>
            <div className="space-y-2">
              {question.options.map((option: string, optionIndex: number) => (
                <div key={optionIndex} className="flex items-center space-x-2">
                  <Button
                    variant={question.correctAnswer === optionIndex ? "default" : "outline"}
                    size="sm"
                    onClick={() => onUpdate({ correctAnswer: optionIndex })}
                  >
                    {String.fromCharCode(65 + optionIndex)}
                  </Button>
                  <Input
                    value={option}
                    onChange={(e) => {
                      const newOptions = [...question.options];
                      newOptions[optionIndex] = e.target.value;
                      onUpdate({ options: newOptions });
                    }}
                    placeholder={`Option ${String.fromCharCode(65 + optionIndex)}`}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {question.type === "true-false" && (
          <div>
            <Label>Correct Answer</Label>
            <Select value={question.correctAnswer.toString()} onValueChange={(value) => onUpdate({ correctAnswer: value === "true" })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="true">True</SelectItem>
                <SelectItem value="false">False</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}

        {(question.type === "short-answer" || question.type === "essay") && (
          <div>
            <Label>Maximum Length (characters)</Label>
            <Input
              type="number"
              value={question.maxLength}
              onChange={(e) => onUpdate({ maxLength: parseInt(e.target.value) || 0 })}
              min="0"
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}