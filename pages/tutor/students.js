import React, { useState } from 'react';

import PageTitle from '../../components/page-title';
import StatsOverview from '../../components/stats-overview';
import { Button } from '../../components/ui/button';
import StudentsTable from '../../components/students/StudentsTable';

const Students = () => {
  const [filters, setFilters] = useState({
    search: '',
    academicLevel: 'all',
    studyCategory: 'all',
  });

  const handleFilterChange = (type, value) => {
    setFilters((prev) => ({ ...prev, [type]: value }));
  };

  // Sample stats data
  const studentStatsData = [
    {
      label: 'Total Students',
      value: 148,
      icon: '🎓',
      bgColor: '#f0f9ff',
      iconClass: 'text-indigo-600',
      iconBgClass: 'bg-indigo-100',
    },
    {
      label: 'Undergraduate',
      value: 76,
      icon: '📚',
      bgColor: '#f0fdf4',
      iconClass: 'text-green-600',
      iconBgClass: 'bg-green-100',
    },
    {
      label: 'Postgraduate',
      value: 52,
      icon: '🧠',
      bgColor: '#fef9c3',
      iconClass: 'text-yellow-600',
      iconBgClass: 'bg-yellow-100',
    },
    {
      label: 'PhD',
      value: 14,
      icon: '🔬',
      bgColor: '#eff6ff',
      iconClass: 'text-blue-600',
      iconBgClass: 'bg-blue-100',
    },
    {
      label: 'Inactive',
      value: 6,
      icon: '💤',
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
          title="Students"
          subtitle="Manage and view student profiles"
        />
        <Button>Add Student</Button>
      </div>

      {/* Stats Overview */}
      <StatsOverview stats={studentStatsData} />

      {/* Table */}
      <StudentsTable
        students={[
          {
            id: 1,
            name: 'Alice Johnson',
            email: 'alice.j@example.com',
            phone: '+1 234 567 8900',
            academicLevel: 'Undergraduate',
            category: 'Computer Science',
          },
          {
            id: 2,
            name: 'Bob Smith',
            email: 'bob.s@example.com',
            phone: '+1 234 567 8901',
            academicLevel: 'Postgraduate',
            category: 'Data Science',
          },
          {
            id: 3,
            name: 'Carol White',
            email: 'carol.w@example.com',
            phone: '+1 234 567 8902',
            academicLevel: 'PhD',
            category: 'Artificial Intelligence',
          },
          {
            id: 4,
            name: 'David Kim',
            email: 'david.k@example.com',
            phone: '+1 234 567 8903',
            academicLevel: 'Undergraduate',
            category: 'Software Engineering',
          },
        ]}
        isLoading={false}
        filters={filters}
        onFilterChange={handleFilterChange}
        onEditStudent={(student) => alert(`Edit: ${student.name}`)}
      />
    </div>
  );
};

export default Students;
