import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const DeleteConfirmModal = ({ isOpen, onClose, student, onConfirm }) => {
  if (!isOpen || !student) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-[1200] flex items-center justify-center p-4">
      <div className="bg-card rounded-lg shadow-elevation-4 w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <Icon name="AlertTriangle" size={24} className="text-error" />
            <h2 className="text-lg font-heading font-semibold text-foreground">
              Delete Student
            </h2>
          </div>
          <Button
            variant="ghost"
            size="sm"
            iconName="X"
            onClick={onClose}
          />
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="flex items-start space-x-4 mb-4">
            <Image
              src={student?.photo}
              alt={`${student?.name} photo`}
              className="w-16 h-16 rounded-lg object-cover border-2 border-border"
            />
            <div>
              <h3 className="font-body font-semibold text-foreground">
                {student?.name}
              </h3>
              {student?.hindiName && (
                <p className="text-sm text-muted-foreground font-caption">
                  {student?.hindiName}
                </p>
              )}
              <div className="flex items-center space-x-2 mt-1">
                <span className="text-sm font-mono text-muted-foreground bg-muted px-2 py-1 rounded">
                  #{student?.rollNumber}
                </span>
                <span className="text-sm text-muted-foreground font-caption">
                  Class {student?.class}-{student?.section}
                </span>
              </div>
            </div>
          </div>

          <div className="p-4 bg-error/10 border border-error/20 rounded-lg mb-4">
            <div className="flex items-start space-x-2">
              <Icon name="AlertCircle" size={16} className="text-error mt-0.5" />
              <div>
                <p className="text-sm font-body text-error mb-1">
                  Permanent Deletion Warning
                </p>
                <p className="text-xs text-error/80 font-caption">
                  This action will permanently delete all student data including:
                </p>
                <ul className="text-xs text-error/80 font-caption mt-1 ml-4 list-disc">
                  <li>Personal and contact information</li>
                  <li>Attendance records and history</li>
                  <li>Academic records and reports</li>
                  <li>Photo and documents</li>
                </ul>
              </div>
            </div>
          </div>

          <p className="text-muted-foreground font-caption text-center">
            Are you absolutely sure you want to delete this student? This action cannot be undone.
          </p>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end space-x-3 p-6 border-t border-border">
          <Button
            variant="outline"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={() => {
              onConfirm(student?.id);
              onClose();
            }}
            iconName="Trash2"
          >
            Delete Student
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmModal;