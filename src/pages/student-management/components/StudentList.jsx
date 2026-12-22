import React, { useState, useMemo } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import StudentCard from './StudentCard';

const StudentList = ({ 
  students, 
  selectedStudents, 
  onStudentSelect, 
  onStudentView, 
  onStudentEdit,
  onBulkAction,
  isCompactView,
  onViewToggle 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [classFilter, setClassFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortBy, setSortBy] = useState('name');

  // Filter and sort options
  const classOptions = [
    { value: '', label: 'All Classes' },
    { value: '1', label: 'Class 1' },
    { value: '2', label: 'Class 2' },
    { value: '3', label: 'Class 3' },
    { value: '4', label: 'Class 4' },
    { value: '5', label: 'Class 5' }
  ];

  const statusOptions = [
    { value: '', label: 'All Status' },
    { value: 'Active', label: 'Active' },
    { value: 'Inactive', label: 'Inactive' }
  ];

  const sortOptions = [
    { value: 'name', label: 'Name (A-Z)' },
    { value: 'rollNumber', label: 'Roll Number' },
    { value: 'class', label: 'Class' },
    { value: 'attendance', label: 'Attendance %' }
  ];

  // Filtered and sorted students
  const filteredStudents = useMemo(() => {
    let filtered = students?.filter(student => {
      const matchesSearch = student?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                           student?.rollNumber?.includes(searchTerm) ||
                           (student?.hindiName && student?.hindiName?.includes(searchTerm));
      const matchesClass = !classFilter || student?.class === classFilter;
      const matchesStatus = !statusFilter || student?.status === statusFilter;
      
      return matchesSearch && matchesClass && matchesStatus;
    });

    // Sort students
    filtered?.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a?.name?.localeCompare(b?.name);
        case 'rollNumber':
          return a?.rollNumber?.localeCompare(b?.rollNumber);
        case 'class':
          return a?.class?.localeCompare(b?.class) || a?.section?.localeCompare(b?.section);
        case 'attendance':
          return b?.attendancePercentage - a?.attendancePercentage;
        default:
          return 0;
      }
    });

    return filtered;
  }, [students, searchTerm, classFilter, statusFilter, sortBy]);

  const handleSelectAll = () => {
    if (selectedStudents?.length === filteredStudents?.length) {
      onStudentSelect([]);
    } else {
      onStudentSelect(filteredStudents?.map(s => s?.id));
    }
  };

  const isAllSelected = selectedStudents?.length === filteredStudents?.length && filteredStudents?.length > 0;
  const isPartiallySelected = selectedStudents?.length > 0 && selectedStudents?.length < filteredStudents?.length;

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-border bg-card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-heading font-semibold text-foreground">
            Student List
          </h2>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              iconName={isCompactView ? 'Grid' : 'List'}
              onClick={onViewToggle}
            >
              {isCompactView ? 'Grid' : 'List'}
            </Button>
            <span className="text-sm text-muted-foreground font-caption">
              {filteredStudents?.length} students
            </span>
          </div>
        </div>

        {/* Search */}
        <div className="mb-4">
          <Input
            type="search"
            placeholder="Search by name, roll number, or Hindi name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e?.target?.value)}
            className="w-full"
          />
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
          <Select
            placeholder="Filter by class"
            options={classOptions}
            value={classFilter}
            onChange={setClassFilter}
          />
          <Select
            placeholder="Filter by status"
            options={statusOptions}
            value={statusFilter}
            onChange={setStatusFilter}
          />
          <Select
            placeholder="Sort by"
            options={sortOptions}
            value={sortBy}
            onChange={setSortBy}
          />
        </div>

        {/* Bulk Actions */}
        {selectedStudents?.length > 0 && (
          <div className="flex items-center justify-between p-3 bg-primary/5 border border-primary/20 rounded-lg">
            <span className="text-sm font-body text-foreground">
              {selectedStudents?.length} student{selectedStudents?.length > 1 ? 's' : ''} selected
            </span>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                iconName="UserX"
                onClick={() => onBulkAction('deactivate')}
              >
                Deactivate
              </Button>
              <Button
                variant="outline"
                size="sm"
                iconName="Users"
                onClick={() => onBulkAction('transfer')}
              >
                Transfer Class
              </Button>
              <Button
                variant="destructive"
                size="sm"
                iconName="Trash2"
                onClick={() => onBulkAction('delete')}
              >
                Delete
              </Button>
            </div>
          </div>
        )}
      </div>
      {/* Student List */}
      <div className="flex-1 overflow-auto p-4">
        {filteredStudents?.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-center">
            <Icon name="Users" size={48} className="text-muted-foreground mb-4" />
            <h3 className="text-lg font-heading font-medium text-foreground mb-2">
              No students found
            </h3>
            <p className="text-muted-foreground font-caption">
              {searchTerm || classFilter || statusFilter 
                ? 'Try adjusting your search or filters' :'Start by adding your first student'
              }
            </p>
          </div>
        ) : (
          <>
            {/* Select All */}
            <div className="flex items-center space-x-3 mb-4 p-2 rounded-lg hover:bg-muted transition-colors duration-150">
              <button
                onClick={handleSelectAll}
                className="flex items-center space-x-2"
              >
                <div className={`
                  w-5 h-5 border-2 rounded flex items-center justify-center
                  ${isAllSelected 
                    ? 'bg-primary border-primary' 
                    : isPartiallySelected 
                      ? 'bg-primary/20 border-primary' :'border-border'
                  }
                `}>
                  {isAllSelected && <Icon name="Check" size={12} color="white" />}
                  {isPartiallySelected && <Icon name="Minus" size={12} className="text-primary" />}
                </div>
                <span className="text-sm font-body text-foreground">
                  Select All ({filteredStudents?.length})
                </span>
              </button>
            </div>

            {/* Student Cards */}
            <div className={`
              ${isCompactView 
                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3' :'space-y-3'
              }
            `}>
              {filteredStudents?.map(student => (
                <StudentCard
                  key={student?.id}
                  student={student}
                  isSelected={selectedStudents?.includes(student?.id)}
                  onSelect={(student) => {
                    const newSelection = selectedStudents?.includes(student?.id)
                      ? selectedStudents?.filter(id => id !== student?.id)
                      : [...selectedStudents, student?.id];
                    onStudentSelect(newSelection);
                  }}
                  onEdit={onStudentEdit}
                  onView={onStudentView}
                  isCompact={isCompactView}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default StudentList;