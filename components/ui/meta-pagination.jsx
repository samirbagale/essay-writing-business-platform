import { Button } from '@/components/ui/button';

/**
 * MetaPagination - A reusable pagination component for tables using backend meta response.
 *
 * @param {Object} props
 * @param {Object} props.meta - Pagination meta from backend ({ page, pageSize, total })
 * @param {function} props.onPageChange - Handler for page change
 * @param {function} props.onPageSizeChange - Handler for page size change
 * @param {number[]} [props.pageSizeOptions] - Page size options
 * @param {string} [props.className] - Additional classes
 * @param {boolean} [props.showRowsPerPage] - Show rows per page selector
 * @param {string} [props.align] - Alignment: left, center, right, between
 */
const MetaPagination = ({
  meta = {},
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [10, 20, 25, 50, 100],
  className = '',
  showRowsPerPage = true,
  align = 'right',
}) => {
  const currentPage = Number(meta.page) || 1;
  const pageSize = Number(meta.pageSize) || 10;
  const totalCount = Number(meta.total) || 0;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));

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
      className={`flex items-center gap-4 py-3 ${getAlignmentClass()} ${className}`}
      data-testid="meta-pagination">
      {showRowsPerPage && (
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Rows per page</span>
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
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
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}>
          «
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="h-8 w-8 p-0 flex items-center justify-center"
          onClick={() => onPageChange(Math.max(currentPage - 1, 1))}
          disabled={currentPage === 1}>
          ‹
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="h-8 w-8 p-0 flex items-center justify-center"
          onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
          disabled={currentPage >= totalPages}>
          ›
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="h-8 w-8 p-0 flex items-center justify-center"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(totalPages)}>
          »
        </Button>
      </div>
    </div>
  );
};

export default MetaPagination;
