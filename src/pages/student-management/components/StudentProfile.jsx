import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const StudentProfile = ({ student, onEdit, onDelete, onClose }) => {
  const [activeTab, setActiveTab] = useState('profile');

  if (!student) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8">
        <Icon name="UserCircle" size={64} className="text-muted-foreground mb-4" />
        <h3 className="text-lg font-heading font-medium text-foreground mb-2">
          Select a Student
        </h3>
        <p className="text-muted-foreground font-caption">
          Choose a student from the list to view their profile and details
        </p>
      </div>
    );
  }

  const getAttendanceColor = (percentage) => {
    if (percentage >= 85) return 'text-success bg-success/10 border-success/20';
    if (percentage >= 75) return 'text-warning bg-warning/10 border-warning/20';
    return 'text-error bg-error/10 border-error/20';
  };

  const getAttendanceStatus = (percentage) => {
    if (percentage >= 85) return 'Excellent';
    if (percentage >= 75) return 'Good';
    return 'Needs Attention';
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: 'User' },
    { id: 'attendance', label: 'Attendance', icon: 'Calendar' },
    { id: 'contact', label: 'Contact', icon: 'Phone' }
  ];

  // Mock attendance data
  const attendanceHistory = [
    { date: '2025-01-07', status: 'Present', time: '09:15 AM' },
    { date: '2025-01-06', status: 'Present', time: '09:10 AM' },
    { date: '2025-01-05', status: 'Absent', time: '-' },
    { date: '2025-01-04', status: 'Present', time: '09:20 AM' },
    { date: '2025-01-03', status: 'Late', time: '09:45 AM' }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Present': return 'text-success bg-success/10';
      case 'Late': return 'text-warning bg-warning/10';
      case 'Absent': return 'text-error bg-error/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  return (
    <div className="flex flex-col h-full bg-card">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-4">
            <div className="relative">
              <Image
                src={student?.photo}
                alt={`${student?.name} photo`}
                className="w-20 h-20 rounded-xl object-cover border-2 border-border"
              />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center border-2 border-card">
                <Icon name="Camera" size={14} color="white" />
              </div>
            </div>
            
            <div>
              <div className="flex items-center space-x-3 mb-2">
                <h1 className="text-xl font-heading font-semibold text-foreground">
                  {student?.name}
                </h1>
                <span className="text-sm font-mono text-muted-foreground bg-muted px-2 py-1 rounded">
                  #{student?.rollNumber}
                </span>
              </div>
              {student?.hindiName && (
                <p className="text-muted-foreground font-caption mb-2">
                  {student?.hindiName}
                </p>
              )}
              <div className="flex items-center space-x-4 text-sm text-muted-foreground font-caption">
                <span>Class {student?.class}-{student?.section}</span>
                <span>•</span>
                <span>Age {student?.age}</span>
                <span>•</span>
                <span className={student?.status === 'Active' ? 'text-success' : 'text-warning'}>
                  {student?.status}
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              iconName="Edit"
              onClick={() => onEdit(student)}
            >
              Edit
            </Button>
            <Button
              variant="destructive"
              size="sm"
              iconName="Trash2"
              onClick={() => onDelete(student)}
            >
              Delete
            </Button>
            <Button
              variant="ghost"
              size="sm"
              iconName="X"
              onClick={onClose}
              className="md:hidden"
            />
          </div>
        </div>

        {/* Attendance Summary */}
        <div className={`
          mt-4 p-4 rounded-lg border
          ${getAttendanceColor(student?.attendancePercentage)}
        `}>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-body font-medium">
                Attendance: {student?.attendancePercentage}%
              </h3>
              <p className="text-sm opacity-80">
                {getAttendanceStatus(student?.attendancePercentage)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm font-caption">This Month</p>
              <p className="text-xs opacity-80">18/20 days present</p>
            </div>
          </div>
        </div>
      </div>
      {/* Tabs */}
      <div className="border-b border-border">
        <div className="flex space-x-0">
          {tabs?.map(tab => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`
                flex items-center space-x-2 px-6 py-3 border-b-2 transition-colors duration-150
                ${activeTab === tab?.id
                  ? 'border-primary text-primary bg-primary/5' :'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/50'
                }
              `}
            >
              <Icon name={tab?.icon} size={16} />
              <span className="font-body text-sm">{tab?.label}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Tab Content */}
      <div className="flex-1 overflow-auto p-6">
        {activeTab === 'profile' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-heading font-medium text-foreground">Personal Information</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-caption text-muted-foreground">Full Name</label>
                    <p className="font-body text-foreground">{student?.name}</p>
                  </div>
                  {student?.hindiName && (
                    <div>
                      <label className="text-sm font-caption text-muted-foreground">Hindi Name</label>
                      <p className="font-body text-foreground">{student?.hindiName}</p>
                    </div>
                  )}
                  <div>
                    <label className="text-sm font-caption text-muted-foreground">Date of Birth</label>
                    <p className="font-body text-foreground">{student?.dateOfBirth}</p>
                  </div>
                  <div>
                    <label className="text-sm font-caption text-muted-foreground">Gender</label>
                    <p className="font-body text-foreground">{student?.gender}</p>
                  </div>
                  <div>
                    <label className="text-sm font-caption text-muted-foreground">Address</label>
                    <p className="font-body text-foreground">{student?.address}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-heading font-medium text-foreground">Academic Information</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-caption text-muted-foreground">Class & Section</label>
                    <p className="font-body text-foreground">Class {student?.class} - Section {student?.section}</p>
                  </div>
                  <div>
                    <label className="text-sm font-caption text-muted-foreground">Roll Number</label>
                    <p className="font-body text-foreground">{student?.rollNumber}</p>
                  </div>
                  <div>
                    <label className="text-sm font-caption text-muted-foreground">Admission Date</label>
                    <p className="font-body text-foreground">{student?.admissionDate}</p>
                  </div>
                  <div>
                    <label className="text-sm font-caption text-muted-foreground">Status</label>
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-caption ${
                      student?.status === 'Active' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning'
                    }`}>
                      {student?.status}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'attendance' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-success/10 border border-success/20 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="CheckCircle" size={16} className="text-success" />
                  <span className="text-sm font-caption text-success">Present Days</span>
                </div>
                <p className="text-2xl font-heading font-semibold text-success">18</p>
              </div>
              <div className="p-4 bg-error/10 border border-error/20 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="XCircle" size={16} className="text-error" />
                  <span className="text-sm font-caption text-error">Absent Days</span>
                </div>
                <p className="text-2xl font-heading font-semibold text-error">2</p>
              </div>
              <div className="p-4 bg-warning/10 border border-warning/20 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Icon name="Clock" size={16} className="text-warning" />
                  <span className="text-sm font-caption text-warning">Late Days</span>
                </div>
                <p className="text-2xl font-heading font-semibold text-warning">1</p>
              </div>
            </div>

            <div>
              <h3 className="font-heading font-medium text-foreground mb-4">Recent Attendance</h3>
              <div className="space-y-2">
                {attendanceHistory?.map((record, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <span className="text-sm font-body text-foreground">{record?.date}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-caption ${getStatusColor(record?.status)}`}>
                        {record?.status}
                      </span>
                    </div>
                    <span className="text-sm text-muted-foreground font-caption">{record?.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-heading font-medium text-foreground">Parent/Guardian Information</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-caption text-muted-foreground">Father's Name</label>
                    <p className="font-body text-foreground">{student?.fatherName}</p>
                  </div>
                  <div>
                    <label className="text-sm font-caption text-muted-foreground">Mother's Name</label>
                    <p className="font-body text-foreground">{student?.motherName}</p>
                  </div>
                  <div>
                    <label className="text-sm font-caption text-muted-foreground">Guardian Name</label>
                    <p className="font-body text-foreground">{student?.guardianName || 'Same as Father'}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-heading font-medium text-foreground">Contact Details</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-caption text-muted-foreground">Primary Contact</label>
                    <div className="flex items-center space-x-2">
                      <Icon name="Phone" size={16} className="text-muted-foreground" />
                      <p className="font-body text-foreground">{student?.parentContact}</p>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-caption text-muted-foreground">Secondary Contact</label>
                    <div className="flex items-center space-x-2">
                      <Icon name="Phone" size={16} className="text-muted-foreground" />
                      <p className="font-body text-foreground">{student?.secondaryContact || 'Not provided'}</p>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-caption text-muted-foreground">Email</label>
                    <div className="flex items-center space-x-2">
                      <Icon name="Mail" size={16} className="text-muted-foreground" />
                      <p className="font-body text-foreground">{student?.email || 'Not provided'}</p>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-caption text-muted-foreground">Emergency Contact</label>
                    <div className="flex items-center space-x-2">
                      <Icon name="AlertCircle" size={16} className="text-muted-foreground" />
                      <p className="font-body text-foreground">{student?.emergencyContact}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
              <h4 className="font-body font-medium text-foreground mb-2">Communication Preferences</h4>
              <div className="flex items-center space-x-4 text-sm text-muted-foreground font-caption">
                <div className="flex items-center space-x-2">
                  <Icon name="MessageSquare" size={14} />
                  <span>SMS Notifications: Enabled</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Mail" size={14} />
                  <span>Email Updates: {student?.email ? 'Enabled' : 'Disabled'}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentProfile;