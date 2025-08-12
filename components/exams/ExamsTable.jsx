import React from 'react';
import {
  //custom reusable table components
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { TableLoader } from '@/components/loader';
import ActionDropdown from '@/components/ui/action-dropdown';
import { Search, UserPlus, UserEdit } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { SearchableSelect } from '@/components/ui/searchable-select';

const ExamsTable = ({
  exams = [],
  isLoading = false,
  filters,
  onFilterChange,
  onAddStudents,
  onEditStudents,
}) => {
  const getActions = (exam) => {
    const hasStudents = exam.students && exam.students.length > 0;

    return [
      {
        label: 'Add Students',
        icon: <UserPlus className="h-4 w-4" />,
        onClick: () => onAddStudents(exam),
      },
      {
        label: 'Edit Students',
        icon: <UserEdit className="h-4 w-4" />,
        onClick: () => onEditStudents(exam),
        disabled: !hasStudents,
        variant: hasStudents ? 'default' : 'secondary',
      },
    ];
  };

  return (
    <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-col xl:flex-row gap-3 items-center justify-between">
        <div className="flex flex-col xl:flex-row gap-3 items-center w-full xl:w-auto">
          {/* Search */}
          <div className="w-[170px] relative">
            <Search className="absolute left-2 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Search..."
              value={filters.search}
              onChange={(e) => onFilterChange('search', e.target.value)}
              className="pl-7 h-9"
              disabled={isLoading}
            />
          </div>

          {/* Status Filter */}
          <SearchableSelect
            options={[
              { value: 'all', label: 'All Status' },
              { value: 'upcoming', label: 'Upcoming' },
              { value: 'completed', label: 'Completed' },
              { value: 'draft', label: 'Draft' },
            ]}
            value={filters.status}
            onValueChange={(value) => onFilterChange('status', value)}
            placeholder="Status"
            showSearch={false}
            className="min-w-[150px] max-w-[200px] h-9"
            disabled={isLoading}
          />
        </div>
      </div>

      {/* Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50">
              <TableHead>Exam Name</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Students</TableHead>
              <TableHead className="w-[80px] text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableLoader colSpan={4} message="Loading exams..." />
            ) : exams.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={4}
                  className="h-40 text-center text-gray-500">
                  <div className="space-y-2">
                    <p>No exams found</p>
                    <p className="text-sm">
                      Create your first exam to get started
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              exams.map((exam) => (
                <TableRow key={exam.id}>
                  <TableCell>
                    <span className="font-medium">{exam.name}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-gray-700">
                      {new Date(exam.date).toLocaleDateString()}
                    </span>
                  </TableCell>
                  <TableCell>
                    {exam.students && exam.students.length > 0 ? (
                      <div className="flex -space-x-2">
                        {exam.students.slice(0, 3).map((student) => (
                          <div
                            key={student.id}
                            className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 border-2 border-white flex items-center justify-center text-xs font-semibold"
                            title={student.name}>
                            {student.name.charAt(0).toUpperCase()}
                          </div>
                        ))}
                        {exam.students.length > 3 && (
                          <div className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 border-2 border-white flex items-center justify-center text-xs font-medium">
                            +{exam.students.length - 3}
                          </div>
                        )}
                      </div>
                    ) : (
                      <span className="text-gray-400 text-sm">
                        No students assigned
                      </span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <ActionDropdown
                      actions={getActions(exam)}
                      triggerClassName="h-8 w-8"
                    />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default ExamsTable;
