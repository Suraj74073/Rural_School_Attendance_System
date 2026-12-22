import React from 'react';
import Icon from '../../../components/AppIcon';

const AttendanceStats = ({ stats, totalStudents }) => {
  const getPercentage = (count) => {
    return totalStudents > 0 ? Math.round((count / totalStudents) * 100) : 0;
  };

  const statItems = [
    {
      label: 'Present',
      count: stats?.present,
      percentage: getPercentage(stats?.present),
      icon: 'UserCheck',
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      label: 'Absent',
      count: stats?.absent,
      percentage: getPercentage(stats?.absent),
      icon: 'UserX',
      color: 'text-error',
      bgColor: 'bg-error/10'
    },
    {
      label: 'Late',
      count: stats?.late,
      percentage: getPercentage(stats?.late),
      icon: 'Clock',
      color: 'text-warning',
      bgColor: 'bg-warning/10'
    },
    {
      label: 'Not Marked',
      count: stats?.notMarked,
      percentage: getPercentage(stats?.notMarked),
      icon: 'Minus',
      color: 'text-muted-foreground',
      bgColor: 'bg-muted/50'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-heading font-semibold text-foreground">
          Attendance Summary
        </h3>
        <div className="text-sm text-muted-foreground font-caption">
          Total: {totalStudents} students
        </div>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statItems?.map((item) => (
          <div
            key={item?.label}
            className={`${item?.bgColor} rounded-lg p-3 text-center`}
          >
            <div className={`${item?.color} mb-2 flex justify-center`}>
              <Icon name={item?.icon} size={20} />
            </div>
            <div className={`text-2xl font-heading font-bold ${item?.color}`}>
              {item?.count}
            </div>
            <div className="text-xs text-muted-foreground font-caption">
              {item?.label}
            </div>
            <div className={`text-sm font-body font-medium ${item?.color} mt-1`}>
              {item?.percentage}%
            </div>
          </div>
        ))}
      </div>
      {/* Progress Bar */}
      <div className="mt-4">
        <div className="flex justify-between text-xs text-muted-foreground font-caption mb-2">
          <span>Attendance Progress</span>
          <span>{getPercentage(stats?.present + stats?.absent + stats?.late)}% Marked</span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div className="flex h-2 rounded-full overflow-hidden">
            <div 
              className="bg-success transition-all duration-300"
              style={{ width: `${getPercentage(stats?.present)}%` }}
            />
            <div 
              className="bg-error transition-all duration-300"
              style={{ width: `${getPercentage(stats?.absent)}%` }}
            />
            <div 
              className="bg-warning transition-all duration-300"
              style={{ width: `${getPercentage(stats?.late)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendanceStats;