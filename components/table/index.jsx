import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { ChevronDown, ChevronUp } from 'lucide-react';

export const DataTable = ({ headers, children, onSort, sortConfig }) => {
  const handleSortClick = (key) => {
    if (onSort) {
      onSort(key);
    }
  };

  // // Add debug log
  // console.log('DataTable rendering with sortConfig:', sortConfig);

  return (
    <div className="w-full overflow-auto border-[0.25px] rounded-md">
      <Table className="w-full">
        <TableHeader className="bg-gray-50">
          <TableRow className="border-b-[0.25px]">
            {headers.map((header, key) => {
              const isActive = sortConfig && sortConfig.key === key;
              // Calculate equal widths for each column
              const columnWidth = `${100 / headers.length}%`;

              return (
                <TableHead
                  key={key}
                  className={cn(
                    'text-gray-600 font-medium cursor-pointer select-none h-12 px-4',
                    isActive ? 'text-gray-900' : ''
                  )}
                  style={{ width: columnWidth }}
                  onClick={() => handleSortClick(key)}>
                  <div className="flex items-center justify-between gap-2">
                    <span>{header}</span>
                    {isActive && (
                      <span className="inline-flex items-center justify-center">
                        {sortConfig.direction === 'asc' ? (
                          <ChevronUp className="h-4 w-4 text-gray-900" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-gray-900" />
                        )}
                      </span>
                    )}
                  </div>
                </TableHead>
              );
            })}
          </TableRow>
        </TableHeader>
        <TableBody>
          {children && children.length > 0 ? (
            children
          ) : (
            <TableRow>
              <TableHead
                colSpan={headers.length}
                className="h-24 text-center text-gray-500">
                No Data Available
              </TableHead>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};
