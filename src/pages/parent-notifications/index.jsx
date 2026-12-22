import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/ui/Sidebar';
import Header from '../../components/ui/Header';
import NotificationHistory from './components/NotificationHistory';
import MessageComposer from './components/MessageComposer';
import AutomationSettings from './components/AutomationSettings';
import DeliveryReports from './components/DeliveryReports';
import ContactManagement from './components/ContactManagement';
import Icon from '../../components/AppIcon';


const ParentNotifications = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('compose');
  const [isLoading, setIsLoading] = useState(false);

  // Mock data for notifications
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      studentName: "Aarav Sharma",
      parentName: "Priya Sharma",
      parentPhone: "9876543210",
      parentEmail: "priya.sharma@gmail.com",
      message: "Dear Parent, your child Aarav Sharma was absent from school today (07/09/2025). Please ensure regular attendance. - Government Primary School, Rajpur",
      type: "sms",
      status: "delivered",
      timestamp: new Date(Date.now() - 3600000),
      contact: "9876543210"
    },
    {
      id: 2,
      studentName: "Kavya Patel",
      parentName: "Rajesh Patel",
      parentPhone: "9123456789",
      parentEmail: "rajesh.patel@yahoo.com",
      message: "Dear Parent, Kavya Patel's attendance is 68% which is below required 75%. Please take necessary action. - Government Primary School, Rajpur",
      type: "email",
      status: "delivered",
      timestamp: new Date(Date.now() - 7200000),
      contact: "rajesh.patel@yahoo.com"
    },
    {
      id: 3,
      studentName: "Arjun Singh",
      parentName: "Sunita Singh",
      parentPhone: "9234567890",
      parentEmail: null,
      message: "Dear Parent, your child Arjun Singh was absent from school today (06/09/2025). Please ensure regular attendance. - Government Primary School, Rajpur",
      type: "sms",
      status: "failed",
      timestamp: new Date(Date.now() - 86400000),
      contact: "9234567890"
    },
    {
      id: 4,
      studentName: "Diya Gupta",
      parentName: "Amit Gupta",
      parentPhone: "9345678901",
      parentEmail: "amit.gupta@gmail.com",
      message: "Dear Parent, this is to inform you about an important school announcement. Please contact the school for details. - Government Primary School, Rajpur",
      type: "sms",
      status: "pending",
      timestamp: new Date(Date.now() - 1800000),
      contact: "9345678901"
    },
    {
      id: 5,
      studentName: "Rohan Kumar",
      parentName: "Meera Kumar",
      parentPhone: "9456789012",
      parentEmail: "meera.kumar@hotmail.com",
      message: "प्रिय अभिभावक, आपका बच्चा Rohan Kumar आज स्कूल में अनुपस्थित था (07/09/2025)। कृपया नियमित उपस्थिति सुनिश्चित करें। - Government Primary School, Rajpur",
      type: "sms",
      status: "delivered",
      timestamp: new Date(Date.now() - 5400000),
      contact: "9456789012"
    }
  ]);

  // Mock data for students
  const [students] = useState([
    {
      id: 1,
      name: "Aarav Sharma",
      rollNumber: "001",
      class: "Class 5",
      parentName: "Priya Sharma",
      parentPhone: "9876543210",
      parentEmail: "priya.sharma@gmail.com",
      attendancePercentage: 85
    },
    {
      id: 2,
      name: "Kavya Patel",
      rollNumber: "002",
      class: "Class 4",
      parentName: "Rajesh Patel",
      parentPhone: "9123456789",
      parentEmail: "rajesh.patel@yahoo.com",
      attendancePercentage: 68
    },
    {
      id: 3,
      name: "Arjun Singh",
      rollNumber: "003",
      class: "Class 5",
      parentName: "Sunita Singh",
      parentPhone: "9234567890",
      parentEmail: null,
      attendancePercentage: 72
    },
    {
      id: 4,
      name: "Diya Gupta",
      rollNumber: "004",
      class: "Class 3",
      parentName: "Amit Gupta",
      parentPhone: "9345678901",
      parentEmail: "amit.gupta@gmail.com",
      attendancePercentage: 91
    },
    {
      id: 5,
      name: "Rohan Kumar",
      rollNumber: "005",
      class: "Class 4",
      parentName: "Meera Kumar",
      parentPhone: "9456789012",
      parentEmail: "meera.kumar@hotmail.com",
      attendancePercentage: 78
    },
    {
      id: 6,
      name: "Ananya Reddy",
      rollNumber: "006",
      class: "Class 5",
      parentName: "Sanjay Reddy",
      parentPhone: "9567890123",
      parentEmail: "sanjay.reddy@gmail.com",
      attendancePercentage: 89
    }
  ]);

  // Mock data for automation settings
  const [automationSettings, setAutomationSettings] = useState({
    automationEnabled: true,
    dailyAbsenceNotifications: true,
    consecutiveAbsenceThreshold: 3,
    absenceNotificationTime: "end-of-day",
    lowAttendanceWarnings: true,
    attendanceThreshold: 75,
    warningFrequency: "weekly",
    dailySummaryEnabled: true,
    summaryRecipients: "principal@school.gov.in, admin@school.gov.in",
    preferredLanguage: "english",
    defaultNotificationMethod: "sms",
    includeAttendancePercentage: true
  });

  // Mock data for delivery reports
  const [reportData] = useState({
    totalSent: 156,
    delivered: 142,
    failed: 8,
    pending: 6,
    sms: {
      total: 98,
      delivered: 89,
      failed: 6
    },
    email: {
      total: 58,
      delivered: 53,
      failed: 2
    }
  });

  // Mock data for contacts
  const [contacts, setContacts] = useState(
    students?.map(student => ({
      id: student?.id,
      studentName: student?.name,
      rollNumber: student?.rollNumber,
      parentName: student?.parentName,
      parentPhone: student?.parentPhone,
      parentEmail: student?.parentEmail,
      relationship: "Parent"
    }))
  );

  const tabs = [
    { id: 'compose', label: 'Compose', icon: 'Edit' },
    { id: 'history', label: 'History', icon: 'History' },
    { id: 'reports', label: 'Reports', icon: 'BarChart3' },
    { id: 'contacts', label: 'Contacts', icon: 'Users' },
    { id: 'automation', label: 'Automation', icon: 'Settings' }
  ];

  const handleSendNotification = async (notificationData) => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Create new notifications for each selected student
    const newNotifications = notificationData?.studentIds?.map(studentId => {
      const student = students?.find(s => s?.id === studentId);
      return {
        id: Date.now() + Math.random(),
        studentName: student?.name,
        parentName: student?.parentName,
        parentPhone: student?.parentPhone,
        parentEmail: student?.parentEmail,
        message: notificationData?.message,
        type: notificationData?.type,
        status: Math.random() > 0.1 ? 'delivered' : 'failed', // 90% success rate
        timestamp: new Date(),
        contact: notificationData?.type === 'sms' ? student?.parentPhone : student?.parentEmail
      };
    });
    
    setNotifications(prev => [...newNotifications, ...prev]);
    setIsLoading(false);
    
    // Show success message (in real app, use toast notification)
    alert(`Notification sent to ${notificationData?.studentIds?.length} recipients`);
  };

  const handleRetryNotification = async (notification) => {
    setIsLoading(true);
    
    // Simulate retry
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setNotifications(prev => prev?.map(n => 
      n?.id === notification?.id 
        ? { ...n, status: Math.random() > 0.3 ? 'delivered' : 'failed', timestamp: new Date() }
        : n
    ));
    
    setIsLoading(false);
  };

  const handleViewDetails = (notification) => {
    // In real app, open modal with detailed information
    alert(`Notification Details:\n\nStudent: ${notification?.studentName}\nParent: ${notification?.parentName}\nType: ${notification?.type?.toUpperCase()}\nStatus: ${notification?.status}\nMessage: ${notification?.message}`);
  };

  const handleUpdateSettings = (newSettings) => {
    setAutomationSettings(newSettings);
    // In real app, save to backend
    alert('Automation settings updated successfully');
  };

  const handleUpdateContact = (updatedContact) => {
    setContacts(prev => prev?.map(c => 
      c?.id === updatedContact?.id ? updatedContact : c
    ));
    // In real app, save to backend
    alert('Contact updated successfully');
  };

  const handleBulkUpdate = (selectedIds, updateData) => {
    setContacts(prev => prev?.map(c => 
      selectedIds?.includes(c?.id) ? { ...c, ...updateData } : c
    ));
    // In real app, save to backend
    alert(`${selectedIds?.length} contacts updated successfully`);
  };

  const handleRefreshData = () => {
    // In real app, fetch fresh data from backend
    alert('Data refreshed successfully');
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'compose':
        return (
          <MessageComposer
            students={students}
            onSendNotification={handleSendNotification}
            isLoading={isLoading}
          />
        );
      case 'history':
        return (
          <NotificationHistory
            notifications={notifications}
            onRetryNotification={handleRetryNotification}
            onViewDetails={handleViewDetails}
          />
        );
      case 'reports':
        return (
          <DeliveryReports
            reportData={reportData}
            onRefreshData={handleRefreshData}
          />
        );
      case 'contacts':
        return (
          <ContactManagement
            contacts={contacts}
            onUpdateContact={handleUpdateContact}
            onBulkUpdate={handleBulkUpdate}
          />
        );
      case 'automation':
        return (
          <AutomationSettings
            settings={automationSettings}
            onUpdateSettings={handleUpdateSettings}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar 
        isCollapsed={sidebarCollapsed} 
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} 
      />
      <div className={`transition-all duration-300 ${sidebarCollapsed ? 'ml-16' : 'ml-60'} md:ml-60 lg:${sidebarCollapsed ? 'ml-16' : 'ml-60'} sm:ml-0`}>
        <Header sidebarCollapsed={sidebarCollapsed} />
        
        <main className="p-6">
          {/* Page Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-heading font-semibold text-foreground">
                  Parent Notifications
                </h1>
                <p className="text-muted-foreground font-caption mt-1">
                  Manage SMS and email communications with parents
                </p>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-2 bg-muted rounded-lg">
                  <Icon name="Users" size={16} className="text-primary" />
                  <span className="text-sm font-body text-foreground">
                    {students?.length} Students
                  </span>
                </div>
                
                <div className="flex items-center gap-2 px-3 py-2 bg-muted rounded-lg">
                  <Icon name="MessageSquare" size={16} className="text-success" />
                  <span className="text-sm font-body text-foreground">
                    {notifications?.filter(n => n?.status === 'delivered')?.length} Delivered
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="mb-6">
            <div className="border-b border-border">
              <nav className="flex space-x-8 overflow-x-auto">
                {tabs?.map((tab) => (
                  <button
                    key={tab?.id}
                    onClick={() => setActiveTab(tab?.id)}
                    className={`
                      flex items-center gap-2 py-3 px-1 border-b-2 font-medium text-sm
                      transition-colors duration-150 whitespace-nowrap
                      ${activeTab === tab?.id
                        ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
                      }
                    `}
                  >
                    <Icon name={tab?.icon} size={16} />
                    <span className="font-body">{tab?.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Tab Content */}
          <div className="space-y-6">
            {renderTabContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default ParentNotifications;