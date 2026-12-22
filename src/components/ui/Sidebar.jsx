import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const Sidebar = ({ isCollapsed = false, onToggle }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navigationItems = [
    {
      label: 'Dashboard',
      path: '/teacher-dashboard',
      iconName: 'LayoutDashboard',
      tooltip: 'View daily overview and statistics'
    },
    {
      label: 'Mark Attendance',
      path: '/mark-attendance',
      iconName: 'UserCheck',
      tooltip: 'Record student attendance'
    },
    {
      label: 'Students',
      path: '/student-management',
      iconName: 'Users',
      tooltip: 'Manage student profiles'
    },
    {
      label: 'Reports',
      path: '/attendance-reports',
      iconName: 'BarChart3',
      tooltip: 'View attendance analytics'
    },
    {
      label: 'Notifications',
      path: '/parent-notifications',
      iconName: 'Bell',
      tooltip: 'Manage parent communications'
    }
  ];

  const handleNavigation = (path) => {
    navigate(path);
    setIsMobileOpen(false);
  };

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-[1100] md:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
      {/* Sidebar */}
      <aside 
        className={`
          fixed left-0 top-0 h-full bg-card border-r border-border z-[1000]
          transition-transform duration-300 ease-out
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
          md:translate-x-0
          ${isCollapsed ? 'w-16' : 'w-60'}
        `}
      >
        {/* Logo Section */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          {!isCollapsed && (
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="GraduationCap" size={20} color="white" />
              </div>
              <div>
                <h1 className="font-heading font-semibold text-sm text-foreground">
                  Rural School
                </h1>
                <p className="text-xs text-muted-foreground font-caption">
                  Attendance System
                </p>
              </div>
            </div>
          )}
          
          {/* Mobile Close Button */}
          <button
            onClick={() => setIsMobileOpen(false)}
            className="md:hidden p-1 rounded-md hover:bg-muted transition-colors duration-150"
          >
            <Icon name="X" size={20} />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {navigationItems?.map((item) => (
              <li key={item?.path}>
                <button
                  onClick={() => handleNavigation(item?.path)}
                  className={`
                    w-full flex items-center space-x-3 px-3 py-3 rounded-lg
                    transition-all duration-150 ease-out
                    min-h-touch group relative
                    ${isActivePath(item?.path)
                      ? 'bg-primary text-primary-foreground shadow-elevation-1'
                      : 'text-foreground hover:bg-muted hover:text-foreground'
                    }
                    ${isCollapsed ? 'justify-center' : 'justify-start'}
                  `}
                  title={isCollapsed ? item?.tooltip : ''}
                >
                  <Icon 
                    name={item?.iconName} 
                    size={20} 
                    className="flex-shrink-0"
                  />
                  {!isCollapsed && (
                    <span className="font-body font-medium text-sm truncate">
                      {item?.label}
                    </span>
                  )}
                  
                  {/* Tooltip for collapsed state */}
                  {isCollapsed && (
                    <div className="
                      absolute left-full ml-2 px-2 py-1 bg-popover text-popover-foreground
                      text-xs rounded-md shadow-elevation-2 opacity-0 invisible
                      group-hover:opacity-100 group-hover:visible
                      transition-all duration-150 whitespace-nowrap z-50
                    ">
                      {item?.label}
                    </div>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer Section */}
        {!isCollapsed && (
          <div className="p-4 border-t border-border">
            <div className="text-xs text-muted-foreground font-caption text-center">
              <p>Government of India</p>
              <p className="mt-1">Education Initiative</p>
            </div>
          </div>
        )}
      </aside>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsMobileOpen(true)}
        className="
          fixed top-4 left-4 z-[1200] p-2 bg-primary text-primary-foreground
          rounded-lg shadow-elevation-2 md:hidden
          transition-transform duration-150 ease-out
          hover:scale-105 min-h-touch min-w-touch
        "
      >
        <Icon name="Menu" size={20} />
      </button>
    </>
  );
};

export default Sidebar;