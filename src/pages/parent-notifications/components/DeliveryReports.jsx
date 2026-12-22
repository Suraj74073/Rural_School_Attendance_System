import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const DeliveryReports = ({ reportData, onRefreshData }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('7days');
  const [selectedType, setSelectedType] = useState('all');

  const periodOptions = [
    { value: '7days', label: 'Last 7 Days' },
    { value: '30days', label: 'Last 30 Days' },
    { value: '3months', label: 'Last 3 Months' }
  ];

  const typeOptions = [
    { value: 'all', label: 'All Types' },
    { value: 'sms', label: 'SMS Only' },
    { value: 'email', label: 'Email Only' }
  ];

  // Mock chart data based on selected filters
  const getChartData = () => {
    const baseData = [
      { date: '01/09', delivered: 45, failed: 3, pending: 2 },
      { date: '02/09', delivered: 52, failed: 1, pending: 1 },
      { date: '03/09', delivered: 38, failed: 5, pending: 0 },
      { date: '04/09', delivered: 41, failed: 2, pending: 3 },
      { date: '05/09', delivered: 47, failed: 4, pending: 1 },
      { date: '06/09', delivered: 39, failed: 1, pending: 2 },
      { date: '07/09', delivered: 44, failed: 3, pending: 0 }
    ];

    return baseData;
  };

  const getPieData = () => {
    const total = reportData?.totalSent;
    return [
      { name: 'Delivered', value: reportData?.delivered, color: '#4CAF50' },
      { name: 'Failed', value: reportData?.failed, color: '#F44336' },
      { name: 'Pending', value: reportData?.pending, color: '#FF9800' }
    ];
  };

  const getSuccessRate = () => {
    const rate = (reportData?.delivered / reportData?.totalSent) * 100;
    return rate?.toFixed(1);
  };

  const chartData = getChartData();
  const pieData = getPieData();

  return (
    <div className="space-y-6">
      {/* Header with Filters */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h2 className="text-lg font-heading font-semibold text-foreground">
              Delivery Reports
            </h2>
            <p className="text-sm text-muted-foreground font-caption">
              Track notification delivery performance and success rates
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e?.target?.value)}
              className="px-3 py-2 border border-border rounded-lg bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {periodOptions?.map(option => (
                <option key={option?.value} value={option?.value}>
                  {option?.label}
                </option>
              ))}
            </select>
            
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e?.target?.value)}
              className="px-3 py-2 border border-border rounded-lg bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              {typeOptions?.map(option => (
                <option key={option?.value} value={option?.value}>
                  {option?.label}
                </option>
              ))}
            </select>
            
            <button
              onClick={onRefreshData}
              className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors duration-150"
              title="Refresh Data"
            >
              <Icon name="RefreshCw" size={20} />
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground font-caption">Total Sent</p>
                <p className="text-2xl font-heading font-semibold text-foreground">
                  {reportData?.totalSent}
                </p>
              </div>
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="Send" size={20} className="text-primary" />
              </div>
            </div>
          </div>

          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground font-caption">Delivered</p>
                <p className="text-2xl font-heading font-semibold text-success">
                  {reportData?.delivered}
                </p>
              </div>
              <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                <Icon name="CheckCircle" size={20} className="text-success" />
              </div>
            </div>
          </div>

          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground font-caption">Failed</p>
                <p className="text-2xl font-heading font-semibold text-error">
                  {reportData?.failed}
                </p>
              </div>
              <div className="w-10 h-10 bg-error/10 rounded-lg flex items-center justify-center">
                <Icon name="XCircle" size={20} className="text-error" />
              </div>
            </div>
          </div>

          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground font-caption">Success Rate</p>
                <p className="text-2xl font-heading font-semibold text-primary">
                  {getSuccessRate()}%
                </p>
              </div>
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="TrendingUp" size={20} className="text-primary" />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Delivery Trends */}
        <div className="bg-card rounded-lg border border-border p-6">
          <h3 className="text-md font-heading font-medium text-foreground mb-4">
            Daily Delivery Trends
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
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
                    fontSize: '12px'
                  }}
                />
                <Bar dataKey="delivered" fill="#4CAF50" name="Delivered" />
                <Bar dataKey="failed" fill="#F44336" name="Failed" />
                <Bar dataKey="pending" fill="#FF9800" name="Pending" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Delivery Status Distribution */}
        <div className="bg-card rounded-lg border border-border p-6">
          <h3 className="text-md font-heading font-medium text-foreground mb-4">
            Delivery Status Distribution
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry?.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E0E0E0',
                    borderRadius: '8px',
                    fontSize: '12px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          {/* Legend */}
          <div className="flex justify-center gap-4 mt-4">
            {pieData?.map((entry) => (
              <div key={entry?.name} className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: entry?.color }}
                />
                <span className="text-sm font-body text-foreground">
                  {entry?.name} ({entry?.value})
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Detailed Breakdown */}
      <div className="bg-card rounded-lg border border-border">
        <div className="p-6 border-b border-border">
          <h3 className="text-md font-heading font-medium text-foreground">
            Detailed Breakdown
          </h3>
        </div>
        
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* SMS Statistics */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Icon name="MessageSquare" size={20} className="text-primary" />
                <h4 className="font-medium text-foreground font-body">SMS Notifications</h4>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground font-caption">Total SMS Sent</span>
                  <span className="font-medium text-foreground font-body">{reportData?.sms?.total}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground font-caption">Delivered</span>
                  <span className="font-medium text-success font-body">{reportData?.sms?.delivered}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground font-caption">Failed</span>
                  <span className="font-medium text-error font-body">{reportData?.sms?.failed}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground font-caption">Success Rate</span>
                  <span className="font-medium text-primary font-body">
                    {((reportData?.sms?.delivered / reportData?.sms?.total) * 100)?.toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>

            {/* Email Statistics */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Icon name="Mail" size={20} className="text-secondary" />
                <h4 className="font-medium text-foreground font-body">Email Notifications</h4>
              </div>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground font-caption">Total Emails Sent</span>
                  <span className="font-medium text-foreground font-body">{reportData?.email?.total}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground font-caption">Delivered</span>
                  <span className="font-medium text-success font-body">{reportData?.email?.delivered}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground font-caption">Failed</span>
                  <span className="font-medium text-error font-body">{reportData?.email?.failed}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground font-caption">Success Rate</span>
                  <span className="font-medium text-primary font-body">
                    {((reportData?.email?.delivered / reportData?.email?.total) * 100)?.toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeliveryReports;