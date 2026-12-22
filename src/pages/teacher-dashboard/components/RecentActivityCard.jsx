import React from 'react';
import Icon from '../../../components/AppIcon';

const RecentActivityCard = () => {
  const recentActivities = [
    {
      id: 1,
      type: 'attendance_marked',
      studentName: 'Rahul Kumar',
      rollNumber: '001',
      status: 'present',
      timestamp: new Date(Date.now() - 300000), // 5 minutes ago
      iconName: 'UserCheck',
      iconColor: 'text-success'
    },
    {
      id: 2,
      type: 'student_absent',
      studentName: 'Priya Singh',
      rollNumber: '015',
      status: 'absent',
      timestamp: new Date(Date.now() - 600000), // 10 minutes ago
      iconName: 'UserX',
      iconColor: 'text-error'
    },
    {
      id: 3,
      type: 'attendance_marked',
      studentName: 'Amit Sharma',
      rollNumber: '008',
      status: 'late',
      timestamp: new Date(Date.now() - 900000), // 15 minutes ago
      iconName: 'Clock',
      iconColor: 'text-warning'
    },
    {
      id: 4,
      type: 'student_added',
      studentName: 'Kavya Patel',
      rollNumber: '032',
      status: 'new',
      timestamp: new Date(Date.now() - 1800000), // 30 minutes ago
      iconName: 'UserPlus',
      iconColor: 'text-primary'
    },
    {
      id: 5,
      type: 'attendance_marked',
      studentName: 'Ravi Gupta',
      rollNumber: '022',
      status: 'present',
      timestamp: new Date(Date.now() - 2400000), // 40 minutes ago
      iconName: 'UserCheck',
      iconColor: 'text-success'
    }
  ];

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now - timestamp) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  const getActivityText = (activity) => {
    switch (activity?.type) {
      case 'attendance_marked':
        return `Marked ${activity?.status} for ${activity?.studentName}`;
      case 'student_absent':
        return `${activity?.studentName} marked absent`;
      case 'student_added':
        return `New student ${activity?.studentName} added`;
      default:
        return `Activity for ${activity?.studentName}`;
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      present: { bg: 'bg-success/10', text: 'text-success', label: 'Present' },
      absent: { bg: 'bg-error/10', text: 'text-error', label: 'Absent' },
      late: { bg: 'bg-warning/10', text: 'text-warning', label: 'Late' },
      new: { bg: 'bg-primary/10', text: 'text-primary', label: 'New' }
    };

    const config = statusConfig?.[status] || statusConfig?.present;
    
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-caption ${config?.bg} ${config?.text}`}>
        {config?.label}
      </span>
    );
  };

  return (
    <div className="bg-card rounded-lg p-6 shadow-elevation-1 border border-border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-heading font-semibold text-foreground">Recent Activity</h3>
        <button className="text-primary hover:text-primary/80 transition-colors duration-150">
          <Icon name="MoreHorizontal" size={20} />
        </button>
      </div>
      <div className="space-y-4 max-h-80 overflow-y-auto">
        {recentActivities?.map((activity) => (
          <div key={activity?.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors duration-150">
            <div className={`w-8 h-8 rounded-full bg-muted flex items-center justify-center flex-shrink-0 ${activity?.iconColor}`}>
              <Icon name={activity?.iconName} size={16} />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <p className="text-sm font-body text-foreground truncate">
                  {getActivityText(activity)}
                </p>
                {getStatusBadge(activity?.status)}
              </div>
              
              <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                <span className="font-caption">Roll No: {activity?.rollNumber}</span>
                <span>•</span>
                <span className="font-caption">{formatTimeAgo(activity?.timestamp)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <button className="w-full text-center text-sm font-body text-primary hover:text-primary/80 transition-colors duration-150">
          View All Activities
        </button>
      </div>
    </div>
  );
};

export default RecentActivityCard;