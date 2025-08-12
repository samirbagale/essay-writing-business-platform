import { cn } from '@/lib/utils';

const Loader = ({ loading, children, className, noPadding }) => {
  return loading ? (
    <div className={cn(!noPadding && 'p-4', className)}>
      <div className="flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      </div>
    </div>
  ) : (
    children
  );
};

// Redirect loader for showing loading state during automatic redirects
export const RedirectLoader = ({ message = 'Redirecting...' }) => {
  return (
    <div className="flex items-center justify-center min-h-[400px] w-full">
      <div className="text-center space-y-4">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
        <p className="text-gray-600 text-lg">{message}</p>
      </div>
    </div>
  );
};

// Table loader for showing loading state in tables
export const TableLoader = ({
  colSpan = 6,
  message = 'Loading data...',
  height = 'h-60',
}) => {
  return (
    <tr>
      <td colSpan={colSpan} className={cn('text-center', height)}>
        <div className="flex flex-col items-center justify-center h-full w-full space-y-3">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          <p className="text-gray-600 text-sm">{message}</p>
        </div>
      </td>
    </tr>
  );
};

// Export both named and default for compatibility
export { Loader };
export default Loader;
