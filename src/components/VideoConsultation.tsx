import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Textarea } from "./ui/textarea";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Video, VideoOff, Mic, MicOff, Phone, FileText, Pill, Send, Clock, User } from "lucide-react";

interface VideoConsultationProps {
  user: any;
  onNavigate: (page: string) => void;
}

export function VideoConsultation({ user, onNavigate }: VideoConsultationProps) {
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isAudioOn, setIsAudioOn] = useState(true);
  const [chatMessage, setChatMessage] = useState('');
  const [consultationNotes, setConsultationNotes] = useState('');
  const [prescription, setPrescription] = useState('');
  const [showPrescriptionForm, setShowPrescriptionForm] = useState(false);

  // Mock consultation data
  const consultation = {
    patient: user.type === 'patient' ? user.name : 'John Smith',
    doctor: user.type === 'doctor' ? user.name : 'Dr. Sarah Wilson',
    startTime: '10:00 AM',
    duration: '15 minutes',
    appointmentType: 'Video Consultation',
    reason: 'Follow-up consultation for hypertension'
  };

  const chatMessages = [
    {
      id: 1,
      sender: 'Dr. Sarah Wilson',
      message: 'Hello John, how are you feeling today?',
      time: '10:02 AM',
      type: 'doctor'
    },
    {
      id: 2,
      sender: 'John Smith',
      message: 'Hello Doctor, I\'ve been feeling much better since starting the medication.',
      time: '10:03 AM',
      type: 'patient'
    }
  ];

  const handleEndCall = () => {
    alert('Consultation ended. Summary will be available in your medical records.');
    onNavigate('dashboard');
  };

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      // Mock sending message
      setChatMessage('');
    }
  };

  const handleSavePrescription = () => {
    if (prescription.trim()) {
      alert('Prescription saved and sent to patient.');
      setPrescription('');
      setShowPrescriptionForm(false);
    }
  };

  return (
    <div className="min-h-screen p-4 bg-gray-900">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-4 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl mb-1">Video Consultation</h1>
              <p className="text-gray-300">{consultation.reason}</p>
            </div>
            <div className="text-right">
              <div className="flex items-center text-green-400 mb-1">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                Live - {consultation.duration}
              </div>
              <p className="text-gray-300">{consultation.startTime}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-[calc(100vh-180px)]">
          {/* Main Video Area */}
          <div className="lg:col-span-3">
            <Card className="h-full bg-black border-gray-700">
              <CardContent className="p-0 h-full relative">
                {/* Main Video (Doctor's view) */}
                <div className="h-full bg-gradient-to-br from-blue-900 to-purple-900 rounded-lg flex items-center justify-center relative">
                  <div className="text-center text-white">
                    <div className="w-32 h-32 bg-gray-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <User className="w-16 h-16 text-gray-300" />
                    </div>
                    <h3 className="text-xl mb-2">{user.type === 'patient' ? consultation.doctor : consultation.patient}</h3>
                    <Badge variant="outline" className="text-white border-white">
                      {isVideoOn ? 'Video On' : 'Video Off'}
                    </Badge>
                  </div>
                  
                  {/* Self Video (Picture-in-Picture) */}
                  <div className="absolute bottom-4 right-4 w-48 h-36 bg-gray-800 rounded-lg flex items-center justify-center border-2 border-gray-600">
                    <div className="text-center text-white">
                      <div className="w-16 h-16 bg-gray-600 rounded-full flex items-center justify-center mx-auto mb-2">
                        <User className="w-8 h-8 text-gray-300" />
                      </div>
                      <p className="text-sm">You</p>
                    </div>
                  </div>
                </div>

                {/* Video Controls */}
                <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-4">
                  <Button
                    variant={isAudioOn ? "default" : "destructive"}
                    size="lg"
                    className="rounded-full w-14 h-14"
                    onClick={() => setIsAudioOn(!isAudioOn)}
                  >
                    {isAudioOn ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
                  </Button>
                  
                  <Button
                    variant={isVideoOn ? "default" : "destructive"}
                    size="lg"
                    className="rounded-full w-14 h-14"
                    onClick={() => setIsVideoOn(!isVideoOn)}
                  >
                    {isVideoOn ? <Video className="w-6 h-6" /> : <VideoOff className="w-6 h-6" />}
                  </Button>
                  
                  <Button
                    variant="destructive"
                    size="lg"
                    className="rounded-full w-14 h-14"
                    onClick={handleEndCall}
                  >
                    <Phone className="w-6 h-6" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Patient/Doctor Info */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">
                  {user.type === 'patient' ? 'Doctor' : 'Patient'} Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div>
                    <Label className="text-sm">Name</Label>
                    <p>{user.type === 'patient' ? consultation.doctor : consultation.patient}</p>
                  </div>
                  <div>
                    <Label className="text-sm">Appointment Type</Label>
                    <p>{consultation.appointmentType}</p>
                  </div>
                  <div>
                    <Label className="text-sm">Start Time</Label>
                    <p>{consultation.startTime}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Chat */}
            <Card className="flex-1">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Chat</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3 max-h-48 overflow-y-auto">
                  {chatMessages.map((msg) => (
                    <div key={msg.id} className={`text-sm ${msg.type === 'doctor' ? 'text-blue-600' : 'text-gray-600'}`}>
                      <div className="font-medium">{msg.sender}</div>
                      <div className="text-gray-800">{msg.message}</div>
                      <div className="text-xs text-gray-400">{msg.time}</div>
                    </div>
                  ))}
                </div>
                
                <div className="flex space-x-2">
                  <Input
                    placeholder="Type a message..."
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  />
                  <Button size="sm" onClick={handleSendMessage}>
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Doctor-only Features */}
            {user.type === 'doctor' && (
              <div className="space-y-4">
                {/* Consultation Notes */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center">
                      <FileText className="w-5 h-5 mr-2" />
                      Notes
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Textarea
                      placeholder="Add consultation notes..."
                      value={consultationNotes}
                      onChange={(e) => setConsultationNotes(e.target.value)}
                      rows={4}
                    />
                    <Button size="sm" className="mt-2 w-full">
                      Save Notes
                    </Button>
                  </CardContent>
                </Card>

                {/* Prescription */}
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center">
                      <Pill className="w-5 h-5 mr-2" />
                      Prescription
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {!showPrescriptionForm ? (
                      <Button 
                        onClick={() => setShowPrescriptionForm(true)}
                        className="w-full"
                      >
                        Create Prescription
                      </Button>
                    ) : (
                      <div className="space-y-3">
                        <Textarea
                          placeholder="Enter prescription details..."
                          value={prescription}
                          onChange={(e) => setPrescription(e.target.value)}
                          rows={4}
                        />
                        <div className="flex space-x-2">
                          <Button 
                            size="sm" 
                            onClick={handleSavePrescription}
                            className="flex-1"
                          >
                            Send
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => setShowPrescriptionForm(false)}
                          >
                            Cancel
                          </Button>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}