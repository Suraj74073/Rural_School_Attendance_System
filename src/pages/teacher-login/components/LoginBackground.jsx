import React from 'react';
import Icon from '../../../components/AppIcon';

const LoginBackground = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-orange-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10">
          <Icon name="BookOpen" size={60} className="text-primary" />
        </div>
        <div className="absolute top-20 right-20">
          <Icon name="Users" size={50} className="text-secondary" />
        </div>
        <div className="absolute bottom-20 left-20">
          <Icon name="GraduationCap" size={70} className="text-accent" />
        </div>
        <div className="absolute bottom-10 right-10">
          <Icon name="School" size={55} className="text-primary" />
        </div>
        <div className="absolute top-1/2 left-1/4 transform -translate-y-1/2">
          <Icon name="Pencil" size={40} className="text-secondary" />
        </div>
        <div className="absolute top-1/3 right-1/3">
          <Icon name="Calendar" size={45} className="text-accent" />
        </div>
      </div>
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        {/* Top Left Circle */}
        <div className="absolute -top-20 -left-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl"></div>
        
        {/* Top Right Circle */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-secondary/10 rounded-full blur-2xl"></div>
        
        {/* Bottom Left Circle */}
        <div className="absolute -bottom-16 -left-16 w-36 h-36 bg-accent/10 rounded-full blur-3xl"></div>
        
        {/* Bottom Right Circle */}
        <div className="absolute -bottom-8 -right-8 w-28 h-28 bg-primary/10 rounded-full blur-2xl"></div>
      </div>
      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-md">
          {/* Login Card */}
          <div className="bg-card border border-border rounded-2xl shadow-elevation-3 p-8 backdrop-blur-sm">
            {children}
          </div>
        </div>
      </div>
      {/* Footer */}
      <div className="absolute bottom-4 left-0 right-0 z-10">
        <div className="text-center">
          <p className="text-xs text-muted-foreground font-caption">
            © {new Date()?.getFullYear()} Rural School Attendance System. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground font-caption mt-1">
            Powered by Digital India Initiative
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginBackground;