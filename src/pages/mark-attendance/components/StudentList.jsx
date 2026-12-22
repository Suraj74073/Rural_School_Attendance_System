import React, { useState, useMemo } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import StudentCard from './StudentCard';

const StudentList = ({ 
  students, 
  attendance, 
  onAttendanceChange, 
  onPhotoVerify,
  onStudentSelect,
  selectedStudents = [],
  isSubmitted = false 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('rollNumber');

  const statusOptions = [
    { value: 'all', label: 'All Students' },
    { value: 'present', label: 'Present' },
    { value: 'absent', label: 'Absent' },
    { value: 'late', label: 'Late' },
    { value: 'not-marked', label: 'Not Marked' }
  ];

  const sortOptions = [
    { value: 'rollNumber', label: 'Roll Number' },
    { value: 'name', label: 'Name' },
    { value: 'class', label: 'Class' }
  ];

  const filteredAndSortedStudents = useMemo(() => {
    let filtered = students?.filter(student => {
      const matchesSearch = student?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                           student?.rollNumber?.toLowerCase()?.includes(searchTerm?.toLowerCase());
      
      if (!matchesSearch) return false;

      if (filterStatus === 'all') return true;
      
      const studentAttendance = attendance?.[student?.id];
      if (filterStatus === 'not-marked') {
        return !studentAttendance || !studentAttendance?.status;
      }
      
      return studentAttendance?.status === filterStatus;
    });

    // Sort students
    filtered?.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a?.name?.localeCompare(b?.name);
        case 'class':
          return a?.class?.localeCompare(b?.class) || a?.rollNumber?.localeCompare(b?.rollNumber);
        case 'rollNumber':
        default:
          return a?.rollNumber?.localeCompare(b?.rollNumber);
      }
    });

    return filtered;
  }, [students, searchTerm, filterStatus, sortBy, attendance]);

  const handleSelectAll = (checked) => {
    if (checked) {
      const allStudentIds = filteredAndSortedStudents?.map(s => s?.id);
      onStudentSelect(allStudentIds);
    } else {
      onStudentSelect([]);
    }
  };

  const handleStudentSelect = (studentId, checked) => {
    if (checked) {
      onStudentSelect([...selectedStudents, studentId]);
    } else {
      onStudentSelect(selectedStudents?.filter(id => id !== studentId));
    }
  };

  const isAllSelected = filteredAndSortedStudents?.length > 0 && 
    filteredAndSortedStudents?.every(student => selectedStudents?.includes(student?.id));

  const isSomeSelected = selectedStudents?.length > 0 && !isAllSelected;

  return (
    <div className="bg-card border border-border rounded-lg">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-heading font-semibold text-foreground">
            Student List
          </h3>
          <div className="text-sm text-muted-foreground font-caption">
            {filteredAndSortedStudents?.length} of {students?.length} students
          </div>
        </div>

        {/* Search and Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <Input
            type="search"
            placeholder="Search by name or roll number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e?.target?.value)}
          />
          
          <Select
            placeholder="Filter by status"
            options={statusOptions}
            value={filterStatus}
            onChange={setFilterStatus}
          />
          
          <Select
            placeholder="Sort by"
            options={sortOptions}
            value={sortBy}
            onChange={setSortBy}
          />
        </div>

        {/* Bulk Selection */}
        {!isSubmitted && (
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="select-all"
              checked={isAllSelected}
              ref={input => {
                if (input) input.indeterminate = isSomeSelected;
              }}
              onChange={(e) => handleSelectAll(e?.target?.checked)}
              className="w-4 h-4 text-primary bg-input border-border rounded focus:ring-ring"
            />
            <label htmlFor="select-all" className="text-sm font-body text-foreground">
              Select all visible students
              {selectedStudents?.length > 0 && (
                <span className="ml-2 text-xs text-muted-foreground">
                  ({selectedStudents?.length} selected)
                </span>
              )}
            </label>
          </div>
        )}
      </div>
      {/* Student List */}
      <div className="p-4">
        {filteredAndSortedStudents?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="Users" size={48} className="text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground font-body">
              {searchTerm || filterStatus !== 'all' ?'No students match your search criteria' :'No students found'
              }
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredAndSortedStudents?.map((student) => (
              <div key={student?.id} className="relative">
                {/* Selection Checkbox */}
                {!isSubmitted && (
                  <div className="absolute top-4 left-4 z-10">
                    <input
                      type="checkbox"
                      checked={selectedStudents?.includes(student?.id)}
                      onChange={(e) => handleStudentSelect(student?.id, e?.target?.checked)}
                      className="w-4 h-4 text-primary bg-input border-border rounded focus:ring-ring"
                    />
                  </div>
                )}
                
                <div className={!isSubmitted ? 'ml-8' : ''}>
                  <StudentCard
                    student={student}
                    attendance={attendance?.[student?.id]}
                    onAttendanceChange={onAttendanceChange}
                    onPhotoVerify={onPhotoVerify}
                    isSubmitted={isSubmitted}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentList;