import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Calendar, Clock, Star, Video, MapPin, Search } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface AppointmentBookingProps {
  user: any;
  onNavigate: (page: string) => void;
}

export function AppointmentBooking({ user, onNavigate }: AppointmentBookingProps) {
  const [step, setStep] = useState(1);
  const [selectedDoctor, setSelectedDoctor] = useState<any>(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [appointmentType, setAppointmentType] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');

  const doctors = [
    {
      id: 1,
      name: "Dr. Sarah Wilson",
      specialty: "Cardiology",
      experience: "15 years",
      rating: 4.9,
      reviews: 124,
      location: "Heart Care Center",
      consultationFee: 150,
      image: "https://images.unsplash.com/photo-1631217872822-1c2546d6b864?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBjb25zdWx0YXRpb24lMjBtZWRpY2FsfGVufDF8fHx8MTc1ODYzOTk1MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      availableSlots: ["9:00 AM", "10:30 AM", "2:00 PM", "3:30 PM"],
      about: "Experienced cardiologist specializing in heart disease prevention and treatment."
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      specialty: "General Medicine",
      experience: "12 years",
      rating: 4.8,
      reviews: 89,
      location: "City Medical Center",
      consultationFee: 100,
      image: "https://images.unsplash.com/photo-1659019479789-4dd5dbdc2cb1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwc3RldGhvc2NvcGUlMjBoZWFsdGhjYXJlfGVufDF8fHx8MTc1ODY4NTQwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      availableSlots: ["8:00 AM", "11:00 AM", "1:00 PM", "4:00 PM"],
      about: "General practitioner with expertise in preventive care and chronic disease management."
    },
    {
      id: 3,
      name: "Dr. Emily Johnson",
      specialty: "Dermatology",
      experience: "10 years",
      rating: 4.9,
      reviews: 156,
      location: "Skin Health Clinic",
      consultationFee: 120,
      image: "https://images.unsplash.com/photo-1631217872822-1c2546d6b864?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBjb25zdWx0YXRpb24lMjBtZWRpY2FsfGVufDF8fHx8MTc1ODYzOTk1MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      availableSlots: ["9:30 AM", "11:30 AM", "2:30 PM", "4:30 PM"],
      about: "Dermatologist specializing in skin conditions, cosmetic procedures, and skin cancer prevention."
    }
  ];

  const specialties = ["All Specialties", "Cardiology", "General Medicine", "Dermatology", "Pediatrics", "Psychiatry", "Orthopedics"];

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = selectedSpecialty === '' || selectedSpecialty === 'All Specialties' || 
                            doctor.specialty === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  const handleBookAppointment = () => {
    // Mock booking confirmation
    alert(`Appointment booked successfully!\n\nDoctor: ${selectedDoctor.name}\nDate: ${selectedDate}\nTime: ${selectedTime}\nType: ${appointmentType}`);
    onNavigate('dashboard');
  };

  if (step === 1) {
    return (
      <div className="min-h-screen p-4">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-8">
            <h1 className="text-3xl mb-2">Book Appointment</h1>
            <p className="text-muted-foreground">Find and book consultations with qualified doctors</p>
          </div>

          {/* Search and Filter */}
          <Card className="mb-6">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="search">Search Doctor</Label>
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
                    <Input
                      id="search"
                      placeholder="Search by name or specialty"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                
                <div>
                  <Label>Specialty</Label>
                  <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select specialty" />
                    </SelectTrigger>
                    <SelectContent>
                      {specialties.map((specialty) => (
                        <SelectItem key={specialty} value={specialty}>
                          {specialty}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="flex items-end">
                  <Button className="w-full">
                    <Search className="w-4 h-4 mr-2" />
                    Search Doctors
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Doctor List */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredDoctors.map((doctor) => (
              <Card key={doctor.id} className="cursor-pointer hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <ImageWithFallback
                      src={doctor.image}
                      alt={doctor.name}
                      className="w-20 h-20 rounded-full object-cover"
                    />
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-medium">{doctor.name}</h3>
                          <p className="text-sm text-muted-foreground">{doctor.specialty}</p>
                        </div>
                        <Badge variant="outline">${doctor.consultationFee}</Badge>
                      </div>
                      
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                        <span className="flex items-center">
                          <Star className="w-4 h-4 mr-1 text-yellow-400 fill-current" />
                          {doctor.rating} ({doctor.reviews} reviews)
                        </span>
                        <span>{doctor.experience} experience</span>
                      </div>
                      
                      <div className="flex items-center text-sm text-muted-foreground mb-3">
                        <MapPin className="w-4 h-4 mr-1" />
                        {doctor.location}
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-4">{doctor.about}</p>
                      
                      <div className="flex space-x-2">
                        <Button 
                          onClick={() => {
                            setSelectedDoctor(doctor);
                            setStep(2);
                          }}
                          className="flex-1"
                        >
                          <Video className="w-4 h-4 mr-2" />
                          Book Consultation
                        </Button>
                        <Button variant="outline">
                          View Profile
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredDoctors.length === 0 && (
            <Card>
              <CardContent className="p-12 text-center">
                <Search className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-xl mb-2">No doctors found</h3>
                <p className="text-muted-foreground">Try adjusting your search criteria or browse all specialties</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="min-h-screen p-4">
        <div className="container mx-auto max-w-4xl">
          <div className="mb-8">
            <Button variant="outline" onClick={() => setStep(1)} className="mb-4">
              ← Back to Doctors
            </Button>
            <h1 className="text-3xl mb-2">Book Appointment with {selectedDoctor.name}</h1>
            <p className="text-muted-foreground">Schedule your consultation</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Doctor Info */}
            <Card>
              <CardContent className="p-6">
                <div className="text-center mb-4">
                  <ImageWithFallback
                    src={selectedDoctor.image}
                    alt={selectedDoctor.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="font-medium">{selectedDoctor.name}</h3>
                  <p className="text-sm text-muted-foreground">{selectedDoctor.specialty}</p>
                  <div className="flex items-center justify-center mt-2">
                    <Star className="w-4 h-4 mr-1 text-yellow-400 fill-current" />
                    <span className="text-sm">{selectedDoctor.rating} ({selectedDoctor.reviews} reviews)</span>
                  </div>
                </div>
                
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span>Experience:</span>
                    <span>{selectedDoctor.experience}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Location:</span>
                    <span>{selectedDoctor.location}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Consultation Fee:</span>
                    <span className="font-medium">${selectedDoctor.consultationFee}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Booking Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Appointment Details</CardTitle>
                  <CardDescription>Please provide the following information</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label>Appointment Type</Label>
                    <Select value={appointmentType} onValueChange={setAppointmentType}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select appointment type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="video">Video Consultation</SelectItem>
                        <SelectItem value="phone">Phone Consultation</SelectItem>
                        <SelectItem value="in-person">In-Person Visit</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="date">Preferred Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>

                  <div>
                    <Label>Available Time Slots</Label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
                      {selectedDoctor.availableSlots.map((slot: string) => (
                        <Button
                          key={slot}
                          variant={selectedTime === slot ? "default" : "outline"}
                          onClick={() => setSelectedTime(slot)}
                          className="w-full"
                        >
                          {slot}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="symptoms">Symptoms / Reason for Visit</Label>
                    <Textarea
                      id="symptoms"
                      placeholder="Please describe your symptoms or reason for consultation"
                      rows={3}
                    />
                  </div>

                  <div>
                    <Label htmlFor="medical-history">Relevant Medical History</Label>
                    <Textarea
                      id="medical-history"
                      placeholder="Any relevant medical history, current medications, or allergies"
                      rows={3}
                    />
                  </div>

                  <div className="border rounded-lg p-4 bg-muted/50">
                    <h4 className="font-medium mb-2">Appointment Summary</h4>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span>Doctor:</span>
                        <span>{selectedDoctor.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Date:</span>
                        <span>{selectedDate || 'Not selected'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Time:</span>
                        <span>{selectedTime || 'Not selected'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Type:</span>
                        <span>{appointmentType || 'Not selected'}</span>
                      </div>
                      <div className="flex justify-between font-medium">
                        <span>Total:</span>
                        <span>${selectedDoctor.consultationFee}</span>
                      </div>
                    </div>
                  </div>

                  <Button 
                    className="w-full" 
                    onClick={handleBookAppointment}
                    disabled={!selectedDate || !selectedTime || !appointmentType}
                  >
                    <Calendar className="w-4 h-4 mr-2" />
                    Confirm Appointment
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}