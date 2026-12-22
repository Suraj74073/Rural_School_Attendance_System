import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const StudentDetailModal = ({ student, isOpen, onClose }) => {
  if (!isOpen || !student) return null;

  const attendanceHistory = [
    { date: '01/12', status: 'present', percentage: 95 },
    { date: '02/12', status: 'present', percentage: 95 },
    { date: '03/12', status: 'absent', percentage: 93 },
    { date: '04/12', status: 'present', percentage: 94 },
    { date: '05/12', status: 'late', percentage: 94 },
    { date: '06/12', status: 'present', percentage: 95 },
    { date: '07/12', status: 'present', percentage: 96 }
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'present':
        return <Icon name="Check" size={16} className="text-success" />;
      case 'absent':
        return <Icon name="X" size={16} className="text-error" />;
      case 'late':
        return <Icon name="Clock" size={16} className="text-warning" />;
      default:
        return null;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'present':
        return 'text-success bg-success/10';
      case 'absent':
        return 'text-error bg-error/10';
      case 'late':
        return 'text-warning bg-warning/10';
      default:
        return 'text-muted-foreground bg-muted';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-[1300] flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
              <span className="text-lg font-heading font-bold text-primary-foreground">
                {student?.studentName?.charAt(0)}
              </span>
            </div>
            <div>
              <h2 className="text-xl font-heading font-semibold text-foreground">
                {student?.studentName}
              </h2>
              <p className="text-sm text-muted-foreground font-caption">
                Roll No: {student?.rollNumber} • Class: {student?.class}
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            iconName="X"
            onClick={onClose}
          />
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-muted rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="Calendar" size={20} className="text-primary" />
                <span className="font-heading font-medium text-sm text-foreground">
                  Total Days
                </span>
              </div>
              <p className="text-2xl font-heading font-bold text-foreground">
                120
              </p>
            </div>
            
            <div className="bg-muted rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="UserCheck" size={20} className="text-success" />
                <span className="font-heading font-medium text-sm text-foreground">
                  Present Days
                </span>
              </div>
              <p className="text-2xl font-heading font-bold text-success">
                115
              </p>
            </div>
            
            <div className="bg-muted rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="TrendingUp" size={20} className="text-primary" />
                <span className="font-heading font-medium text-sm text-foreground">
                  Attendance Rate
                </span>
              </div>
              <p className="text-2xl font-heading font-bold text-primary">
                {student?.attendancePercentage}%
              </p>
            </div>
          </div>

          {/* Attendance Trend Chart */}
          <div className="bg-muted rounded-lg p-4">
            <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
              Attendance Trend (Last 7 Days)
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={attendanceHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
                  <XAxis dataKey="date" stroke="#757575" fontSize={12} />
                  <YAxis stroke="#757575" fontSize={12} />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E0E0E0',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="percentage" 
                    stroke="#2196F3" 
                    strokeWidth={2}
                    dot={{ fill: '#2196F3', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Recent Attendance History */}
          <div className="bg-muted rounded-lg p-4">
            <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
              Recent Attendance History
            </h3>
            <div className="space-y-3">
              {attendanceHistory?.reverse()?.map((record, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-card rounded-lg border border-border">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(record?.status)}
                    <span className="font-body text-sm text-foreground">
                      December {record?.date?.split('/')?.[0]}, 2024
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-caption capitalize ${getStatusColor(record?.status)}`}>
                      {record?.status}
                    </span>
                    <span className="font-body font-medium text-sm text-foreground">
                      {record?.percentage}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Parent Contact Information */}
          <div className="bg-muted rounded-lg p-4">
            <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
              Parent Contact Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <p className="text-sm font-caption text-muted-foreground">Father's Name</p>
                <p className="font-body text-sm text-foreground">Rajesh Kumar</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-caption text-muted-foreground">Mother's Name</p>
                <p className="font-body text-sm text-foreground">Sunita Devi</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-caption text-muted-foreground">Phone Number</p>
                <p className="font-body text-sm text-foreground">+91 98765 43210</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-caption text-muted-foreground">Email</p>
                <p className="font-body text-sm text-foreground">rajesh.kumar@email.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 p-6 border-t border-border">
          <Button
            variant="outline"
            iconName="MessageSquare"
            iconPosition="left"
          >
            Send Message
          </Button>
          <Button
            variant="default"
            iconName="Phone"
            iconPosition="left"
          >
            Call Parent
          </Button>
        </div>
      </div>
    </div>
  );
};

export default StudentDetailModal;