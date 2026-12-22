import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MockCredentials = () => {
  const [isVisible, setIsVisible] = useState(false);

  const credentials = [
    {
      role: 'Primary Teacher',
      name: 'Priya Sharma',
      email: 'priya.sharma@school.gov.in',
      password: 'teacher123'
    },
    {
      role: 'Head Teacher',
      name: 'Rajesh Kumar',
      email: 'rajesh.kumar@school.gov.in',
      password: 'admin123'
    },
    {
      role: 'Assistant Teacher',
      name: 'Sunita Devi',
      email: 'sunita.devi@school.gov.in',
      password: 'teacher456'
    }
  ];

  const copyToClipboard = (text) => {
    navigator.clipboard?.writeText(text)?.then(() => {
      // In a real app, you'd show a toast notification
      console.log('Copied to clipboard:', text);
    });
  };

  return (
    <div className="mt-6 p-4 bg-muted/50 border border-border rounded-lg">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Icon name="Info" size={16} className="text-primary" />
          <span className="text-sm font-body font-medium text-foreground">
            Demo Credentials
          </span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsVisible(!isVisible)}
          iconName={isVisible ? 'ChevronUp' : 'ChevronDown'}
          iconPosition="right"
        >
          {isVisible ? 'Hide' : 'Show'}
        </Button>
      </div>
      {isVisible && (
        <div className="space-y-3">
          <p className="text-xs text-muted-foreground font-caption">
            Use these credentials to test the login functionality:
          </p>
          
          {credentials?.map((cred, index) => (
            <div key={index} className="p-3 bg-card border border-border rounded-md">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-body font-medium text-foreground">
                  {cred?.role}
                </span>
                <span className="text-xs text-muted-foreground font-caption">
                  {cred?.name}
                </span>
              </div>
              
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground font-caption">Email:</span>
                  <div className="flex items-center space-x-1">
                    <span className="text-xs font-mono text-foreground">{cred?.email}</span>
                    <button
                      onClick={() => copyToClipboard(cred?.email)}
                      className="p-1 hover:bg-muted rounded transition-colors duration-150"
                    >
                      <Icon name="Copy" size={12} className="text-muted-foreground" />
                    </button>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground font-caption">Password:</span>
                  <div className="flex items-center space-x-1">
                    <span className="text-xs font-mono text-foreground">{cred?.password}</span>
                    <button
                      onClick={() => copyToClipboard(cred?.password)}
                      className="p-1 hover:bg-muted rounded transition-colors duration-150"
                    >
                      <Icon name="Copy" size={12} className="text-muted-foreground" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          <div className="flex items-center space-x-2 p-2 bg-warning/10 border border-warning/20 rounded-md">
            <Icon name="AlertTriangle" size={14} className="text-warning flex-shrink-0" />
            <p className="text-xs text-warning font-caption">
              These are demo credentials for testing purposes only.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default MockCredentials;