import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Sidebar from '../../components/ui/Sidebar';
import Header from '../../components/ui/Header';
import ReportFilters from './components/ReportFilters';
import AttendanceChart from './components/AttendanceChart';
import SummaryCards from './components/SummaryCards';
import AttendanceTable from './components/AttendanceTable';
import StudentDetailModal from './components/StudentDetailModal';
import Icon from '../../components/AppIcon';

const AttendanceReports = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filters, setFilters] = useState({
    dateRange: 'thisMonth',
    startDate: '',
    endDate: '',
    class: 'all',
    reportType: 'daily',
    student: 'all'
  });

  // Mock data for charts
  const lineChartData = [
    { date: '01/12', present: 45, absent: 5, late: 2 },
    { date: '02/12', present: 48, absent: 3, late: 1 },
    { date: '03/12', present: 46, absent: 4, late: 2 },
    { date: '04/12', present: 49, absent: 2, late: 1 },
    { date: '05/12', present: 47, absent: 3, late: 2 },
    { date: '06/12', present: 50, absent: 1, late: 1 },
    { date: '07/12', present: 48, absent: 2, late: 2 }
  ];

  const pieChartData = [
    { name: 'Present', value: 337, color: '#4CAF50' },
    { name: 'Absent', value: 20, color: '#F44336' },
    { name: 'Late', value: 11, color: '#FF9800' }
  ];

  const summaryData = {
    totalStudents: 52,
    averageAttendance: 91.6,
    presentToday: 48,
    lowAttendanceCount: 3
  };

  // Mock attendance table data
  const attendanceTableData = [
    {
      rollNumber: '001',
      studentName: 'Aarav Kumar',
      class: 'Class 5',
      date: '07/12/2024',
      status: 'present',
      attendancePercentage: 96
    },
    {
      rollNumber: '002',
      studentName: 'Priya Sharma',
      class: 'Class 4',
      date: '07/12/2024',
      status: 'present',
      attendancePercentage: 94
    },
    {
      rollNumber: '003',
      studentName: 'Rahul Singh',
      class: 'Class 5',
      date: '07/12/2024',
      status: 'late',
      attendancePercentage: 89
    },
    {
      rollNumber: '004',
      studentName: 'Anita Devi',
      class: 'Class 3',
      date: '07/12/2024',
      status: 'present',
      attendancePercentage: 98
    },
    {
      rollNumber: '005',
      studentName: 'Vikash Yadav',
      class: 'Class 4',
      date: '07/12/2024',
      status: 'absent',
      attendancePercentage: 72
    },
    {
      rollNumber: '006',
      studentName: 'Kavya Patel',
      class: 'Class 5',
      date: '07/12/2024',
      status: 'present',
      attendancePercentage: 95
    },
    {
      rollNumber: '007',
      studentName: 'Arjun Gupta',
      class: 'Class 3',
      date: '07/12/2024',
      status: 'present',
      attendancePercentage: 91
    },
    {
      rollNumber: '008',
      studentName: 'Sneha Joshi',
      class: 'Class 4',
      date: '07/12/2024',
      status: 'present',
      attendancePercentage: 97
    },
    {
      rollNumber: '009',
      studentName: 'Karan Verma',
      class: 'Class 5',
      date: '07/12/2024',
      status: 'late',
      attendancePercentage: 86
    },
    {
      rollNumber: '010',
      studentName: 'Riya Agarwal',
      class: 'Class 3',
      date: '07/12/2024',
      status: 'present',
      attendancePercentage: 93
    },
    {
      rollNumber: '011',
      studentName: 'Deepak Rao',
      class: 'Class 4',
      date: '07/12/2024',
      status: 'absent',
      attendancePercentage: 68
    },
    {
      rollNumber: '012',
      studentName: 'Pooja Nair',
      class: 'Class 5',
      date: '07/12/2024',
      status: 'present',
      attendancePercentage: 99
    }
  ];

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    // In a real app, this would trigger data fetching based on filters
    console.log('Filters updated:', newFilters);
  };

  const handleExport = () => {
    // Mock CSV export functionality
    const csvContent = `Roll Number,Student Name,Class,Date,Status,Attendance %\n${
      attendanceTableData?.map(row => 
        `${row?.rollNumber},${row?.studentName},${row?.class},${row?.date},${row?.status},${row?.attendancePercentage}%`
      )?.join('\n')
    }`;
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL?.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `attendance-report-${new Date()?.toISOString()?.split('T')?.[0]}.csv`;
    a?.click();
    window.URL?.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleStudentClick = (student) => {
    setSelectedStudent(student);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedStudent(null);
  };

  useEffect(() => {
    // Simulate data loading based on filters
    console.log('Loading data for filters:', filters);
  }, [filters]);

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Attendance Reports - Rural School Attendance System</title>
        <meta name="description" content="Comprehensive attendance analytics and reporting for rural school management" />
      </Helmet>
      <Sidebar 
        isCollapsed={sidebarCollapsed} 
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} 
      />
      <div className={`transition-all duration-300 ${sidebarCollapsed ? 'ml-16' : 'ml-60'} md:ml-60 lg:${sidebarCollapsed ? 'ml-16' : 'ml-60'} sm:ml-0`}>
        <Header sidebarCollapsed={sidebarCollapsed} />
        
        <main className="p-6 space-y-6">
          {/* Page Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-heading font-bold text-foreground">
                Attendance Reports
              </h1>
              <p className="text-muted-foreground font-caption mt-1">
                Comprehensive analytics and reporting for student attendance tracking
              </p>
            </div>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground font-caption">
              <Icon name="Calendar" size={16} />
              <span>Last updated: {new Date()?.toLocaleDateString('en-IN')}</span>
            </div>
          </div>

          {/* Report Filters */}
          <ReportFilters
            onFiltersChange={handleFiltersChange}
            onExport={handleExport}
            onPrint={handlePrint}
          />

          {/* Summary Cards */}
          <SummaryCards summaryData={summaryData} />

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <AttendanceChart
              chartType="line"
              data={lineChartData}
              title="Daily Attendance Trends"
            />
            <AttendanceChart
              chartType="pie"
              data={pieChartData}
              title="Overall Attendance Distribution"
            />
          </div>

          {/* Monthly Comparison Chart */}
          <AttendanceChart
            chartType="bar"
            data={lineChartData}
            title="Weekly Attendance Comparison"
          />

          {/* Detailed Attendance Table */}
          <AttendanceTable
            data={attendanceTableData}
            onStudentClick={handleStudentClick}
          />

          {/* Low Attendance Alert Section */}
          <div className="bg-warning/10 border border-warning/20 rounded-lg p-6">
            <div className="flex items-start space-x-3">
              <Icon name="AlertTriangle" size={24} className="text-warning flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                  Low Attendance Alert
                </h3>
                <p className="text-sm text-muted-foreground font-caption mb-4">
                  The following students have attendance below 75% and require immediate attention:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {attendanceTableData?.filter(student => student?.attendancePercentage < 75)?.map((student, index) => (
                      <div key={index} className="bg-card border border-border rounded-lg p-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-body font-medium text-sm text-foreground">
                              {student?.studentName}
                            </p>
                            <p className="text-xs text-muted-foreground font-caption">
                              Roll: {student?.rollNumber} • {student?.class}
                            </p>
                          </div>
                          <span className="text-error font-body font-semibold text-sm">
                            {student?.attendancePercentage}%
                          </span>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
      {/* Student Detail Modal */}
      <StudentDetailModal
        student={selectedStudent}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
};

export default AttendanceReports;