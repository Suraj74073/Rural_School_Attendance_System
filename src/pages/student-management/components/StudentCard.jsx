import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const StudentCard = ({ student, isSelected, onSelect, onEdit, onView, isCompact = false }) => {
  const getAttendanceColor = (percentage) => {
    if (percentage >= 85) return 'text-success bg-success/10';
    if (percentage >= 75) return 'text-warning bg-warning/10';
    return 'text-error bg-error/10';
  };

  const getAttendanceIcon = (percentage) => {
    if (percentage >= 85) return 'CheckCircle';
    if (percentage >= 75) return 'AlertCircle';
    return 'XCircle';
  };

  if (isCompact) {
    return (
      <div 
        className={`
          p-3 border border-border rounded-lg cursor-pointer transition-all duration-150
          hover:shadow-elevation-1 hover:border-primary/30
          ${isSelected ? 'bg-primary/5 border-primary' : 'bg-card'}
        `}
        onClick={() => onView(student)}
      >
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Image
              src={student?.photo}
              alt={`${student?.name} photo`}
              className="w-12 h-12 rounded-full object-cover border-2 border-border"
            />
            {isSelected && (
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                <Icon name="Check" size={12} color="white" />
              </div>
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-mono text-muted-foreground bg-muted px-2 py-1 rounded">
                {student?.rollNumber}
              </span>
              <span className={`text-xs px-2 py-1 rounded-full ${getAttendanceColor(student?.attendancePercentage)}`}>
                {student?.attendancePercentage}%
              </span>
            </div>
            <h3 className="font-body font-medium text-sm text-foreground truncate mt-1">
              {student?.name}
            </h3>
            <p className="text-xs text-muted-foreground font-caption">
              Class {student?.class} • {student?.section}
            </p>
          </div>

          <button
            onClick={(e) => {
              e?.stopPropagation();
              onSelect(student);
            }}
            className="p-1 rounded-md hover:bg-muted transition-colors duration-150"
          >
            <Icon name="MoreVertical" size={16} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`
        p-4 border border-border rounded-lg cursor-pointer transition-all duration-150
        hover:shadow-elevation-2 hover:border-primary/30
        ${isSelected ? 'bg-primary/5 border-primary' : 'bg-card'}
      `}
      onClick={() => onView(student)}
    >
      <div className="flex items-start space-x-4">
        <div className="relative">
          <Image
            src={student?.photo}
            alt={`${student?.name} photo`}
            className="w-16 h-16 rounded-lg object-cover border-2 border-border"
          />
          {isSelected && (
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-primary rounded-full flex items-center justify-center">
              <Icon name="Check" size={14} color="white" />
            </div>
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-mono text-muted-foreground bg-muted px-2 py-1 rounded">
              Roll #{student?.rollNumber}
            </span>
            <div className={`flex items-center space-x-1 px-2 py-1 rounded-full ${getAttendanceColor(student?.attendancePercentage)}`}>
              <Icon name={getAttendanceIcon(student?.attendancePercentage)} size={12} />
              <span className="text-xs font-caption">{student?.attendancePercentage}%</span>
            </div>
          </div>
          
          <h3 className="font-body font-semibold text-foreground mb-1">
            {student?.name}
          </h3>
          {student?.hindiName && (
            <p className="text-sm text-muted-foreground font-caption mb-2">
              {student?.hindiName}
            </p>
          )}
          
          <div className="flex items-center space-x-4 text-xs text-muted-foreground font-caption">
            <span>Class {student?.class}-{student?.section}</span>
            <span>•</span>
            <span>Age {student?.age}</span>
            <span>•</span>
            <span className={student?.status === 'Active' ? 'text-success' : 'text-warning'}>
              {student?.status}
            </span>
          </div>
          
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center space-x-1 text-xs text-muted-foreground">
              <Icon name="Phone" size={12} />
              <span>{student?.parentContact}</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={(e) => {
                  e?.stopPropagation();
                  onEdit(student);
                }}
                className="p-1 rounded-md hover:bg-muted transition-colors duration-150"
                title="Edit Student"
              >
                <Icon name="Edit" size={14} />
              </button>
              <button
                onClick={(e) => {
                  e?.stopPropagation();
                  onSelect(student);
                }}
                className="p-1 rounded-md hover:bg-muted transition-colors duration-150"
                title="More Options"
              >
                <Icon name="MoreVertical" size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentCard;