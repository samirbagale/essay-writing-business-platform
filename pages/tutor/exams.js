import React, { useState } from 'react';

import PageTitle from '../../components/page-title';
import StatsOverview from '../../components/stats-overview';
import { Button } from '../../components/ui/button';
import ExamsTable from '../../components/exams/ExamsTable';

const Exams = () => {
  const [filters, setFilters] = useState({
    search: '',
    status: 'all',
  });

  const handleFilterChange = (type, value) => {
    setFilters((prev) => ({ ...prev, [type]: value }));
  };

  // Sample stats data
  const examStatsData = [
    {
      label: 'Total Exams',
      value: 12,
      icon: '📝',
      bgColor: '#f0f9ff',
      iconClass: 'text-indigo-600',
      iconBgClass: 'bg-indigo-100',
    },
    {
      label: 'Upcoming',
      value: 5,
      icon: '📅',
      bgColor: '#eff6ff',
      iconClass: 'text-blue-600',
      iconBgClass: 'bg-blue-100',
    },
    {
      label: 'Completed',
      value: 4,
      icon: '✅',
      bgColor: '#f0fdf4',
      iconClass: 'text-green-600',
      iconBgClass: 'bg-green-100',
    },
    {
      label: 'Draft',
      value: 2,
      icon: '✏️',
      bgColor: '#fef9c3',
      iconClass: 'text-yellow-600',
      iconBgClass: 'bg-yellow-100',
    },
    {
      label: 'No Students',
      value: 1,
      icon: '👤',
      bgColor: '#f3f4f6',
      iconClass: 'text-gray-600',
      iconBgClass: 'bg-gray-100',
    },
  ];

  return (
    <div className="space-y-6 py-8 pr-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <PageTitle title="Exams" subtitle="Manage exams and assign students" />
        <Button>Add Exam</Button>
      </div>

      {/* Stats Overview */}
      <StatsOverview stats={examStatsData} />

      {/* Table */}
      <ExamsTable
        exams={[
          {
            id: 1,
            name: 'Midterm - Computer Science',
            date: '2024-04-15',
            students: [
              { id: 's1', name: 'Alice Johnson' },
              { id: 's2', name: 'Bob Smith' },
              { id: 's3', name: 'Carol White' },
            ],
          },
          {
            id: 2,
            name: 'Final - Data Structures',
            date: '2024-06-10',
            students: [
              { id: 's1', name: 'Alice Johnson' },
              { id: 's4', name: 'David Kim' },
            ],
          },
          {
            id: 3,
            name: 'Quiz - Algorithms',
            date: '2024-03-20',
            students: [],
          },
        ]}
        isLoading={false}
        filters={filters}
        onFilterChange={handleFilterChange}
        onAddStudents={(exam) => alert(`Add students to: ${exam.name}`)}
        onEditStudents={(exam) => alert(`Edit students for: ${exam.name}`)}
      />
    </div>
  );
};

export default Exams;
