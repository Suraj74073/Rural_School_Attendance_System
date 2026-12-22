import React from 'react';
import Icon from '../../../components/AppIcon';

const MetricsCard = ({ title, value, subtitle, iconName, iconColor, bgColor, trend }) => {
  return (
    <div className={`${bgColor} rounded-lg p-6 shadow-elevation-1 border border-border`}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-caption text-muted-foreground mb-1">{title}</p>
          <p className="text-2xl font-heading font-semibold text-foreground mb-1">{value}</p>
          {subtitle && (
            <p className="text-sm font-body text-muted-foreground">{subtitle}</p>
          )}
          {trend && (
            <div className="flex items-center mt-2 space-x-1">
              <Icon 
                name={trend?.isPositive ? "TrendingUp" : "TrendingDown"} 
                size={16} 
                className={trend?.isPositive ? "text-success" : "text-error"}
              />
              <span className={`text-xs font-caption ${trend?.isPositive ? "text-success" : "text-error"}`}>
                {trend?.value}
              </span>
            </div>
          )}
        </div>
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${iconColor}`}>
          <Icon name={iconName} size={24} color="white" />
        </div>
      </div>
    </div>
  );
};

export default MetricsCard;