import React from 'react';
import Icon from '../../../components/AppIcon';

const SchoolBranding = () => {
  return (
    <div className="text-center mb-8">
      {/* School Logo */}
      <div className="flex justify-center mb-6">
        <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center shadow-elevation-2">
          <Icon name="GraduationCap" size={40} color="white" />
        </div>
      </div>

      {/* School Name & Title */}
      <div className="space-y-2 mb-6">
        <h1 className="text-2xl font-heading font-semibold text-foreground">
          Rural School Attendance System
        </h1>
        <p className="text-lg text-muted-foreground font-body">
          ग्रामीण विद्यालय उपस्थिति प्रणाली
        </p>
        <p className="text-sm text-muted-foreground font-caption">
          Government Primary School Management Portal
        </p>
      </div>

      {/* Trust Signals */}
      <div className="flex flex-wrap justify-center items-center gap-4 mb-6">
        {/* Government Badge */}
        <div className="flex items-center space-x-2 px-3 py-1 bg-success/10 border border-success/20 rounded-full">
          <Icon name="Shield" size={16} className="text-success" />
          <span className="text-xs font-caption text-success font-medium">
            Govt. Approved
          </span>
        </div>

        {/* Secure Badge */}
        <div className="flex items-center space-x-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full">
          <Icon name="Lock" size={16} className="text-primary" />
          <span className="text-xs font-caption text-primary font-medium">
            Secure Login
          </span>
        </div>

        {/* Education Badge */}
        <div className="flex items-center space-x-2 px-3 py-1 bg-accent/10 border border-accent/20 rounded-full">
          <Icon name="BookOpen" size={16} className="text-accent" />
          <span className="text-xs font-caption text-accent font-medium">
            Education Initiative
          </span>
        </div>
      </div>

      {/* Government Compliance */}
      <div className="text-center">
        <p className="text-xs text-muted-foreground font-caption">
          Ministry of Education, Government of India
        </p>
        <p className="text-xs text-muted-foreground font-caption mt-1">
          शिक्षा मंत्रालय, भारत सरकार
        </p>
      </div>
    </div>
  );
};

export default SchoolBranding;