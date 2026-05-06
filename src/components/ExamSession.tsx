import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { AlertTriangle, Clock, Eye, Camera, Flag, Send } from "lucide-react";

interface ExamSessionProps {
  user: any;
  onNavigate: (page: string) => void;
}

export function ExamSession({ user, onNavigate }: ExamSessionProps) {
  const [timeRemaining, setTimeRemaining] = useState(7200); // 2 hours in seconds
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{[key: number]: string}>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Set<number>>(new Set());
  const [suspiciousActivities, setSuspiciousActivities] = useState(0);
  const [faceDetected, setFaceDetected] = useState(true);
  const [examSubmitted, setExamSubmitted] = useState(false);

  // Mock exam data
  const examData = {
    title: "Computer Science Final Exam",
    course: "CS 301 - Data Structures",
    totalQuestions: 30,
    questions: [
      {
        id: 1,
        type: "multiple-choice",
        question: "What is the time complexity of searching in a balanced binary search tree?",
        options: [
          "O(n)",
          "O(log n)", 
          "O(n log n)",
          "O(1)"
        ],
        points: 2
      },
      {
        id: 2,
        type: "multiple-choice", 
        question: "Which data structure follows the LIFO (Last In First Out) principle?",
        options: [
          "Queue",
          "Stack",
          "Array", 
          "Linked List"
        ],
        points: 2
      },
      {
        id: 3,
        type: "short-answer",
        question: "Explain the difference between depth-first search (DFS) and breadth-first search (BFS) algorithms. Provide time and space complexity for each.",
        points: 10
      }
    ]
  };

  // Timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          handleSubmitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Mock proctoring alerts
  useEffect(() => {
    const mockAlert = setInterval(() => {
      // Simulate random proctoring events
      const events = [
        () => {
          setFaceDetected(false);
          setTimeout(() => setFaceDetected(true), 3000);
        },
        () => {
          setSuspiciousActivities(prev => prev + 1);
          // Show warning modal in real implementation
        }
      ];
      
      if (Math.random() < 0.1) { // 10% chance every 5 seconds
        const randomEvent = events[Math.floor(Math.random() * events.length)];
        randomEvent();
      }
    }, 5000);

    return () => clearInterval(mockAlert);
  }, []);

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerChange = (questionId: number, answer: string) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const handleFlagQuestion = () => {
    const questionId = examData.questions[currentQuestion].id;
    setFlaggedQuestions(prev => {
      const newSet = new Set(prev);
      if (newSet.has(questionId)) {
        newSet.delete(questionId);
      } else {
        newSet.add(questionId);
      }
      return newSet;
    });
  };

  const handleSubmitExam = () => {
    setExamSubmitted(true);
    // In real implementation, submit answers to backend
    setTimeout(() => {
      onNavigate('exam-complete');
    }, 3000);
  };

  const getQuestionStatus = (index: number) => {
    const questionId = examData.questions[index].id;
    const isAnswered = answers[questionId] !== undefined;
    const isFlagged = flaggedQuestions.has(questionId);
    
    if (isFlagged) return "flagged";
    if (isAnswered) return "answered"; 
    return "unanswered";
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "answered": return "bg-green-100 text-green-800";
      case "flagged": return "bg-yellow-100 text-yellow-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  if (examSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-green-50 to-blue-50">
        <Card className="w-full max-w-md text-center">
          <CardContent className="p-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Send className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-xl font-medium mb-2">Exam Submitted Successfully</h2>
            <p className="text-muted-foreground mb-4">
              Your responses have been recorded. Proctoring session has ended.
            </p>
            <div className="animate-spin w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full mx-auto" />
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentQ = examData.questions[currentQuestion];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Exam Header - Fixed */}
      <div className="bg-red-50 border-b-2 border-red-200 p-4">
        <div className="container mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-lg font-medium">{examData.title}</h1>
            <p className="text-sm text-muted-foreground">{examData.course}</p>
          </div>
          
          <div className="flex items-center space-x-6">
            {/* Proctoring Status */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${faceDetected ? 'bg-green-500' : 'bg-red-500'}`} />
                <Camera className="w-4 h-4 text-gray-600" />
                <span className="text-sm">{faceDetected ? 'Face Detected' : 'No Face'}</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <Eye className="w-4 h-4 text-red-600" />
                <span className="text-sm text-red-600">AI Monitoring</span>
              </div>
              
              {suspiciousActivities > 0 && (
                <Badge variant="destructive">
                  <AlertTriangle className="w-3 h-3 mr-1" />
                  {suspiciousActivities} warnings
                </Badge>
              )}
            </div>
            
            {/* Timer */}
            <div className="text-right">
              <div className="text-2xl font-mono font-medium text-red-600">
                {formatTime(timeRemaining)}
              </div>
              <div className="text-sm text-muted-foreground">Time Remaining</div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto p-4 grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Question Navigation Sidebar */}
        <div className="lg:col-span-1">
          <Card className="sticky top-4">
            <CardHeader>
              <CardTitle className="text-lg">Questions</CardTitle>
              <CardDescription>
                {Object.keys(answers).length}/{examData.totalQuestions} answered
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-5 lg:grid-cols-3 gap-2">
                {Array.from({ length: examData.totalQuestions }, (_, i) => {
                  const status = i < examData.questions.length ? getQuestionStatus(i) : "unanswered";
                  return (
                    <Button
                      key={i}
                      variant={currentQuestion === i ? "default" : "outline"}
                      size="sm"
                      className={`h-10 ${currentQuestion === i ? '' : getStatusColor(status)}`}
                      onClick={() => setCurrentQuestion(i)}
                      disabled={i >= examData.questions.length}
                    >
                      {i + 1}
                    </Button>
                  );
                })}
              </div>
              
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-100 border border-green-300 rounded" />
                  <span>Answered</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-yellow-100 border border-yellow-300 rounded" />
                  <span>Flagged</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-gray-100 border border-gray-300 rounded" />
                  <span>Unanswered</span>
                </div>
              </div>
              
              <Button 
                className="w-full mt-4 bg-red-600 hover:bg-red-700"
                onClick={handleSubmitExam}
              >
                Submit Exam
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Main Question Area */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Question {currentQuestion + 1} of {examData.totalQuestions}</CardTitle>
                  <CardDescription>{currentQ?.points} points</CardDescription>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleFlagQuestion}
                  className={flaggedQuestions.has(currentQ?.id) ? "bg-yellow-100 border-yellow-300" : ""}
                >
                  <Flag className="w-4 h-4 mr-2" />
                  {flaggedQuestions.has(currentQ?.id) ? "Unflag" : "Flag"}
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {currentQ && (
                <>
                  <div className="prose max-w-none">
                    <p className="text-lg">{currentQ.question}</p>
                  </div>

                  {currentQ.type === "multiple-choice" && (
                    <RadioGroup
                      value={answers[currentQ.id] || ""}
                      onValueChange={(value) => handleAnswerChange(currentQ.id, value)}
                    >
                      {currentQ.options?.map((option, index) => (
                        <div key={index} className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50">
                          <RadioGroupItem value={option} id={`option-${index}`} />
                          <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                            {option}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  )}

                  {currentQ.type === "short-answer" && (
                    <Textarea
                      placeholder="Type your answer here..."
                      value={answers[currentQ.id] || ""}
                      onChange={(e) => handleAnswerChange(currentQ.id, e.target.value)}
                      rows={8}
                      className="w-full"
                    />
                  )}
                </>
              )}

              {/* Navigation */}
              <div className="flex justify-between pt-4 border-t">
                <Button
                  variant="outline"
                  onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
                  disabled={currentQuestion === 0}
                >
                  Previous
                </Button>
                <Button
                  onClick={() => setCurrentQuestion(prev => Math.min(examData.questions.length - 1, prev + 1))}
                  disabled={currentQuestion >= examData.questions.length - 1}
                >
                  Next
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Warning Messages */}
          {!faceDetected && (
            <Card className="mt-4 border-red-200 bg-red-50">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                  <div>
                    <p className="font-medium text-red-800">Face Not Detected</p>
                    <p className="text-sm text-red-600">Please ensure your face is visible to the camera</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {suspiciousActivities > 0 && (
            <Card className="mt-4 border-yellow-200 bg-yellow-50">
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <AlertTriangle className="w-5 h-5 text-yellow-600" />
                  <div>
                    <p className="font-medium text-yellow-800">Suspicious Activity Detected</p>
                    <p className="text-sm text-yellow-600">
                      {suspiciousActivities} warning(s) recorded. Continued violations may result in exam termination.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}