import { Button } from "./ui/button";
import { Calendar, User, Video, FileText, LogOut } from "lucide-react";

interface HeaderProps {
  userType?: 'patient' | 'doctor' | null;
  userName?: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

export function Header({ userType, userName, onNavigate, onLogout }: HeaderProps) {
  return (
    <header className="border-b bg-card">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground">+</span>
          </div>
          <h1 className="text-xl tracking-tight cursor-pointer" onClick={() => onNavigate('landing')}>
            MediConnect
          </h1>
        </div>

        {userType ? (
          <div className="flex items-center space-x-4">
            <nav className="hidden md:flex space-x-6">
              <Button 
                variant="ghost" 
                onClick={() => onNavigate('dashboard')}
                className="flex items-center space-x-2"
              >
                <User className="w-4 h-4" />
                <span>Dashboard</span>
              </Button>
              
              {userType === 'patient' && (
                <>
                  <Button 
                    variant="ghost" 
                    onClick={() => onNavigate('appointments')}
                    className="flex items-center space-x-2"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Appointments</span>
                  </Button>
                  <Button 
                    variant="ghost" 
                    onClick={() => onNavigate('records')}
                    className="flex items-center space-x-2"
                  >
                    <FileText className="w-4 h-4" />
                    <span>Records</span>
                  </Button>
                </>
              )}
              
              {userType === 'doctor' && (
                <>
                  <Button 
                    variant="ghost" 
                    onClick={() => onNavigate('consultations')}
                    className="flex items-center space-x-2"
                  >
                    <Video className="w-4 h-4" />
                    <span>Consultations</span>
                  </Button>
                  <Button 
                    variant="ghost" 
                    onClick={() => onNavigate('patients')}
                    className="flex items-center space-x-2"
                  >
                    <User className="w-4 h-4" />
                    <span>Patients</span>
                  </Button>
                </>
              )}
            </nav>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground">Welcome, {userName}</span>
              <Button variant="outline" size="sm" onClick={onLogout}>
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex space-x-2">
            <Button variant="outline" onClick={() => onNavigate('login')}>
              Login
            </Button>
            <Button onClick={() => onNavigate('signup')}>
              Sign Up
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}