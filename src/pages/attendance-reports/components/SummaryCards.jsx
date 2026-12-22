import React from 'react';
import Icon from '../../../components/AppIcon';

const SummaryCards = ({ summaryData }) => {
  const cards = [
    {
      title: 'Total Students',
      value: summaryData?.totalStudents,
      icon: 'Users',
      color: 'bg-primary',
      textColor: 'text-primary-foreground',
      trend: null
    },
    {
      title: 'Average Attendance',
      value: `${summaryData?.averageAttendance}%`,
      icon: 'TrendingUp',
      color: 'bg-success',
      textColor: 'text-success-foreground',
      trend: {
        value: '+2.5%',
        isPositive: true,
        label: 'vs last month'
      }
    },
    {
      title: 'Present Today',
      value: summaryData?.presentToday,
      icon: 'UserCheck',
      color: 'bg-secondary',
      textColor: 'text-secondary-foreground',
      trend: {
        value: `${((summaryData?.presentToday / summaryData?.totalStudents) * 100)?.toFixed(1)}%`,
        isPositive: true,
        label: 'attendance rate'
      }
    },
    {
      title: 'Low Attendance Alert',
      value: summaryData?.lowAttendanceCount,
      icon: 'AlertTriangle',
      color: 'bg-warning',
      textColor: 'text-warning-foreground',
      trend: {
        value: 'Below 75%',
        isPositive: false,
        label: 'students need attention'
      }
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      {cards?.map((card, index) => (
        <div
          key={index}
          className="bg-card border border-border rounded-lg p-6 shadow-elevation-1 hover:shadow-elevation-2 transition-shadow duration-200"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 ${card?.color} rounded-lg flex items-center justify-center`}>
              <Icon 
                name={card?.icon} 
                size={24} 
                className={card?.textColor}
              />
            </div>
            {card?.trend && (
              <div className={`text-xs font-caption px-2 py-1 rounded-full ${
                card?.trend?.isPositive 
                  ? 'bg-success/10 text-success' :'bg-warning/10 text-warning'
              }`}>
                {card?.trend?.value}
              </div>
            )}
          </div>
          
          <div className="space-y-1">
            <h3 className="text-sm font-caption text-muted-foreground">
              {card?.title}
            </h3>
            <p className="text-2xl font-heading font-bold text-foreground">
              {card?.value}
            </p>
            {card?.trend && (
              <p className="text-xs text-muted-foreground font-caption">
                {card?.trend?.label}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;