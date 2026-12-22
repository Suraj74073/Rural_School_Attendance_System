import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const StudentCard = ({ 
  student, 
  attendance, 
  onAttendanceChange, 
  onPhotoVerify,
  isSubmitted = false 
}) => {
  const [showPhotoModal, setShowPhotoModal] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'present':
        return 'bg-success text-success-foreground';
      case 'absent':
        return 'bg-error text-error-foreground';
      case 'late':
        return 'bg-warning text-warning-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'present':
        return 'Check';
      case 'absent':
        return 'X';
      case 'late':
        return 'Clock';
      default:
        return 'Minus';
    }
  };

  const handleStatusChange = (status) => {
    if (!isSubmitted) {
      onAttendanceChange(student?.id, status);
    }
  };

  const handlePhotoVerify = () => {
    setShowPhotoModal(true);
    onPhotoVerify(student?.id);
  };

  return (
    <>
      <div className="bg-card border border-border rounded-lg p-4 hover:shadow-elevation-2 transition-all duration-200">
        <div className="flex items-center justify-between">
          {/* Student Info */}
          <div className="flex items-center space-x-4 flex-1">
            <div className="relative">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-muted">
                <Image
                  src={student?.photo}
                  alt={`${student?.name} photo`}
                  className="w-full h-full object-cover"
                />
              </div>
              {attendance?.photoVerified && (
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-success rounded-full flex items-center justify-center">
                  <Icon name="Camera" size={12} color="white" />
                </div>
              )}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-mono bg-muted px-2 py-1 rounded">
                  {student?.rollNumber}
                </span>
                <h3 className="font-body font-medium text-foreground truncate">
                  {student?.name}
                </h3>
              </div>
              <p className="text-sm text-muted-foreground font-caption">
                Class {student?.class} • {student?.section}
              </p>
            </div>
          </div>

          {/* Attendance Controls */}
          <div className="flex items-center space-x-2">
            {/* Photo Verify Button */}
            <Button
              variant="outline"
              size="sm"
              iconName="Camera"
              onClick={handlePhotoVerify}
              disabled={isSubmitted}
              className="hidden sm:flex"
            >
              Verify
            </Button>

            {/* Status Buttons */}
            <div className="flex space-x-1">
              {['present', 'absent', 'late']?.map((status) => (
                <button
                  key={status}
                  onClick={() => handleStatusChange(status)}
                  disabled={isSubmitted}
                  className={`
                    px-3 py-2 rounded-md text-xs font-caption font-medium
                    transition-all duration-150 min-h-touch
                    ${attendance?.status === status
                      ? getStatusColor(status)
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                    }
                    ${isSubmitted ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'}
                  `}
                >
                  <Icon 
                    name={getStatusIcon(status)} 
                    size={14} 
                    className="sm:hidden"
                  />
                  <span className="hidden sm:inline capitalize">
                    {status}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Photo Verify */}
        <div className="mt-3 sm:hidden">
          <Button
            variant="outline"
            size="sm"
            iconName="Camera"
            onClick={handlePhotoVerify}
            disabled={isSubmitted}
            fullWidth
          >
            Photo Verify
          </Button>
        </div>

        {/* Attendance Notes */}
        {attendance?.notes && (
          <div className="mt-3 p-2 bg-muted rounded text-xs text-muted-foreground">
            <Icon name="MessageSquare" size={12} className="inline mr-1" />
            {attendance?.notes}
          </div>
        )}
      </div>
      {/* Photo Verification Modal */}
      {showPhotoModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-[1300] flex items-center justify-center p-4">
          <div className="bg-card rounded-lg p-6 max-w-md w-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading font-semibold text-foreground">
                Photo Verification
              </h3>
              <Button
                variant="ghost"
                size="sm"
                iconName="X"
                onClick={() => setShowPhotoModal(false)}
              />
            </div>
            
            <div className="text-center">
              <div className="w-24 h-24 rounded-full overflow-hidden bg-muted mx-auto mb-4">
                <Image
                  src={student?.photo}
                  alt={`${student?.name} photo`}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Verify attendance for {student?.name}
              </p>
              
              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  onClick={() => setShowPhotoModal(false)}
                  fullWidth
                >
                  Cancel
                </Button>
                <Button
                  variant="default"
                  onClick={() => {
                    // Mock photo verification
                    onAttendanceChange(student?.id, 'present', true);
                    setShowPhotoModal(false);
                  }}
                  fullWidth
                >
                  Confirm Present
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default StudentCard;