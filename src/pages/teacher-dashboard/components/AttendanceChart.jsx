import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const AttendanceChart = () => {
  const weeklyData = [
    { day: 'Mon', present: 85, absent: 15, total: 100, percentage: 85 },
    { day: 'Tue', present: 92, absent: 8, total: 100, percentage: 92 },
    { day: 'Wed', present: 88, absent: 12, total: 100, percentage: 88 },
    { day: 'Thu', present: 90, absent: 10, total: 100, percentage: 90 },
    { day: 'Fri', present: 87, absent: 13, total: 100, percentage: 87 },
    { day: 'Sat', present: 82, absent: 18, total: 100, percentage: 82 },
    { day: 'Sun', present: 0, absent: 0, total: 0, percentage: 0 }
  ];

  const monthlyTrend = [
    { week: 'Week 1', attendance: 88.5 },
    { week: 'Week 2', attendance: 91.2 },
    { week: 'Week 3', attendance: 87.8 },
    { week: 'Week 4', attendance: 89.3 },
    { week: 'Current', attendance: 87.4 }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-popover border border-border rounded-lg p-3 shadow-elevation-2">
          <p className="font-body font-medium text-foreground mb-2">{label}</p>
          {payload?.map((entry, index) => (
            <div key={index} className="flex items-center space-x-2">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: entry?.color }}
              />
              <span className="text-sm font-caption text-muted-foreground">
                {entry?.name}: {entry?.value}
                {entry?.name === 'percentage' ? '%' : ''}
              </span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-card rounded-lg p-6 shadow-elevation-1 border border-border">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-heading font-semibold text-foreground">Attendance Trends</h3>
          <p className="text-sm font-caption text-muted-foreground">Weekly overview and monthly trends</p>
        </div>
        <div className="flex items-center space-x-2">
          <button className="px-3 py-1 bg-primary/10 text-primary text-xs font-caption rounded-md hover:bg-primary/20 transition-colors duration-150">
            This Week
          </button>
          <button className="px-3 py-1 text-muted-foreground text-xs font-caption rounded-md hover:bg-muted transition-colors duration-150">
            This Month
          </button>
        </div>
      </div>

      {/* Weekly Bar Chart */}
      <div className="mb-8">
        <h4 className="text-sm font-body font-medium text-foreground mb-4">Daily Attendance (This Week)</h4>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weeklyData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="day" 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar 
                dataKey="present" 
                fill="var(--color-success)" 
                name="Present"
                radius={[4, 4, 0, 0]}
              />
              <Bar 
                dataKey="absent" 
                fill="var(--color-error)" 
                name="Absent"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Monthly Trend Line Chart */}
      <div>
        <h4 className="text-sm font-body font-medium text-foreground mb-4">Monthly Attendance Trend</h4>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyTrend} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="week" 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
              />
              <YAxis 
                domain={[80, 95]}
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: 'var(--color-muted-foreground)' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="attendance" 
                stroke="var(--color-primary)" 
                strokeWidth={3}
                dot={{ fill: 'var(--color-primary)', strokeWidth: 2, r: 6 }}
                activeDot={{ r: 8, stroke: 'var(--color-primary)', strokeWidth: 2 }}
                name="Attendance %"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart Legend */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-success rounded-full" />
              <span className="text-xs font-caption text-muted-foreground">Present</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-error rounded-full" />
              <span className="text-xs font-caption text-muted-foreground">Absent</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-primary rounded-full" />
              <span className="text-xs font-caption text-muted-foreground">Trend</span>
            </div>
          </div>
          <span className="text-xs font-caption text-muted-foreground">
            Average: 88.4%
          </span>
        </div>
      </div>
    </div>
  );
};

export default AttendanceChart;