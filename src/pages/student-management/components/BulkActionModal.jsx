import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const BulkActionModal = ({ isOpen, onClose, action, selectedStudents, students, onConfirm }) => {
  const [transferClass, setTransferClass] = useState('');
  const [transferSection, setTransferSection] = useState('');

  if (!isOpen) return null;

  const selectedStudentData = students?.filter(s => selectedStudents?.includes(s?.id));

  const classOptions = [
    { value: '1', label: 'Class 1' },
    { value: '2', label: 'Class 2' },
    { value: '3', label: 'Class 3' },
    { value: '4', label: 'Class 4' },
    { value: '5', label: 'Class 5' }
  ];

  const sectionOptions = [
    { value: 'A', label: 'Section A' },
    { value: 'B', label: 'Section B' },
    { value: 'C', label: 'Section C' }
  ];

  const getActionDetails = () => {
    switch (action) {
      case 'delete':
        return {
          title: 'Delete Students',
          icon: 'Trash2',
          iconColor: 'text-error',
          description: `Are you sure you want to delete ${selectedStudents?.length} student${selectedStudents?.length > 1 ? 's' : ''}? This action cannot be undone.`,
          confirmText: 'Delete Students',
          confirmVariant: 'destructive'
        };
      case 'deactivate':
        return {
          title: 'Deactivate Students',
          icon: 'UserX',
          iconColor: 'text-warning',
          description: `This will deactivate ${selectedStudents?.length} student${selectedStudents?.length > 1 ? 's' : ''}. They will no longer appear in active student lists but their records will be preserved.`,
          confirmText: 'Deactivate Students',
          confirmVariant: 'warning'
        };
      case 'transfer':
        return {
          title: 'Transfer Students',
          icon: 'Users',
          iconColor: 'text-primary',
          description: `Transfer ${selectedStudents?.length} student${selectedStudents?.length > 1 ? 's' : ''} to a different class and section.`,
          confirmText: 'Transfer Students',
          confirmVariant: 'default'
        };
      default:
        return {
          title: 'Bulk Action',
          icon: 'Users',
          iconColor: 'text-foreground',
          description: 'Perform bulk action on selected students.',
          confirmText: 'Confirm',
          confirmVariant: 'default'
        };
    }
  };

  const actionDetails = getActionDetails();

  const handleConfirm = () => {
    if (action === 'transfer') {
      if (!transferClass || !transferSection) {
        alert('Please select both class and section for transfer');
        return;
      }
      onConfirm(action, { class: transferClass, section: transferSection });
    } else {
      onConfirm(action);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-[1200] flex items-center justify-center p-4">
      <div className="bg-card rounded-lg shadow-elevation-4 w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <Icon name={actionDetails?.icon} size={24} className={actionDetails?.iconColor} />
            <h2 className="text-lg font-heading font-semibold text-foreground">
              {actionDetails?.title}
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
          <p className="text-muted-foreground font-caption mb-4">
            {actionDetails?.description}
          </p>

          {/* Selected Students List */}
          <div className="mb-4">
            <h4 className="font-body font-medium text-foreground mb-2">
              Selected Students ({selectedStudents?.length}):
            </h4>
            <div className="max-h-32 overflow-auto bg-muted/30 rounded-lg p-3">
              <div className="space-y-1">
                {selectedStudentData?.map(student => (
                  <div key={student?.id} className="flex items-center justify-between text-sm">
                    <span className="font-body text-foreground">
                      {student?.name}
                    </span>
                    <span className="text-muted-foreground font-caption">
                      Class {student?.class}-{student?.section}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Transfer Options */}
          {action === 'transfer' && (
            <div className="space-y-4 mb-4">
              <h4 className="font-body font-medium text-foreground">
                Transfer to:
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <Select
                  label="New Class"
                  options={classOptions}
                  value={transferClass}
                  onChange={setTransferClass}
                  placeholder="Select class"
                />
                <Select
                  label="New Section"
                  options={sectionOptions}
                  value={transferSection}
                  onChange={setTransferSection}
                  placeholder="Select section"
                />
              </div>
            </div>
          )}

          {/* Warning for destructive actions */}
          {(action === 'delete' || action === 'deactivate') && (
            <div className="p-3 bg-warning/10 border border-warning/20 rounded-lg mb-4">
              <div className="flex items-start space-x-2">
                <Icon name="AlertTriangle" size={16} className="text-warning mt-0.5" />
                <div>
                  <p className="text-sm font-body text-warning mb-1">
                    {action === 'delete' ? 'Permanent Action' : 'Status Change'}
                  </p>
                  <p className="text-xs text-warning/80 font-caption">
                    {action === 'delete' 
                      ? 'This will permanently remove all student data including attendance records.' :'Students can be reactivated later from the inactive students list.'
                    }
                  </p>
                </div>
              </div>
            </div>
          )}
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
            variant={actionDetails?.confirmVariant}
            onClick={handleConfirm}
            iconName={actionDetails?.icon}
          >
            {actionDetails?.confirmText}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BulkActionModal;