import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const QuickActions = ({ 
  onMarkAllPresent, 
  onMarkSelectedAbsent, 
  selectedStudents,
  isSubmitted = false,
  onBulkPhotoVerify
}) => {
  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <h3 className="font-heading font-semibold text-foreground mb-4">
        Quick Actions
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* Mark All Present */}
        <Button
          variant="success"
          iconName="UserCheck"
          iconPosition="left"
          onClick={onMarkAllPresent}
          disabled={isSubmitted}
          fullWidth
        >
          Mark All Present
        </Button>

        {/* Mark Selected Absent */}
        <Button
          variant="destructive"
          iconName="UserX"
          iconPosition="left"
          onClick={onMarkSelectedAbsent}
          disabled={isSubmitted || selectedStudents?.length === 0}
          fullWidth
        >
          Mark Selected Absent
          {selectedStudents?.length > 0 && (
            <span className="ml-1 bg-destructive-foreground text-destructive rounded-full px-2 py-0.5 text-xs">
              {selectedStudents?.length}
            </span>
          )}
        </Button>

        {/* Bulk Photo Verify */}
        <Button
          variant="outline"
          iconName="Camera"
          iconPosition="left"
          onClick={onBulkPhotoVerify}
          disabled={isSubmitted}
          fullWidth
        >
          Bulk Photo Verify
        </Button>

        {/* Reset All */}
        <Button
          variant="ghost"
          iconName="RotateCcw"
          iconPosition="left"
          onClick={() => {
            if (window.confirm('Are you sure you want to reset all attendance marks?')) {
              // Reset logic would be handled by parent
            }
          }}
          disabled={isSubmitted}
          fullWidth
        >
          Reset All
        </Button>
      </div>
      {/* Selection Info */}
      {selectedStudents?.length > 0 && (
        <div className="mt-4 p-3 bg-muted rounded-lg">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="Info" size={16} />
            <span className="font-caption">
              {selectedStudents?.length} student{selectedStudents?.length !== 1 ? 's' : ''} selected for bulk operations
            </span>
          </div>
        </div>
      )}
      {/* Submission Warning */}
      {isSubmitted && (
        <div className="mt-4 p-3 bg-warning/10 border border-warning/20 rounded-lg">
          <div className="flex items-center space-x-2 text-sm text-warning">
            <Icon name="AlertTriangle" size={16} />
            <span className="font-caption">
              Attendance has been submitted. Changes are not allowed.
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuickActions;