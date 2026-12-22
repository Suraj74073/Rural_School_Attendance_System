import React, { useState, useMemo } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AttendanceTable = ({ data, onStudentClick }) => {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig?.key === key && sortConfig?.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedData = React.useMemo(() => {
    if (!sortConfig?.key) return data;

    return [...data]?.sort((a, b) => {
      if (a?.[sortConfig?.key] < b?.[sortConfig?.key]) {
        return sortConfig?.direction === 'asc' ? -1 : 1;
      }
      if (a?.[sortConfig?.key] > b?.[sortConfig?.key]) {
        return sortConfig?.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [data, sortConfig]);

  const paginatedData = sortedData?.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalPages = Math.ceil(sortedData?.length / itemsPerPage);

  const getStatusBadge = (status) => {
    const statusConfig = {
      present: { color: 'bg-success text-success-foreground', icon: 'Check' },
      absent: { color: 'bg-error text-error-foreground', icon: 'X' },
      late: { color: 'bg-warning text-warning-foreground', icon: 'Clock' }
    };

    const config = statusConfig?.[status] || statusConfig?.absent;

    return (
      <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-caption ${config?.color}`}>
        <Icon name={config?.icon} size={12} />
        <span className="capitalize">{status}</span>
      </span>
    );
  };

  const getAttendancePercentageColor = (percentage) => {
    if (percentage >= 90) return 'text-success';
    if (percentage >= 75) return 'text-warning';
    return 'text-error';
  };

  const SortIcon = ({ column }) => {
    if (sortConfig?.key !== column) {
      return <Icon name="ArrowUpDown" size={16} className="text-muted-foreground" />;
    }
    return (
      <Icon 
        name={sortConfig?.direction === 'asc' ? 'ArrowUp' : 'ArrowDown'} 
        size={16} 
        className="text-primary" 
      />
    );
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="p-6 border-b border-border">
        <h3 className="text-lg font-heading font-semibold text-foreground">
          Detailed Attendance Records
        </h3>
        <p className="text-sm text-muted-foreground font-caption mt-1">
          {sortedData?.length} records found
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('rollNumber')}
                  className="flex items-center space-x-2 font-heading font-medium text-sm text-foreground hover:text-primary transition-colors"
                >
                  <span>Roll No.</span>
                  <SortIcon column="rollNumber" />
                </button>
              </th>
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('studentName')}
                  className="flex items-center space-x-2 font-heading font-medium text-sm text-foreground hover:text-primary transition-colors"
                >
                  <span>Student Name</span>
                  <SortIcon column="studentName" />
                </button>
              </th>
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('class')}
                  className="flex items-center space-x-2 font-heading font-medium text-sm text-foreground hover:text-primary transition-colors"
                >
                  <span>Class</span>
                  <SortIcon column="class" />
                </button>
              </th>
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('date')}
                  className="flex items-center space-x-2 font-heading font-medium text-sm text-foreground hover:text-primary transition-colors"
                >
                  <span>Date</span>
                  <SortIcon column="date" />
                </button>
              </th>
              <th className="text-left p-4">
                <span className="font-heading font-medium text-sm text-foreground">Status</span>
              </th>
              <th className="text-left p-4">
                <button
                  onClick={() => handleSort('attendancePercentage')}
                  className="flex items-center space-x-2 font-heading font-medium text-sm text-foreground hover:text-primary transition-colors"
                >
                  <span>Attendance %</span>
                  <SortIcon column="attendancePercentage" />
                </button>
              </th>
              <th className="text-left p-4">
                <span className="font-heading font-medium text-sm text-foreground">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedData?.map((record, index) => (
              <tr key={index} className="border-b border-border hover:bg-muted/50 transition-colors">
                <td className="p-4">
                  <span className="font-body font-medium text-sm text-foreground">
                    {record?.rollNumber}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-xs font-heading font-semibold text-primary-foreground">
                        {record?.studentName?.charAt(0)}
                      </span>
                    </div>
                    <span className="font-body font-medium text-sm text-foreground">
                      {record?.studentName}
                    </span>
                  </div>
                </td>
                <td className="p-4">
                  <span className="font-body text-sm text-foreground">
                    {record?.class}
                  </span>
                </td>
                <td className="p-4">
                  <span className="font-body text-sm text-muted-foreground">
                    {record?.date}
                  </span>
                </td>
                <td className="p-4">
                  {getStatusBadge(record?.status)}
                </td>
                <td className="p-4">
                  <span className={`font-body font-semibold text-sm ${getAttendancePercentageColor(record?.attendancePercentage)}`}>
                    {record?.attendancePercentage}%
                  </span>
                </td>
                <td className="p-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="Eye"
                    onClick={() => onStudentClick(record)}
                  >
                    View
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {totalPages > 1 && (
        <div className="flex items-center justify-between p-4 border-t border-border">
          <p className="text-sm text-muted-foreground font-caption">
            Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, sortedData?.length)} of {sortedData?.length} records
          </p>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              iconName="ChevronLeft"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(prev => prev - 1)}
            >
              Previous
            </Button>
            <span className="text-sm font-body text-foreground px-3">
              Page {currentPage} of {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              iconName="ChevronRight"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(prev => prev + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AttendanceTable;