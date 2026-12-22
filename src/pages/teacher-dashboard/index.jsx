import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Sidebar from '../../components/ui/Sidebar';
import Header from '../../components/ui/Header';
import MetricsCard from './components/MetricsCard';
import RecentActivityCard from './components/RecentActivityCard';
import QuickActionsCard from './components/QuickActionsCard';
import ClassSummaryCard from './components/ClassSummaryCard';
import LowAttendanceWarnings from './components/LowAttendanceWarnings';
import AttendanceChart from './components/AttendanceChart';

const TeacherDashboard = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [currentUser, setCurrentUser] = useState(null);

  // Load user data from localStorage and listen for changes
  useEffect(() => {
    const loadUserData = () => {
      try {
        const userData = localStorage.getItem('currentUser');
        if (userData) {
          setCurrentUser(JSON.parse(userData));
        } else {
          // Fallback data if no user found
          setCurrentUser({
            name: 'Teacher',
            role: 'Teacher',
            school: 'Government Primary School, Rajpur'
          });
        }
      } catch (error) {
        console.error('Error loading user data:', error);
        setCurrentUser({
          name: 'Teacher',
          role: 'Teacher',
          school: 'Government Primary School, Rajpur'
        });
      }
    };

    // Load initial data
    loadUserData();

    // Listen for storage changes (when user logs in/out)
    const handleStorageChange = () => {
      loadUserData();
    };

    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  // Update current time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  // Mock dashboard metrics - in real app this would be user-specific
  const todayMetrics = {
    totalStudents: 116,
    presentToday: 102,
    absentToday: 14,
    attendancePercentage: 87.9,
    lateArrivals: 3,
    newStudents: 2
  };

  const formatDate = (date) => {
    return date?.toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (date) => {
    return date?.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getGreeting = () => {
    const hour = currentTime?.getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  // Show loading state while user data is being loaded
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="mt-2 text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Teacher Dashboard - Rural School Attendance System</title>
        <meta name="description" content="Comprehensive dashboard for rural school teachers to manage daily attendance, view analytics, and access quick actions for student management." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Sidebar 
          isCollapsed={sidebarCollapsed} 
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} 
        />
        
        <div className={`transition-all duration-300 ${sidebarCollapsed ? 'ml-16' : 'ml-60'} md:ml-60 lg:${sidebarCollapsed ? 'ml-16' : 'ml-60'} sm:ml-0`}>
          <Header sidebarCollapsed={sidebarCollapsed} />
          
          <main className="p-6">
            {/* Welcome Section */}
            <div className="mb-8">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h1 className="text-2xl font-heading font-semibold text-foreground mb-2">
                    {getGreeting()}, {currentUser?.name?.split(' ')?.[0] || 'Teacher'}! 👋
                  </h1>
                  <p className="text-muted-foreground font-body">
                    {formatDate(currentTime)} • {formatTime(currentTime)}
                  </p>
                </div>
                <div className="mt-4 sm:mt-0">
                  <div className="flex items-center space-x-2 px-4 py-2 bg-primary/10 rounded-lg">
                    <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
                    <span className="text-sm font-caption text-primary">System Online</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Metrics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <MetricsCard
                title="Total Students"
                value={todayMetrics?.totalStudents}
                subtitle="Enrolled this year"
                iconName="Users"
                iconColor="bg-primary"
                bgColor="bg-card"
                trend={{ value: '+2 new', isPositive: true }}
              />
              
              <MetricsCard
                title="Present Today"
                value={todayMetrics?.presentToday}
                subtitle={`${todayMetrics?.attendancePercentage}% attendance`}
                iconName="UserCheck"
                iconColor="bg-success"
                bgColor="bg-card"
                trend={{ value: '+5.2%', isPositive: true }}
              />
              
              <MetricsCard
                title="Absent Today"
                value={todayMetrics?.absentToday}
                subtitle="Notifications sent"
                iconName="UserX"
                iconColor="bg-error"
                bgColor="bg-card"
                trend={{ value: '-2.1%', isPositive: true }}
              />
              
              <MetricsCard
                title="Late Arrivals"
                value={todayMetrics?.lateArrivals}
                subtitle="After 9:00 AM"
                iconName="Clock"
                iconColor="bg-warning"
                bgColor="bg-card"
                trend={{ value: '-1 today', isPositive: true }}
              />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              {/* Left Column - Recent Activity & Quick Actions */}
              <div className="lg:col-span-2 space-y-6">
                <RecentActivityCard />
                <QuickActionsCard />
              </div>

              {/* Right Column - Class Summary */}
              <div className="space-y-6">
                <ClassSummaryCard />
              </div>
            </div>

            {/* Bottom Section */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              {/* Attendance Chart */}
              <div className="xl:col-span-2">
                <AttendanceChart />
              </div>

              {/* Low Attendance Warnings */}
              <div>
                <LowAttendanceWarnings />
              </div>
            </div>

            {/* Footer Info */}
            <div className="mt-8 pt-6 border-t border-border">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-sm text-muted-foreground">
                <div className="flex items-center space-x-4">
                  <span className="font-caption">Last sync: {formatTime(currentTime)}</span>
                  <span className="font-caption">•</span>
                  <span className="font-caption">Data updated automatically</span>
                </div>
                <div className="mt-2 sm:mt-0">
                  <span className="font-caption">
                    {currentUser?.school} • Academic Year {new Date()?.getFullYear()}-{new Date()?.getFullYear() + 1}
                  </span>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
};

export default TeacherDashboard;