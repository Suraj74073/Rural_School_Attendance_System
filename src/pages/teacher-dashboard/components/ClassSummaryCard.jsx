import React from 'react';
import Icon from '../../../components/AppIcon';

const ClassSummaryCard = () => {
  const classSummaries = [
    {
      id: 1,
      className: 'Class 1-A',
      totalStudents: 28,
      presentToday: 25,
      absentToday: 3,
      attendancePercentage: 89.3,
      trend: { value: '+2.1%', isPositive: true }
    },
    {
      id: 2,
      className: 'Class 1-B',
      totalStudents: 32,
      presentToday: 28,
      absentToday: 4,
      attendancePercentage: 87.5,
      trend: { value: '-1.2%', isPositive: false }
    },
    {
      id: 3,
      className: 'Class 2-A',
      totalStudents: 30,
      presentToday: 27,
      absentToday: 3,
      attendancePercentage: 90.0,
      trend: { value: '+3.5%', isPositive: true }
    },
    {
      id: 4,
      className: 'Class 2-B',
      totalStudents: 26,
      presentToday: 22,
      absentToday: 4,
      attendancePercentage: 84.6,
      trend: { value: '-0.8%', isPositive: false }
    }
  ];

  const getAttendanceColor = (percentage) => {
    if (percentage >= 90) return 'text-success';
    if (percentage >= 75) return 'text-warning';
    return 'text-error';
  };

  const getAttendanceBg = (percentage) => {
    if (percentage >= 90) return 'bg-success/10';
    if (percentage >= 75) return 'bg-warning/10';
    return 'bg-error/10';
  };

  return (
    <div className="bg-card rounded-lg p-6 shadow-elevation-1 border border-border">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-heading font-semibold text-foreground">Class-wise Summary</h3>
        <button className="text-primary hover:text-primary/80 transition-colors duration-150">
          <Icon name="RefreshCw" size={18} />
        </button>
      </div>
      <div className="space-y-4">
        {classSummaries?.map((classData) => (
          <div key={classData?.id} className="p-4 rounded-lg border border-border hover:border-primary/30 transition-colors duration-150">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name="Users" size={16} className="text-primary" />
                </div>
                <div>
                  <h4 className="text-sm font-body font-medium text-foreground">{classData?.className}</h4>
                  <p className="text-xs font-caption text-muted-foreground">
                    {classData?.totalStudents} students
                  </p>
                </div>
              </div>
              
              <div className={`px-3 py-1 rounded-full ${getAttendanceBg(classData?.attendancePercentage)}`}>
                <span className={`text-sm font-body font-medium ${getAttendanceColor(classData?.attendancePercentage)}`}>
                  {classData?.attendancePercentage}%
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-3">
              <div className="text-center">
                <p className="text-lg font-heading font-semibold text-success">{classData?.presentToday}</p>
                <p className="text-xs font-caption text-muted-foreground">Present</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-heading font-semibold text-error">{classData?.absentToday}</p>
                <p className="text-xs font-caption text-muted-foreground">Absent</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center space-x-1">
                  <Icon 
                    name={classData?.trend?.isPositive ? "TrendingUp" : "TrendingDown"} 
                    size={14} 
                    className={classData?.trend?.isPositive ? "text-success" : "text-error"}
                  />
                  <span className={`text-sm font-body font-medium ${classData?.trend?.isPositive ? "text-success" : "text-error"}`}>
                    {classData?.trend?.value}
                  </span>
                </div>
                <p className="text-xs font-caption text-muted-foreground">Trend</p>
              </div>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-300 ${
                  classData?.attendancePercentage >= 90 ? 'bg-success' :
                  classData?.attendancePercentage >= 75 ? 'bg-warning' : 'bg-error'
                }`}
                style={{ width: `${classData?.attendancePercentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between">
          <span className="text-xs font-caption text-muted-foreground">
            Overall Average: 87.9%
          </span>
          <button className="text-xs font-body text-primary hover:text-primary/80 transition-colors duration-150">
            View Detailed Reports
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClassSummaryCard;