import React, { useState } from 'react';

import CoursesTable from './courses/CoursesTable';
import PageTitle from '../../components/page-title';
import StatsOverview from '../../components/stats-overview';
import { Button } from '../../components/ui/button';

const Courses = () => {
  const [filters, setFilters] = useState({
    search: '',
    status: 'all',
  });
  const [dateFilter, setDateFilter] = useState('today');

  const handleFilterChange = (type, value) => {
    setFilters((prev) => ({ ...prev, [type]: value }));
  };

  const courseStatsData = [
    {
      label: 'Total Courses',
      value: 12,
      icon: '📚',
      bgColor: '#f0f9ff', // light indigo
      iconClass: 'text-indigo-600',
      iconBgClass: 'bg-indigo-100',
    },
    {
      label: 'Published',
      value: 8,
      icon: '✅',
      bgColor: '#f0fdf4', // light green
      iconClass: 'text-green-600',
      iconBgClass: 'bg-green-100',
    },
    {
      label: 'Draft',
      value: 3,
      icon: '📝',
      bgColor: '#fef9c3', // light yellow
      iconClass: 'text-yellow-600',
      iconBgClass: 'bg-yellow-100',
    },
    {
      label: 'Upcoming',
      value: 4,
      icon: '📅',
      bgColor: '#eff6ff', // light blue
      iconClass: 'text-blue-600',
      iconBgClass: 'bg-blue-100',
    },
    {
      label: 'Archived',
      value: 1,
      icon: '📦',
      bgColor: '#f3f4f6', // light gray
      iconClass: 'text-gray-600',
      iconBgClass: 'bg-gray-100',
    },
  ];

  return (
    <div className="space-y-6 py-8 pr-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <PageTitle
          title={'Courses'}
          subtitle={'Manage and edit your courses'}
        />
        <Button>Add Course</Button>
      </div>

      <StatsOverview stats={courseStatsData} />

      {/* Table */}
      <CoursesTable
        courses={[
          {
            id: 1,
            name: 'Introduction to Web Development',
            code: 'WEB101',
            publishedDate: '2024-03-15',
            startDate: '2024-04-01',
            endDate: '2024-06-30',
          },
          {
            id: 2,
            name: 'Advanced React',
            code: 'REACT201',
            publishedDate: '2024-05-01',
            startDate: '2024-06-01',
            endDate: '2024-08-15',
          },
        ]}
        isLoading={false}
        filters={filters}
        onFilterChange={handleFilterChange}
        onEditCourse={(course) => alert(`Edit: ${course.name}`)}
      />
    </div>
  );
};

export default Courses;
