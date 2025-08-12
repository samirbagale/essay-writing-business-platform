// AssignmentsTable.js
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
import { Search, FileText, Clock, User } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { SearchableSelect } from '@/components/ui/searchable-select';
// Import your custom helper function
import { getIconByFileType } from '@/utils/helper'; // Adjust the path if needed

const AssignmentsTable = ({
  assignments = [],
  isLoading = false,
  filters,
  onFilterChange,
  onEditAssignment,
}) => {
  const getActions = (assignment) => {
    return [
      {
        label: 'Edit Assignment',
        icon: <FileText className="h-4 w-4" />,
        onClick: () => onEditAssignment(assignment),
      },
    ];
  };

  // Removed the old getFileIcon function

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
              { value: 'published', label: 'Published' },
              { value: 'draft', label: 'Draft' },
              { value: 'overdue', label: 'Overdue' },
              { value: 'completed', label: 'Completed' },
            ]}
            value={filters.status}
            onValueChange={(value) => onFilterChange('status', value)}
            placeholder="Status"
            showSearch={false}
            className="min-w-[150px] max-w-[200px] h-9"
            disabled={isLoading}
          />

          {/* Fulfiller Filter (placeholder for future use) */}
          <SearchableSelect
            options={[
              { value: 'all', label: 'All Fulfillers' },
              { value: 'ful_1', label: 'John Doe' },
              { value: 'ful_2', label: 'Jane Smith' },
            ]}
            value={filters.fulfiller}
            onValueChange={(value) => onFilterChange('fulfiller', value)}
            placeholder="Fulfiller"
            showSearch={true}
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
              <TableHead>Code</TableHead>
              <TableHead>Assignment Name</TableHead>
              <TableHead>Published On</TableHead>
              <TableHead>Deadline</TableHead>
              <TableHead>Student</TableHead>
              <TableHead>Files</TableHead>
              <TableHead className="w-[80px] text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableLoader colSpan={7} message="Loading assignments..." />
            ) : assignments.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="h-40 text-center text-gray-500">
                  <div className="space-y-2">
                    <p>No assignments found</p>
                    <p className="text-sm">
                      Add your first assignment to get started
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              assignments.map((assignment) => (
                <TableRow key={assignment.id}>
                  <TableCell>
                    <span className="font-mono text-sm text-gray-600">
                      {assignment.code}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="font-medium">{assignment.name}</span>
                  </TableCell>
                  <TableCell>
                    {assignment.publishedDate ? (
                      new Date(assignment.publishedDate).toLocaleDateString()
                    ) : (
                      <span className="text-gray-400">N/A</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4 text-orange-500" />
                      <span
                        className={
                          new Date(assignment.deadline) < new Date()
                            ? 'text-red-600 font-medium'
                            : ''
                        }>
                        {new Date(assignment.deadline).toLocaleDateString()}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-gray-500" />
                      <span>{assignment.student}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    {assignment.files && assignment.files.length > 0 ? (
                      <div className="flex flex-wrap gap-1">
                        {assignment.files.map((file, idx) => (
                          <div
                            key={idx} // Consider using a unique ID if available
                            className="flex items-center justify-center w-6 h-6 p-1 bg-gray-100 hover:bg-gray-200 rounded transition-colors cursor-pointer"
                            title={`${file.name} (${file.size})`}
                            // Optional: Add onClick handler if you want file interaction
                            // onClick={() => console.log('File clicked:', file)}
                          >
                            {/* Use the imported getIconByFileType helper */}
                            <div className="flex items-center justify-center w-4 h-4">
                              {getIconByFileType(file)}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <span className="text-gray-400 text-sm">No files</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <ActionDropdown
                      actions={getActions(assignment)}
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

export default AssignmentsTable;
