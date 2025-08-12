import { Card, CardContent } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Edit, Search } from 'lucide-react';
import { Input } from '../../../components/ui/input';
import { TableLoader } from '../../../components/loader';
import ActionDropdown from '../../../components/ui/action-dropdown';

const CoursesTable = ({
  courses = [],
  isLoading = false,
  onFilterChange,
  filters,
  onEditCourse,
}) => {
  const getActions = (course) => {
    return [
      {
        label: 'Edit Course',
        icon: <Edit className="h-4 w-4" />,
        onClick: () => onEditCourse(course),
      },
    ];
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Filters */}
      <Card className="border-none shadow-none">
        <CardContent className="p-0">
          <div className="flex flex-col xl:flex-row gap-2 items-center">
            {/* Search Bar */}
            <div className="w-[170px]">
              <div className="relative">
                <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search..."
                  value={filters.search}
                  onChange={(e) => onFilterChange('search', e.target.value)}
                  className="pl-7 h-9"
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Status Filter (if needed later) */}
            {/* Example: You can expand this later for "Published", "Draft", etc. */}
            {/* <SearchableSelect
              options={[{ value: 'all', label: 'All Status' }]}
              value={filters.status}
              onValueChange={(value) => onFilterChange('status', value)}
              placeholder="Status"
              searchPlaceholder="Search status..."
              className="min-w-[150px] max-w-[200px] h-9"
              disabled={isLoading}
            /> */}
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card className="border-none shadow-none">
        <CardContent className="p-0">
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow className="bg-gray-50">
                  <TableHead>Course Name</TableHead>
                  <TableHead>Code</TableHead>
                  <TableHead>Published On</TableHead>
                  <TableHead>Start Date</TableHead>
                  <TableHead>End Date</TableHead>
                  <TableHead className="w-[80px] text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <TableLoader colSpan={6} message="Loading courses..." />
                ) : courses.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={6}
                      className="h-40 text-center text-gray-500">
                      <div className="space-y-2">
                        <p>No courses found</p>
                        <p className="text-sm">
                          Add your first course to get started
                        </p>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  courses.map((course) => (
                    <TableRow key={course.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-semibold">
                            {course?.name?.charAt(0)?.toUpperCase() || 'C'}
                          </div>
                          <span className="font-medium">{course.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="px-2 py-1 rounded text-xs font-mono bg-gray-100 text-gray-800">
                          {course.code || 'N/A'}
                        </span>
                      </TableCell>
                      <TableCell>
                        {course.publishedDate ? (
                          new Date(course.publishedDate).toLocaleDateString()
                        ) : (
                          <span className="text-gray-400">N/A</span>
                        )}
                      </TableCell>
                      <TableCell>
                        {course.startDate ? (
                          new Date(course.startDate).toLocaleDateString()
                        ) : (
                          <span className="text-gray-400">N/A</span>
                        )}
                      </TableCell>
                      <TableCell>
                        {course.endDate ? (
                          new Date(course.endDate).toLocaleDateString()
                        ) : (
                          <span className="text-gray-400">N/A</span>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <ActionDropdown
                          actions={getActions(course)}
                          triggerClassName="h-8 w-8"
                        />
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CoursesTable;
