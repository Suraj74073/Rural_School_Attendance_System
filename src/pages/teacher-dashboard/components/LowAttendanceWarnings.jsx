import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const LowAttendanceWarnings = () => {
  const lowAttendanceStudents = [
    {
      id: 1,
      name: 'Arjun Patel',
      rollNumber: '018',
      className: 'Class 2-A',
      attendancePercentage: 68.5,
      daysAbsent: 12,
      lastPresent: '2025-01-05',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      parentContact: '+91 98765 43210',
      status: 'critical'
    },
    {
      id: 2,
      name: 'Sneha Kumari',
      rollNumber: '025',
      className: 'Class 1-B',
      attendancePercentage: 72.3,
      daysAbsent: 8,
      lastPresent: '2025-01-06',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
      parentContact: '+91 87654 32109',
      status: 'warning'
    },
    {
      id: 3,
      name: 'Vikram Singh',
      rollNumber: '012',
      className: 'Class 2-B',
      attendancePercentage: 74.1,
      daysAbsent: 7,
      lastPresent: '2025-01-07',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      parentContact: '+91 76543 21098',
      status: 'warning'
    },
    {
      id: 4,
      name: 'Pooja Sharma',
      rollNumber: '031',
      className: 'Class 1-A',
      attendancePercentage: 65.8,
      daysAbsent: 15,
      lastPresent: '2025-01-04',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      parentContact: '+91 65432 10987',
      status: 'critical'
    }
  ];

  const getStatusConfig = (status) => {
    switch (status) {
      case 'critical':
        return {
          bg: 'bg-error/10',
          text: 'text-error',
          border: 'border-error/20',
          icon: 'AlertTriangle',
          label: 'Critical'
        };
      case 'warning':
        return {
          bg: 'bg-warning/10',
          text: 'text-warning',
          border: 'border-warning/20',
          icon: 'AlertCircle',
          label: 'Warning'
        };
      default:
        return {
          bg: 'bg-muted',
          text: 'text-muted-foreground',
          border: 'border-border',
          icon: 'Info',
          label: 'Info'
        };
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('en-IN', { 
      day: '2-digit', 
      month: 'short' 
    });
  };

  const getDaysAgo = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const diffTime = Math.abs(today - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="bg-card rounded-lg p-6 shadow-elevation-1 border border-border">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-warning/10 rounded-lg flex items-center justify-center">
            <Icon name="AlertTriangle" size={16} className="text-warning" />
          </div>
          <div>
            <h3 className="text-lg font-heading font-semibold text-foreground">Low Attendance Alerts</h3>
            <p className="text-xs font-caption text-muted-foreground">Students below 75% attendance</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <span className="px-2 py-1 bg-error/10 text-error text-xs font-caption rounded-full">
            {lowAttendanceStudents?.length} alerts
          </span>
        </div>
      </div>
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {lowAttendanceStudents?.map((student) => {
          const statusConfig = getStatusConfig(student?.status);
          
          return (
            <div 
              key={student?.id} 
              className={`p-4 rounded-lg border ${statusConfig?.border} ${statusConfig?.bg} hover:shadow-elevation-1 transition-all duration-150`}
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <Image
                    src={student?.avatar}
                    alt={student?.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-border"
                  />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h4 className="text-sm font-body font-medium text-foreground truncate">
                        {student?.name}
                      </h4>
                      <p className="text-xs font-caption text-muted-foreground">
                        Roll No: {student?.rollNumber} • {student?.className}
                      </p>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Icon name={statusConfig?.icon} size={16} className={statusConfig?.text} />
                      <span className={`text-lg font-heading font-semibold ${statusConfig?.text}`}>
                        {student?.attendancePercentage}%
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <div>
                      <p className="text-xs font-caption text-muted-foreground">Days Absent</p>
                      <p className="text-sm font-body font-medium text-foreground">{student?.daysAbsent} days</p>
                    </div>
                    <div>
                      <p className="text-xs font-caption text-muted-foreground">Last Present</p>
                      <p className="text-sm font-body font-medium text-foreground">
                        {formatDate(student?.lastPresent)} ({getDaysAgo(student?.lastPresent)} days ago)
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Icon name="Phone" size={14} className="text-muted-foreground" />
                      <span className="text-xs font-caption text-muted-foreground">
                        {student?.parentContact}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button className="px-3 py-1 bg-primary text-primary-foreground text-xs font-caption rounded-md hover:bg-primary/90 transition-colors duration-150">
                        Call Parent
                      </button>
                      <button className="px-3 py-1 bg-secondary text-secondary-foreground text-xs font-caption rounded-md hover:bg-secondary/90 transition-colors duration-150">
                        Send SMS
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between">
          <span className="text-xs font-caption text-muted-foreground">
            Auto-notifications sent to parents
          </span>
          <button className="text-xs font-body text-primary hover:text-primary/80 transition-colors duration-150">
            View All Alerts
          </button>
        </div>
      </div>
    </div>
  );
};

export default LowAttendanceWarnings;