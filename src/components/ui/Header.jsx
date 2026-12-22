import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const Header = ({ sidebarCollapsed = false }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [syncStatus, setSyncStatus] = useState('synced');
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // Load user data from localStorage and listen for changes
  useEffect(() => {
    const loadUserData = () => {
      try {
        const userData = localStorage.getItem('currentUser');
        if (userData) {
          setCurrentUser(JSON.parse(userData));
        } else {
          // Default fallback if no user data found
          setCurrentUser({
            name: 'Teacher',
            role: 'Teacher',
            school: 'Government Primary School, Rajpur',
            avatar: null
          });
        }
      } catch (error) {
        console.error('Error loading user data:', error);
        setCurrentUser({
          name: 'Teacher',
          role: 'Teacher',
          school: 'Government Primary School, Rajpur',
          avatar: null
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

  // Page titles mapping
  const pageTitles = {
    '/teacher-dashboard': 'Dashboard',
    '/mark-attendance': 'Mark Attendance',
    '/student-management': 'Student Management',
    '/attendance-reports': 'Attendance Reports',
    '/parent-notifications': 'Parent Notifications',
    '/teacher-login': 'Teacher Login'
  };

  const currentPageTitle = pageTitles?.[location?.pathname] || 'Rural School System';

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setSyncStatus('syncing');
      // Simulate sync process
      setTimeout(() => setSyncStatus('synced'), 2000);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setSyncStatus('offline');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const getSyncStatusIcon = () => {
    switch (syncStatus) {
      case 'syncing':
        return 'RefreshCw';
      case 'offline':
        return 'WifiOff';
      default:
        return 'Wifi';
    }
  };

  const getSyncStatusColor = () => {
    switch (syncStatus) {
      case 'syncing':
        return 'text-warning';
      case 'offline':
        return 'text-error';
      default:
        return 'text-success';
    }
  };

  const getSyncStatusText = () => {
    switch (syncStatus) {
      case 'syncing':
        return 'Syncing...';
      case 'offline':
        return 'Offline Mode';
      default:
        return 'All data synced';
    }
  };

  // Handle sign out functionality
  const handleSignOut = () => {
    try {
      // Close the profile menu
      setShowProfileMenu(false);
      
      // Clear ALL stored session data
      localStorage.clear();
      sessionStorage.clear();
      
      // Clear current user state
      setCurrentUser(null);
      
      // Show user feedback
      console.log('Signing out user...');
      
      // Navigate to login page
      navigate('/teacher-login', { replace: true });
      
      // Optional: Show success message (could be implemented with a toast system)
      console.log('Successfully signed out');
      
    } catch (error) {
      console.error('Error during sign out:', error);
      // Even if there's an error, still navigate to login
      navigate('/teacher-login', { replace: true });
    }
  };

  // Don't render header content if no user data is available
  if (!currentUser) {
    return (
      <header className={`
        sticky top-0 z-50 bg-card border-b border-border
        transition-all duration-300 ease-out
        ${sidebarCollapsed ? 'ml-16' : 'ml-60'}
        md:ml-60 lg:${sidebarCollapsed ? 'ml-16' : 'ml-60'}
        sm:ml-0 xs:ml-0
      `}>
        <div className="flex items-center justify-center h-16 px-6">
          <span className="text-muted-foreground">Loading...</span>
        </div>
      </header>
    );
  }

  return (
    <header 
      className={`
        sticky top-0 z-50 bg-card border-b border-border
        transition-all duration-300 ease-out
        ${sidebarCollapsed ? 'ml-16' : 'ml-60'}
        md:ml-60 lg:${sidebarCollapsed ? 'ml-16' : 'ml-60'}
        sm:ml-0 xs:ml-0
      `}
    >
      <div className="flex items-center justify-between h-16 px-6">
        {/* Page Title Section */}
        <div className="flex items-center space-x-4">
          <div>
            <h1 className="text-lg font-heading font-semibold text-foreground">
              {currentPageTitle}
            </h1>
            <p className="text-sm text-muted-foreground font-caption">
              {currentUser?.school}
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          {/* Sync Status */}
          <div className="flex items-center space-x-2 px-3 py-1 rounded-full bg-muted">
            <Icon 
              name={getSyncStatusIcon()} 
              size={16} 
              className={`${getSyncStatusColor()} ${syncStatus === 'syncing' ? 'animate-spin' : ''}`}
            />
            <span className={`text-xs font-caption ${getSyncStatusColor()}`}>
              {getSyncStatusText()}
            </span>
          </div>

          {/* Notifications */}
          <button className="
            relative p-2 rounded-lg hover:bg-muted transition-colors duration-150
            min-h-touch min-w-touch
          ">
            <Icon name="Bell" size={20} />
            <span className="
              absolute -top-1 -right-1 w-5 h-5 bg-error text-error-foreground
              rounded-full text-xs font-caption flex items-center justify-center
            ">
              3
            </span>
          </button>

          {/* Profile Menu */}
          <div className="relative">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="
                flex items-center space-x-3 p-2 rounded-lg hover:bg-muted
                transition-colors duration-150 min-h-touch
              "
            >
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <Icon name="User" size={16} color="white" />
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-sm font-body font-medium text-foreground">
                  {currentUser?.name}
                </p>
                <p className="text-xs text-muted-foreground font-caption">
                  {currentUser?.role}
                </p>
              </div>
              <Icon 
                name="ChevronDown" 
                size={16} 
                className={`transition-transform duration-150 ${showProfileMenu ? 'rotate-180' : ''}`}
              />
            </button>

            {/* Profile Dropdown */}
            {showProfileMenu && (
              <div className="
                absolute right-0 top-full mt-2 w-64 bg-popover border border-border
                rounded-lg shadow-elevation-3 z-[1200]
              ">
                <div className="p-4 border-b border-border">
                  <p className="font-body font-medium text-foreground">
                    {currentUser?.name}
                  </p>
                  <p className="text-sm text-muted-foreground font-caption">
                    {currentUser?.role}
                  </p>
                  <p className="text-xs text-muted-foreground font-caption mt-1">
                    {currentUser?.school}
                  </p>
                </div>
                
                <div className="p-2">
                  <button className="
                    w-full flex items-center space-x-3 px-3 py-2 rounded-md
                    hover:bg-muted transition-colors duration-150 text-left
                  ">
                    <Icon name="User" size={16} />
                    <span className="font-body text-sm">Profile Settings</span>
                  </button>
                  
                  <button className="
                    w-full flex items-center space-x-3 px-3 py-2 rounded-md
                    hover:bg-muted transition-colors duration-150 text-left
                  ">
                    <Icon name="Settings" size={16} />
                    <span className="font-body text-sm">Preferences</span>
                  </button>
                  
                  <button className="
                    w-full flex items-center space-x-3 px-3 py-2 rounded-md
                    hover:bg-muted transition-colors duration-150 text-left
                  ">
                    <Icon name="HelpCircle" size={16} />
                    <span className="font-body text-sm">Help & Support</span>
                  </button>
                  
                  <hr className="my-2 border-border" />
                  
                  <button 
                    onClick={handleSignOut}
                    className="
                      w-full flex items-center space-x-3 px-3 py-2 rounded-md
                      hover:bg-destructive hover:text-destructive-foreground
                      transition-colors duration-150 text-left text-destructive
                    "
                  >
                    <Icon name="LogOut" size={16} />
                    <span className="font-body text-sm">Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* Click outside to close profile menu */}
      {showProfileMenu && (
        <div 
          className="fixed inset-0 z-[1100]"
          onClick={() => setShowProfileMenu(false)}
        />
      )}
    </header>
  );
};

export default Header;