import React, { useState } from 'react';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';


const ReportFilters = ({ onFiltersChange, onExport, onPrint }) => {
  const [filters, setFilters] = useState({
    dateRange: 'thisMonth',
    startDate: '',
    endDate: '',
    class: 'all',
    reportType: 'daily',
    student: 'all'
  });

  const dateRangeOptions = [
    { value: 'today', label: 'Today' },
    { value: 'thisWeek', label: 'This Week' },
    { value: 'thisMonth', label: 'This Month' },
    { value: 'lastMonth', label: 'Last Month' },
    { value: 'custom', label: 'Custom Range' }
  ];

  const classOptions = [
    { value: 'all', label: 'All Classes' },
    { value: 'class1', label: 'Class 1' },
    { value: 'class2', label: 'Class 2' },
    { value: 'class3', label: 'Class 3' },
    { value: 'class4', label: 'Class 4' },
    { value: 'class5', label: 'Class 5' }
  ];

  const reportTypeOptions = [
    { value: 'daily', label: 'Daily Report' },
    { value: 'weekly', label: 'Weekly Report' },
    { value: 'monthly', label: 'Monthly Report' },
    { value: 'student', label: 'Student-specific' }
  ];

  const studentOptions = [
    { value: 'all', label: 'All Students' },
    { value: 'student1', label: 'Aarav Kumar (Roll: 001)' },
    { value: 'student2', label: 'Priya Sharma (Roll: 002)' },
    { value: 'student3', label: 'Rahul Singh (Roll: 003)' },
    { value: 'student4', label: 'Anita Devi (Roll: 004)' },
    { value: 'student5', label: 'Vikash Yadav (Roll: 005)' }
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const resetFilters = () => {
    const defaultFilters = {
      dateRange: 'thisMonth',
      startDate: '',
      endDate: '',
      class: 'all',
      reportType: 'daily',
      student: 'all'
    };
    setFilters(defaultFilters);
    onFiltersChange(defaultFilters);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-heading font-semibold text-foreground">
          Report Filters
        </h2>
        <Button
          variant="ghost"
          size="sm"
          iconName="RotateCcw"
          onClick={resetFilters}
        >
          Reset
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-6">
        <Select
          label="Date Range"
          options={dateRangeOptions}
          value={filters?.dateRange}
          onChange={(value) => handleFilterChange('dateRange', value)}
        />

        <Select
          label="Class"
          options={classOptions}
          value={filters?.class}
          onChange={(value) => handleFilterChange('class', value)}
        />

        <Select
          label="Report Type"
          options={reportTypeOptions}
          value={filters?.reportType}
          onChange={(value) => handleFilterChange('reportType', value)}
        />

        {filters?.reportType === 'student' && (
          <Select
            label="Select Student"
            options={studentOptions}
            value={filters?.student}
            onChange={(value) => handleFilterChange('student', value)}
            searchable
          />
        )}
      </div>
      {filters?.dateRange === 'custom' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <Input
            label="Start Date"
            type="date"
            value={filters?.startDate}
            onChange={(e) => handleFilterChange('startDate', e?.target?.value)}
          />
          <Input
            label="End Date"
            type="date"
            value={filters?.endDate}
            onChange={(e) => handleFilterChange('endDate', e?.target?.value)}
          />
        </div>
      )}
      <div className="flex flex-wrap gap-3">
        <Button
          variant="default"
          iconName="Download"
          iconPosition="left"
          onClick={onExport}
        >
          Export CSV
        </Button>
        <Button
          variant="outline"
          iconName="Printer"
          iconPosition="left"
          onClick={onPrint}
        >
          Print Report
        </Button>
        <Button
          variant="secondary"
          iconName="Share2"
          iconPosition="left"
        >
          Share Report
        </Button>
      </div>
    </div>
  );
};

export default ReportFilters;