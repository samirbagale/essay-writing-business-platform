import { Button } from '@/components/ui/button';

/**
 * A reusable pagination component that can be used across all pages.
 *
 * @param {Object} props - Component props
 * @param {number} props.currentPage - Current active page
 * @param {function} props.setCurrentPage - Function to set the current page
 * @param {number} props.totalCount - Total number of items
 * @param {number|string} props.pageSize - Number of items per page
 * @param {function} props.setPageSize - Function to set the page size
 * @param {Object} props.pageSizeOptions - Options for page size dropdown (optional)
 * @param {string} props.className - Additional classes for the container (optional)
 * @param {boolean} props.showRowsPerPage - Whether to show the rows per page selector (optional)
 * @param {string} props.align - Alignment of the pagination (left, center, right) (optional)
 */
const CustomPagination = ({
  currentPage,
  setCurrentPage,
  totalCount,
  pageSize,
  setPageSize,
  pageSizeOptions = [10, 20, 25, 50, 100],
  className = '',
  showRowsPerPage = true,
  align = 'right',
}) => {
  // Ensure totalCount is treated as a number with a fallback to 0
  const totalCountNum = Number(totalCount) || 0;
  const totalPages = Math.max(1, Math.ceil(totalCountNum / Number(pageSize)));

  // // Log pagination state for debugging
  // console.log('Pagination state:', {
  //   currentPage,
  //   totalCount: totalCountNum,
  //   pageSize,
  //   totalPages,
  //   className,
  // });

  // Calculate alignment class based on the align prop
  const getAlignmentClass = () => {
    switch (align) {
      case 'left':
        return 'justify-start';
      case 'center':
        return 'justify-center';
      case 'right':
        return 'justify-end';
      case 'between':
      default:
        return 'justify-between';
    }
  };

  return (
    <div
      className={`flex items-center gap-4 py-3 px-4 ${getAlignmentClass()} ${className}`}
      data-testid="custom-pagination"
      style={{
        backgroundColor: totalCount === undefined ? '#ffeeee' : undefined,
      }}>
      {/* Pagination debugging info */}
      {(totalCount === undefined || totalCount === null) && (
        <div className="text-red-600 text-xs font-bold border border-red-300 p-1 rounded">
          Missing totalCount: {JSON.stringify({ totalCount })}
        </div>
      )}

      {showRowsPerPage && (
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Rows per page</span>
          <select
            value={pageSize}
            onChange={(e) => setPageSize(e.target.value)}
            className="border-[0.25px] rounded px-2 py-1 text-sm h-8 w-16">
            {pageSizeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="flex items-center gap-1">
        <span className="text-sm text-gray-600 mr-2">
          Page {currentPage} of {totalPages}
        </span>
        <Button
          variant="outline"
          size="sm"
          className="h-8 w-8 p-0 flex items-center justify-center"
          onClick={() => setCurrentPage(1)}
          disabled={currentPage === 1}>
          «
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="h-8 w-8 p-0 flex items-center justify-center"
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}>
          ‹
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="h-8 w-8 p-0 flex items-center justify-center"
          onClick={() =>
            setCurrentPage((prev) => Math.min(prev + 1, totalPages))
          }
          disabled={currentPage >= totalPages}>
          ›
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="h-8 w-8 p-0 flex items-center justify-center"
          disabled={currentPage >= totalPages}
          onClick={() => setCurrentPage(totalPages)}>
          »
        </Button>
      </div>
    </div>
  );
};

export default CustomPagination;
