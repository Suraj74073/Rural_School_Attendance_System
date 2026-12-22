import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';

const QuickActionsCard = () => {
  const navigate = useNavigate();

  const quickActions = [
    {
      id: 1,
      title: 'Mark Attendance',
      description: 'Record today\'s attendance',
      iconName: 'UserCheck',
      variant: 'default',
      path: '/mark-attendance',
      color: 'bg-primary'
    },
    {
      id: 2,
      title: 'Add Student',
      description: 'Register new student',
      iconName: 'UserPlus',
      variant: 'secondary',
      path: '/student-management',
      color: 'bg-secondary'
    },
    {
      id: 3,
      title: 'View Reports',
      description: 'Generate attendance reports',
      iconName: 'BarChart3',
      variant: 'outline',
      path: '/attendance-reports',
      color: 'bg-accent'
    },
    {
      id: 4,
      title: 'Send Notifications',
      description: 'Notify parents about absences',
      iconName: 'Bell',
      variant: 'ghost',
      path: '/parent-notifications',
      color: 'bg-warning'
    }
  ];

  const handleActionClick = (path) => {
    navigate(path);
  };

  return (
    <div className="bg-card rounded-lg p-6 shadow-elevation-1 border border-border">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-heading font-semibold text-foreground">Quick Actions</h3>
        <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
          <span className="text-xs font-caption text-primary font-semibold">4</span>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {quickActions?.map((action) => (
          <div
            key={action?.id}
            className="group p-4 rounded-lg border border-border hover:border-primary/30 hover:shadow-elevation-2 transition-all duration-200 cursor-pointer"
            onClick={() => handleActionClick(action?.path)}
          >
            <div className="flex items-start space-x-3">
              <div className={`w-10 h-10 rounded-lg ${action?.color} flex items-center justify-center group-hover:scale-105 transition-transform duration-150`}>
                <Button
                  variant="ghost"
                  size="icon"
                  iconName={action?.iconName}
                  iconSize={20}
                  className="text-white hover:bg-transparent"
                />
              </div>
              
              <div className="flex-1">
                <h4 className="text-sm font-body font-medium text-foreground group-hover:text-primary transition-colors duration-150">
                  {action?.title}
                </h4>
                <p className="text-xs font-caption text-muted-foreground mt-1">
                  {action?.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="font-caption">Last updated: {new Date()?.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</span>
          <span className="font-caption">All systems operational</span>
        </div>
      </div>
    </div>
  );
};

export default QuickActionsCard;