import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { TableLoader } from '@/components/loader';
import ActionDropdown from '@/components/ui/action-dropdown';
import { Search, Edit } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { SearchableSelect } from '@/components/ui/searchable-select';

const StudentsTable = ({
  students = [],
  isLoading = false,
  filters,
  onFilterChange,
  onEditStudent,
}) => {
  const getActions = (student) => [
    {
      label: 'Edit Student',
      icon: <Edit className="h-4 w-4" />,
      onClick: () => onEditStudent(student),
    },
  ];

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

          {/* Academic Level Filter */}
          <SearchableSelect
            options={[
              { value: 'all', label: 'All Levels' },
              { value: 'undergraduate', label: 'Undergraduate' },
              { value: 'postgraduate', label: 'Postgraduate' },
              { value: 'phd', label: 'PhD' },
            ]}
            value={filters.academicLevel}
            onValueChange={(value) => onFilterChange('academicLevel', value)}
            placeholder="Academic Level"
            showSearch={false}
            className="min-w-[160px] h-9"
            disabled={isLoading}
          />

          {/* Study Category Filter */}
          <SearchableSelect
            options={[
              { value: 'all', label: 'All Categories' },
              { value: 'computer-science', label: 'Computer Science' },
              { value: 'data-science', label: 'Data Science' },
              { value: 'ai', label: 'Artificial Intelligence' },
              { value: 'software-engineering', label: 'Software Engineering' },
            ]}
            value={filters.studyCategory}
            onValueChange={(value) => onFilterChange('studyCategory', value)}
            placeholder="Study Category"
            showSearch={true}
            className="min-w-[180px] h-9"
            disabled={isLoading}
          />
        </div>
      </div>

      {/* Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50">
              <TableHead>Student Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Academic Level</TableHead>
              <TableHead>Study Category</TableHead>
              <TableHead className="w-[80px] text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableLoader colSpan={6} message="Loading students..." />
            ) : students.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="h-40 text-center text-gray-500">
                  <div className="space-y-2">
                    <p>No students found</p>
                    <p className="text-sm">
                      Add your first student to get started
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              students.map((student) => (
                <TableRow key={student.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-semibold">
                        {student.name.charAt(0).toUpperCase()}
                      </div>
                      <span className="font-medium">{student.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-gray-700">{student.email}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-gray-700">{student.phone}</span>
                  </TableCell>
                  <TableCell>
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                      {student.academicLevel}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      {student.category}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <ActionDropdown
                      actions={getActions(student)}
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

export default StudentsTable;
