import React, { useState } from 'react';

import PageTitle from '../../components/page-title';
import StatsOverview from '../../components/stats-overview';
import { Button } from '../../components/ui/button';
import AssignmentsTable from '../../components/assignments/AssignmentsTable';

const Assignments = () => {
  const [filters, setFilters] = useState({
    search: '',
    status: 'all',
    fulfiller: 'all',
  });
  const [dateFilter, setDateFilter] = useState('today');

  const handleFilterChange = (type, value) => {
    setFilters((prev) => ({ ...prev, [type]: value }));
  };

  // Sample stats data (can be replaced with API response)
  const assignmentStatsData = [
    {
      label: 'Total Assignments',
      value: 24,
      icon: '📦',
      bgColor: '#f0f9ff',
      iconClass: 'text-indigo-600',
      iconBgClass: 'bg-indigo-100',
    },
    {
      label: 'Published',
      value: 18,
      icon: '✅',
      bgColor: '#f0fdf4',
      iconClass: 'text-green-600',
      iconBgClass: 'bg-green-100',
    },
    {
      label: 'Draft',
      value: 4,
      icon: '📝',
      bgColor: '#fef9c3',
      iconClass: 'text-yellow-600',
      iconBgClass: 'bg-yellow-100',
    },
    {
      label: 'Overdue',
      value: 2,
      icon: '⚠️',
      bgColor: '#fee2e2',
      iconClass: 'text-red-600',
      iconBgClass: 'bg-red-100',
    },
    {
      label: 'Completed',
      value: 15,
      icon: '🎯',
      bgColor: '#f3f4f6',
      iconClass: 'text-gray-600',
      iconBgClass: 'bg-gray-100',
    },
  ];

  return (
    <div className="space-y-6 py-8 pr-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <PageTitle
          title="Assignments"
          subtitle="Manage and track all assignments"
        />
        <Button>Add Assignment</Button>
      </div>

      {/* Stats Overview */}
      <StatsOverview stats={assignmentStatsData} />

      {/* Filters & Table */}
      <AssignmentsTable
        assignments={[
          {
            id: 1,
            code: 'ASSG-1001',
            name: 'Research Paper on Climate Change',
            publishedDate: '2024-03-10',
            deadline: '2024-04-15',
            student: 'Alice Johnson',
            files: [
              { name: 'topic-outline.pdf', type: 'pdf', size: '1.2 MB' },
              { name: 'references.docx', type: 'docx', size: '450 KB' },
            ],
          },
          {
            id: 2,
            code: 'ASSG-1002',
            name: 'Web Development Final Project',
            publishedDate: '2024-03-12',
            deadline: '2024-05-01',
            student: 'Bob Smith',
            files: [{ name: 'project-specs.pdf', type: 'pdf', size: '2.1 MB' }],
          },
          {
            id: 3,
            code: 'ASSG-1003',
            name: 'Literature Review - AI Ethics',
            publishedDate: '2024-04-01',
            deadline: '2024-04-20',
            student: 'Carol White',
            files: [],
          },
        ]}
        isLoading={false}
        filters={filters}
        onFilterChange={handleFilterChange}
        onEditAssignment={(assignment) => alert(`Edit: ${assignment.name}`)}
      />
    </div>
  );
};

export default Assignments;
