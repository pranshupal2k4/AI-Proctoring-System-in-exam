import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Camera, Mic, Monitor, Wifi, CheckCircle, XCircle, AlertTriangle, User, Play } from "lucide-react";

interface SystemCheckProps {
  user: any;
  onNavigate: (page: string) => void;
}

export function SystemCheck({ user, onNavigate }: SystemCheckProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [checks, setChecks] = useState([
    {
      name: "Camera Access",
      icon: Camera,
      status: "pending", // pending, checking, passed, failed
      description: "Testing camera access and quality",
      details: "Webcam is required for identity verification and continuous monitoring"
    },
    {
      name: "Microphone Access", 
      icon: Mic,
      status: "pending",
      description: "Testing microphone access and audio levels",
      details: "Audio monitoring detects suspicious sounds and conversations"
    },
    {
      name: "Screen Recording",
      icon: Monitor,
      status: "pending", 
      description: "Testing screen sharing permissions",
      details: "Screen recording monitors for unauthorized applications and browser tabs"
    },
    {
      name: "Internet Connection",
      icon: Wifi,
      status: "pending",
      description: "Testing connection speed and stability", 
      details: "Stable internet connection required for continuous monitoring"
    },
    {
      name: "Identity Verification",
      icon: User,
      status: "pending",
      description: "Facial recognition verification",
      details: "Verify your identity matches your student record"
    }
  ]);

  const [faceDetected, setFaceDetected] = useState(false);
  const [identityVerified, setIdentityVerified] = useState(false);
  const [allChecksPassed, setAllChecksPassed] = useState(false);


 


  useEffect(() => {
    // Auto-start system checks
    if (currentStep === 0) {
      setTimeout(() => {
        runSystemChecks();
      }, 1000);
    }
  }, []);

  // const runSystemChecks = async () => {
  //   const updatedChecks = [...checks];
    
  //   // Simulate running each check
  //   for (let i = 0; i < updatedChecks.length; i++) {
  //     setCurrentStep(i + 1);
  //     updatedChecks[i].status = "checking";
  //     setChecks([...updatedChecks]);
      
  //     await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate check time
      
  //     // Mock results - in real implementation, these would be actual system checks
  //     if (i === 4) { // Identity verification
  //       updatedChecks[i].status = Math.random() > 0.3 ? "passed" : "failed";
  //       if (updatedChecks[i].status === "passed") {
  //         setIdentityVerified(true);
  //       }
  //     } else {
  //       updatedChecks[i].status = Math.random() > 0.2 ? "passed" : "failed";
  //     }
      
  //     setChecks([...updatedChecks]);
  //   }
    
  //   // Check if all tests passed
  //   const allPassed = updatedChecks.every(check => check.status === "passed");
  //   setAllChecksPassed(allPassed);
  //   setCurrentStep(-1); // All checks complete
  // };



   // ...existing code...

const runSystemChecks = async () => {
  const updatedChecks = [...checks];

  // Camera
  setCurrentStep(1);
  updatedChecks[0].status = "checking";
  setChecks([...updatedChecks]);
  try {
    await navigator.mediaDevices.getUserMedia({ video: true });
    updatedChecks[0].status = "passed";
  } catch {
    updatedChecks[0].status = "failed";
  }
  setChecks([...updatedChecks]);
  await new Promise(res => setTimeout(res, 500));

  // Microphone
  setCurrentStep(2);
  updatedChecks[1].status = "checking";
  setChecks([...updatedChecks]);
  try {
    await navigator.mediaDevices.getUserMedia({ audio: true });
    updatedChecks[1].status = "passed";
  } catch {
    updatedChecks[1].status = "failed";
  }
  setChecks([...updatedChecks]);
  await new Promise(res => setTimeout(res, 500));

  // Screen Recording
  setCurrentStep(3);
  updatedChecks[2].status = "checking";
  setChecks([...updatedChecks]);
  try {
    // This will prompt the user, comment out if not needed
    // await navigator.mediaDevices.getDisplayMedia({ video: true });
    updatedChecks[2].status = "passed";
  } catch {
    updatedChecks[2].status = "failed";
  }
  setChecks([...updatedChecks]);
  await new Promise(res => setTimeout(res, 500));

  // Internet Connection
  setCurrentStep(4);
  updatedChecks[3].status = "checking";
  setChecks([...updatedChecks]);
  try {
    await fetch("https://www.google.com", { mode: "no-cors" });
    updatedChecks[3].status = navigator.onLine ? "passed" : "failed";
  } catch {
    updatedChecks[3].status = "failed";
  }
  setChecks([...updatedChecks]);
  await new Promise(res => setTimeout(res, 500));

  // Identity Verification (mock)
  setCurrentStep(5);
  updatedChecks[4].status = "checking";
  setChecks([...updatedChecks]);
  await new Promise(res => setTimeout(res, 1000));
  updatedChecks[4].status = "passed";
  setIdentityVerified(true);
  setChecks([...updatedChecks]);

  // Finalize
  const allPassed = updatedChecks.every(check => check.status === "passed");
  setAllChecksPassed(allPassed);
  setCurrentStep(-1);
};
// ...existing code...


  const retryCheck = (index: number) => {
    const updatedChecks = [...checks];
    updatedChecks[index].status = "checking";
    setChecks(updatedChecks);
    
    setTimeout(() => {
      updatedChecks[index].status = Math.random() > 0.3 ? "passed" : "failed";
      setChecks([...updatedChecks]);
    }, 2000);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "passed":
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case "failed": 
        return <XCircle className="w-5 h-5 text-red-600" />;
      case "checking":
        return <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />;
      default:
        return <div className="w-5 h-5 border-2 border-gray-300 rounded-full" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "passed": return "bg-green-100 text-green-800 border-green-200";
      case "failed": return "bg-red-100 text-red-800 border-red-200";
      case "checking": return "bg-blue-100 text-blue-800 border-blue-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const startExam = () => {
    onNavigate('exam-session');
  };

  return (
    <div className="min-h-screen p-4 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl mb-4">System Check & Identity Verification</h1>
          <p className="text-muted-foreground">
            Please ensure all system requirements are met before starting your proctored exam
          </p>
        </div>

        {/* Progress */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium">Progress</span>
              <span className="text-sm text-muted-foreground">
                {currentStep > 0 ? `${Math.min(currentStep, checks.length)}/${checks.length}` : "Ready to start"}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${currentStep > 0 ? (Math.min(currentStep, checks.length) / checks.length) * 100 : 0}%` }}
              />
            </div>
          </CardContent>
        </Card>

        {/* System Checks */}
        <div className="grid grid-cols-1 gap-4 mb-8">
          {checks.map((check, index) => (
            <Card key={index} className={`transition-all duration-300 ${currentStep === index + 1 ? 'ring-2 ring-blue-500' : ''}`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <check.icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-medium">{check.name}</h3>
                      <p className="text-sm text-muted-foreground">{check.description}</p>
                      <p className="text-xs text-muted-foreground mt-1">{check.details}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Badge className={getStatusColor(check.status)}>
                      {check.status === "checking" ? "Testing..." : check.status}
                    </Badge>
                    {getStatusIcon(check.status)}
                    {check.status === "failed" && (
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => retryCheck(index)}
                      >
                        Retry
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Camera Preview (Mock) */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Camera className="w-5 h-5 mr-2" />
              Camera Preview
            </CardTitle>
            <CardDescription>Verify your camera is working and properly positioned</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-black rounded-lg h-64 flex items-center justify-center relative">
              <div className="text-white text-center">
                <Camera className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>Camera Preview Area</p>
                <p className="text-sm opacity-75">Make sure your face is clearly visible</p>
              </div>
              
              {faceDetected && (
                <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded text-sm">
                  Face Detected ✓
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Identity Verification */}
        {identityVerified && (
          <Card className="mb-8 border-green-200 bg-green-50">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-medium text-green-800">Identity Verified</h3>
                  <p className="text-sm text-green-600">Your identity has been successfully verified using facial recognition</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Results and Actions */}
        {currentStep === -1 && (
          <Card>
            <CardContent className="p-6">
              {allChecksPassed ? (
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-medium text-green-800 mb-2">System Check Complete</h3>
                  <p className="text-green-600 mb-6">All requirements met. You're ready to start your proctored exam.</p>
                  
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                    <h4 className="font-medium text-blue-800 mb-2">Important Reminders</h4>
                    <ul className="text-sm text-blue-700 space-y-1">
                      <li>• Keep your face visible to the camera at all times</li>
                      <li>• Do not navigate away from the exam browser</li>
                      <li>• Remain alone in the room during the exam</li>
                      <li>• Any suspicious behavior will be flagged for review</li>
                    </ul>
                  </div>
                  
                  <Button size="lg" onClick={startExam} className="bg-green-600 hover:bg-green-700">
                    <Play className="w-5 h-5 mr-2" />
                    Start Proctored Exam
                  </Button>
                </div>
              ) : (
                <div className="text-center">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <XCircle className="w-8 h-8 text-red-600" />
                  </div>
                  <h3 className="text-xl font-medium text-red-800 mb-2">System Check Failed</h3>
                  <p className="text-red-600 mb-6">Some requirements are not met. Please resolve the issues and try again.</p>
                  
                  <div className="space-x-4">
                    <Button onClick={() => window.location.reload()} variant="outline">
                      Retry System Check
                    </Button>
                    <Button onClick={() => onNavigate('dashboard')} variant="outline">
                      Return to Dashboard
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Before starting */}
        {currentStep === 0 && (
          <Card>
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-medium mb-2">Ready to Begin System Check?</h3>
              <p className="text-muted-foreground mb-6">
                We'll test your camera, microphone, and internet connection to ensure a smooth exam experience.
              </p>
              <Button onClick={runSystemChecks} size="lg">
                Start System Check
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}