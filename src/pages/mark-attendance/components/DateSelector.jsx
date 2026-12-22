import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DateSelector = ({ selectedDate, onDateChange, submittedDates = [] }) => {
  const formatDate = (date) => {
    return new Intl.DateTimeFormat('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })?.format(date);
  };

  const formatDateInput = (date) => {
    return date?.toISOString()?.split('T')?.[0];
  };

  const isDateSubmitted = (date) => {
    const dateStr = formatDateInput(date);
    return submittedDates?.includes(dateStr);
  };

  const isToday = (date) => {
    const today = new Date();
    return formatDateInput(date) === formatDateInput(today);
  };

  const isPastDate = (date) => {
    const today = new Date();
    today?.setHours(0, 0, 0, 0);
    return date < today;
  };

  const goToPreviousDay = () => {
    const previousDay = new Date(selectedDate);
    previousDay?.setDate(previousDay?.getDate() - 1);
    onDateChange(previousDay);
  };

  const goToNextDay = () => {
    const nextDay = new Date(selectedDate);
    nextDay?.setDate(nextDay?.getDate() + 1);
    onDateChange(nextDay);
  };

  const goToToday = () => {
    onDateChange(new Date());
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-heading font-semibold text-foreground">
          Select Date
        </h3>
        
        {/* Status Indicators */}
        <div className="flex items-center space-x-2">
          {isDateSubmitted(selectedDate) && (
            <div className="flex items-center space-x-1 text-success text-xs font-caption">
              <Icon name="CheckCircle" size={14} />
              <span>Submitted</span>
            </div>
          )}
          {isToday(selectedDate) && (
            <div className="flex items-center space-x-1 text-primary text-xs font-caption">
              <Icon name="Calendar" size={14} />
              <span>Today</span>
            </div>
          )}
          {isPastDate(selectedDate) && !isToday(selectedDate) && (
            <div className="flex items-center space-x-1 text-warning text-xs font-caption">
              <Icon name="Clock" size={14} />
              <span>Past Date</span>
            </div>
          )}
        </div>
      </div>

      {/* Date Navigation */}
      <div className="flex items-center space-x-4 mb-4">
        <Button
          variant="outline"
          size="sm"
          iconName="ChevronLeft"
          onClick={goToPreviousDay}
        />
        
        <div className="flex-1 text-center">
          <div className="font-body font-medium text-foreground">
            {formatDate(selectedDate)}
          </div>
          <div className="text-xs text-muted-foreground font-caption mt-1">
            {formatDateInput(selectedDate)}
          </div>
        </div>
        
        <Button
          variant="outline"
          size="sm"
          iconName="ChevronRight"
          onClick={goToNextDay}
        />
      </div>

      {/* Date Input and Quick Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <input
            type="date"
            value={formatDateInput(selectedDate)}
            onChange={(e) => onDateChange(new Date(e.target.value))}
            className="w-full px-3 py-2 border border-border rounded-md bg-input text-foreground text-sm font-body focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        
        <Button
          variant="outline"
          size="sm"
          iconName="Calendar"
          onClick={goToToday}
          disabled={isToday(selectedDate)}
        >
          Today
        </Button>
      </div>

      {/* Date Information */}
      <div className="mt-4 space-y-2">
        {isDateSubmitted(selectedDate) && (
          <div className="p-2 bg-success/10 border border-success/20 rounded text-xs text-success font-caption">
            <Icon name="Info" size={12} className="inline mr-1" />
            Attendance for this date has been submitted and cannot be modified.
          </div>
        )}
        
        {isPastDate(selectedDate) && !isDateSubmitted(selectedDate) && (
          <div className="p-2 bg-warning/10 border border-warning/20 rounded text-xs text-warning font-caption">
            <Icon name="AlertTriangle" size={12} className="inline mr-1" />
            You are marking attendance for a past date. Please ensure accuracy.
          </div>
        )}
      </div>
    </div>
  );
};

export default DateSelector;