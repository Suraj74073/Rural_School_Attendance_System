import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/ui/Sidebar';
import Header from '../../components/ui/Header';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

import AttendanceStats from './components/AttendanceStats';
import QuickActions from './components/QuickActions';
import DateSelector from './components/DateSelector';
import StudentList from './components/StudentList';

const MarkAttendance = () => {
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [attendance, setAttendance] = useState({});
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [syncStatus, setSyncStatus] = useState('synced');

  // Mock student data
  const students = [
    {
      id: 'STU001',
      rollNumber: '001',
      name: 'Aarav Sharma',
      class: '5',
      section: 'A',
      photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
    },
    {
      id: 'STU002',
      rollNumber: '002',
      name: 'Priya Patel',
      class: '5',
      section: 'A',
      photo: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
    },
    {
      id: 'STU003',
      rollNumber: '003',
      name: 'Arjun Kumar',
      class: '5',
      section: 'A',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
    },
    {
      id: 'STU004',
      rollNumber: '004',
      name: 'Kavya Singh',
      class: '5',
      section: 'A',
      photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
    },
    {
      id: 'STU005',
      rollNumber: '005',
      name: 'Rohan Gupta',
      class: '5',
      section: 'A',
      photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face'
    },
    {
      id: 'STU006',
      rollNumber: '006',
      name: 'Ananya Reddy',
      class: '5',
      section: 'A',
      photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face'
    },
    {
      id: 'STU007',
      rollNumber: '007',
      name: 'Vikram Joshi',
      class: '5',
      section: 'A',
      photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face'
    },
    {
      id: 'STU008',
      rollNumber: '008',
      name: 'Ishita Agarwal',
      class: '5',
      section: 'A',
      photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face'
    },
    {
      id: 'STU009',
      rollNumber: '009',
      name: 'Karan Mehta',
      class: '5',
      section: 'A',
      photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face'
    },
    {
      id: 'STU010',
      rollNumber: '010',
      name: 'Sneha Verma',
      class: '5',
      section: 'A',
      photo: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face'
    }
  ];

  // Mock submitted dates
  const submittedDates = [
    '2025-01-05',
    '2025-01-04',
    '2025-01-03'
  ];

  // Calculate attendance statistics
  const attendanceStats = useMemo(() => {
    const stats = {
      present: 0,
      absent: 0,
      late: 0,
      notMarked: 0
    };

    students?.forEach(student => {
      const studentAttendance = attendance?.[student?.id];
      if (studentAttendance?.status) {
        stats[studentAttendance.status]++;
      } else {
        stats.notMarked++;
      }
    });

    return stats;
  }, [attendance, students]);

  // Check if current date is submitted
  useEffect(() => {
    const dateStr = selectedDate?.toISOString()?.split('T')?.[0];
    setIsSubmitted(submittedDates?.includes(dateStr));
    
    // Load existing attendance for the date (mock data)
    if (dateStr === '2025-01-06') {
      setAttendance({
        'STU001': { status: 'present', photoVerified: true },
        'STU002': { status: 'present', photoVerified: false },
        'STU003': { status: 'absent', photoVerified: false },
        'STU004': { status: 'late', photoVerified: true }
      });
    } else {
      setAttendance({});
    }
  }, [selectedDate]);

  const handleAttendanceChange = (studentId, status, photoVerified = false) => {
    if (isSubmitted) return;
    
    setAttendance(prev => ({
      ...prev,
      [studentId]: {
        ...prev?.[studentId],
        status,
        photoVerified: photoVerified || prev?.[studentId]?.photoVerified || false,
        timestamp: new Date()?.toISOString()
      }
    }));
  };

  const handlePhotoVerify = (studentId) => {
    if (isSubmitted) return;
    
    // Mock photo verification process
    setTimeout(() => {
      setAttendance(prev => ({
        ...prev,
        [studentId]: {
          ...prev?.[studentId],
          photoVerified: true
        }
      }));
    }, 1000);
  };

  const handleMarkAllPresent = () => {
    if (isSubmitted) return;
    
    const newAttendance = {};
    students?.forEach(student => {
      newAttendance[student.id] = {
        status: 'present',
        photoVerified: false,
        timestamp: new Date()?.toISOString()
      };
    });
    setAttendance(newAttendance);
    setSelectedStudents([]);
  };

  const handleMarkSelectedAbsent = () => {
    if (isSubmitted || selectedStudents?.length === 0) return;
    
    const newAttendance = { ...attendance };
    selectedStudents?.forEach(studentId => {
      newAttendance[studentId] = {
        ...newAttendance?.[studentId],
        status: 'absent',
        timestamp: new Date()?.toISOString()
      };
    });
    setAttendance(newAttendance);
    setSelectedStudents([]);
  };

  const handleBulkPhotoVerify = () => {
    if (isSubmitted) return;
    
    // Mock bulk photo verification
    const presentStudents = students?.filter(student => 
      attendance?.[student?.id]?.status === 'present'
    );
    
    presentStudents?.forEach(student => {
      setTimeout(() => {
        handlePhotoVerify(student?.id);
      }, Math.random() * 2000);
    });
  };

  const handleSubmitAttendance = async () => {
    if (isSubmitted) return;
    
    const unmarkedStudents = students?.filter(student => 
      !attendance?.[student?.id]?.status
    );
    
    if (unmarkedStudents?.length > 0) {
      const proceed = window.confirm(
        `${unmarkedStudents?.length} students are not marked. Do you want to continue?`
      );
      if (!proceed) return;
    }
    
    setIsLoading(true);
    setSyncStatus('syncing');
    
    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mark as submitted
      setIsSubmitted(true);
      setSyncStatus('synced');
      
      // Show success message
      alert('Attendance submitted successfully!');
      
    } catch (error) {
      setSyncStatus('error');
      alert('Failed to submit attendance. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const canSubmit = () => {
    const markedCount = Object.keys(attendance)?.filter(
      key => attendance?.[key]?.status
    )?.length;
    return markedCount > 0 && !isSubmitted;
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar 
        isCollapsed={sidebarCollapsed} 
        onToggle={setSidebarCollapsed} 
      />
      <div className={`transition-all duration-300 ${sidebarCollapsed ? 'ml-16' : 'ml-60'} md:ml-60 lg:${sidebarCollapsed ? 'ml-16' : 'ml-60'} sm:ml-0`}>
        <Header sidebarCollapsed={sidebarCollapsed} />
        
        <main className="p-6 space-y-6">
          {/* Page Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-heading font-bold text-foreground">
                Mark Attendance
              </h1>
              <p className="text-muted-foreground font-caption mt-1">
                Record daily student attendance with photo verification
              </p>
            </div>
            
            {/* Submit Button */}
            <Button
              variant={canSubmit() ? "default" : "outline"}
              size="lg"
              iconName="Save"
              iconPosition="left"
              loading={isLoading}
              disabled={!canSubmit()}
              onClick={handleSubmitAttendance}
            >
              {isSubmitted ? 'Submitted' : 'Submit Attendance'}
            </Button>
          </div>

          {/* Date Selector */}
          <DateSelector
            selectedDate={selectedDate}
            onDateChange={setSelectedDate}
            submittedDates={submittedDates}
          />

          {/* Attendance Stats */}
          <AttendanceStats
            stats={attendanceStats}
            totalStudents={students?.length}
          />

          {/* Quick Actions */}
          <QuickActions
            onMarkAllPresent={handleMarkAllPresent}
            onMarkSelectedAbsent={handleMarkSelectedAbsent}
            selectedStudents={selectedStudents}
            isSubmitted={isSubmitted}
            onBulkPhotoVerify={handleBulkPhotoVerify}
          />

          {/* Student List */}
          <StudentList
            students={students}
            attendance={attendance}
            onAttendanceChange={handleAttendanceChange}
            onPhotoVerify={handlePhotoVerify}
            onStudentSelect={setSelectedStudents}
            selectedStudents={selectedStudents}
            isSubmitted={isSubmitted}
          />

          {/* Bottom Actions */}
          <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-border">
            <Button
              variant="outline"
              iconName="ArrowLeft"
              iconPosition="left"
              onClick={() => navigate('/teacher-dashboard')}
              fullWidth
              className="sm:w-auto"
            >
              Back to Dashboard
            </Button>
            
            <Button
              variant="outline"
              iconName="BarChart3"
              iconPosition="left"
              onClick={() => navigate('/attendance-reports')}
              fullWidth
              className="sm:w-auto"
            >
              View Reports
            </Button>
            
            <div className="flex-1" />
            
            <Button
              variant={canSubmit() ? "default" : "outline"}
              size="lg"
              iconName="Save"
              iconPosition="left"
              loading={isLoading}
              disabled={!canSubmit()}
              onClick={handleSubmitAttendance}
              fullWidth
              className="sm:w-auto"
            >
              {isSubmitted ? 'Submitted' : 'Submit Attendance'}
            </Button>
          </div>

          {/* Offline Indicator */}
          {syncStatus === 'offline' && (
            <div className="fixed bottom-4 right-4 bg-warning text-warning-foreground px-4 py-2 rounded-lg shadow-elevation-3">
              <div className="flex items-center space-x-2">
                <Icon name="WifiOff" size={16} />
                <span className="text-sm font-caption">
                  Working offline - Data will sync when connected
                </span>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default MarkAttendance;