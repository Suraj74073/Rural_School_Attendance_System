import React from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const AttendanceChart = ({ chartType = 'line', data, title }) => {
  const colors = {
    present: '#4CAF50',
    absent: '#F44336',
    late: '#FF9800',
    primary: '#2196F3'
  };

  const pieColors = ['#4CAF50', '#F44336', '#FF9800', '#2196F3', '#9C27B0'];

  const renderLineChart = () => (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
        <XAxis 
          dataKey="date" 
          stroke="#757575"
          fontSize={12}
        />
        <YAxis 
          stroke="#757575"
          fontSize={12}
        />
        <Tooltip 
          contentStyle={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #E0E0E0',
            borderRadius: '8px',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
          }}
        />
        <Legend />
        <Line 
          type="monotone" 
          dataKey="present" 
          stroke={colors?.present} 
          strokeWidth={2}
          name="Present"
          dot={{ fill: colors?.present, strokeWidth: 2, r: 4 }}
        />
        <Line 
          type="monotone" 
          dataKey="absent" 
          stroke={colors?.absent} 
          strokeWidth={2}
          name="Absent"
          dot={{ fill: colors?.absent, strokeWidth: 2, r: 4 }}
        />
        <Line 
          type="monotone" 
          dataKey="late" 
          stroke={colors?.late} 
          strokeWidth={2}
          name="Late"
          dot={{ fill: colors?.late, strokeWidth: 2, r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );

  const renderBarChart = () => (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
        <XAxis 
          dataKey="date" 
          stroke="#757575"
          fontSize={12}
        />
        <YAxis 
          stroke="#757575"
          fontSize={12}
        />
        <Tooltip 
          contentStyle={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #E0E0E0',
            borderRadius: '8px',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
          }}
        />
        <Legend />
        <Bar dataKey="present" fill={colors?.present} name="Present" />
        <Bar dataKey="absent" fill={colors?.absent} name="Absent" />
        <Bar dataKey="late" fill={colors?.late} name="Late" />
      </BarChart>
    </ResponsiveContainer>
  );

  const renderPieChart = () => (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, percent }) => `${name} ${(percent * 100)?.toFixed(0)}%`}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
        >
          {data?.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={pieColors?.[index % pieColors?.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  );

  const renderChart = () => {
    switch (chartType) {
      case 'bar':
        return renderBarChart();
      case 'pie':
        return renderPieChart();
      default:
        return renderLineChart();
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
        {title}
      </h3>
      <div className="w-full">
        {renderChart()}
      </div>
    </div>
  );
};

export default AttendanceChart;