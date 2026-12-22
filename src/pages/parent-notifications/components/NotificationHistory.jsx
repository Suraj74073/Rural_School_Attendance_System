import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const NotificationHistory = ({ notifications, onRetryNotification, onViewDetails }) => {
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const getStatusIcon = (status) => {
    switch (status) {
      case 'delivered':
        return { icon: 'CheckCircle', color: 'text-success' };
      case 'failed':
        return { icon: 'XCircle', color: 'text-error' };
      case 'pending':
        return { icon: 'Clock', color: 'text-warning' };
      default:
        return { icon: 'AlertCircle', color: 'text-muted-foreground' };
    }
  };

  const getStatusBadge = (status) => {
    const baseClasses = "px-2 py-1 rounded-full text-xs font-medium";
    switch (status) {
      case 'delivered':
        return `${baseClasses} bg-green-100 text-green-800`;
      case 'failed':
        return `${baseClasses} bg-red-100 text-red-800`;
      case 'pending':
        return `${baseClasses} bg-yellow-100 text-yellow-800`;
      default:
        return `${baseClasses} bg-gray-100 text-gray-800`;
    }
  };

  const filteredNotifications = notifications?.filter(notification => {
    const matchesStatus = filterStatus === 'all' || notification?.status === filterStatus;
    const matchesSearch = notification?.studentName?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                         notification?.parentName?.toLowerCase()?.includes(searchTerm?.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const formatTime = (timestamp) => {
    return new Date(timestamp)?.toLocaleString('en-IN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="bg-card rounded-lg border border-border">
      <div className="p-6 border-b border-border">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h2 className="text-lg font-heading font-semibold text-foreground">
            Notification History
          </h2>
          
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search */}
            <div className="relative">
              <Icon 
                name="Search" 
                size={16} 
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
              />
              <input
                type="text"
                placeholder="Search by student or parent name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e?.target?.value)}
                className="pl-10 pr-4 py-2 border border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring w-full sm:w-64"
              />
            </div>

            {/* Status Filter */}
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e?.target?.value)}
              className="px-3 py-2 border border-border rounded-lg bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="all">All Status</option>
              <option value="delivered">Delivered</option>
              <option value="failed">Failed</option>
              <option value="pending">Pending</option>
            </select>
          </div>
        </div>
      </div>
      <div className="max-h-96 overflow-y-auto">
        {filteredNotifications?.length === 0 ? (
          <div className="p-8 text-center">
            <Icon name="MessageSquare" size={48} className="mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground font-body">
              {searchTerm || filterStatus !== 'all' ? 'No notifications match your filters' : 'No notifications sent yet'}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {filteredNotifications?.map((notification) => {
              const statusConfig = getStatusIcon(notification?.status);
              
              return (
                <div key={notification?.id} className="p-4 hover:bg-muted/50 transition-colors duration-150">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="flex items-center gap-2">
                          <Icon 
                            name={statusConfig?.icon} 
                            size={16} 
                            className={statusConfig?.color} 
                          />
                          <span className={getStatusBadge(notification?.status)}>
                            {notification?.status?.charAt(0)?.toUpperCase() + notification?.status?.slice(1)}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Icon name="User" size={14} />
                          <span className="font-medium text-foreground">{notification?.studentName}</span>
                          <span>•</span>
                          <span>{notification?.parentName}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 mb-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Icon name={notification?.type === 'sms' ? 'MessageSquare' : 'Mail'} size={14} />
                          <span>{notification?.type?.toUpperCase()}</span>
                        </div>
                        
                        <div className="flex items-center gap-1">
                          <Icon name="Clock" size={14} />
                          <span>{formatTime(notification?.timestamp)}</span>
                        </div>
                      </div>

                      <p className="text-sm text-foreground bg-muted/30 p-3 rounded-md line-clamp-2">
                        {notification?.message}
                      </p>

                      {notification?.contact && (
                        <div className="mt-2 text-xs text-muted-foreground">
                          <span className="font-medium">Sent to:</span> {notification?.contact}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col gap-2">
                      <button
                        onClick={() => onViewDetails(notification)}
                        className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors duration-150"
                        title="View Details"
                      >
                        <Icon name="Eye" size={16} />
                      </button>
                      
                      {notification?.status === 'failed' && (
                        <button
                          onClick={() => onRetryNotification(notification)}
                          className="p-2 text-warning hover:text-warning/80 hover:bg-warning/10 rounded-lg transition-colors duration-150"
                          title="Retry Notification"
                        >
                          <Icon name="RotateCcw" size={16} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationHistory;