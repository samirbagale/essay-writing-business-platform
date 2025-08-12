import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MoreHorizontal } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

/**
 * A reusable action dropdown component for tables
 *
 * @param {Object} props - Component props
 * @param {Array} props.actions - Array of action objects
 * @param {string} props.align - Dropdown alignment (default: 'end')
 * @param {string} props.className - Additional classes
 * @param {boolean} props.disabled - Whether the dropdown is disabled
 *
 * Action object structure:
 * {
 *   label: string,           // Display text for the action
 *   icon: ReactNode,         // Icon component (optional)
 *   onClick: function,       // Click handler
 *   variant?: 'default' | 'destructive',  // Style variant
 *   disabled?: boolean,      // Whether this action is disabled
 *   separator?: boolean      // Adds separator after this item
 * }
 *
 * @example
 * // Basic usage
 * const actions = [
 *   {
 *     label: 'Edit',
 *     icon: <Edit className="h-4 w-4" />,
 *     onClick: () => handleEdit(id),
 *   },
 *   {
 *     label: 'Delete',
 *     icon: <Trash2 className="h-4 w-4" />,
 *     onClick: () => handleDelete(id),
 *     variant: 'destructive',
 *   },
 * ];
 *
 * return <ActionDropdown actions={actions} />;
 *
 * @example
 * // With separators and conditional actions
 * const actions = [
 *   {
 *     label: 'View Details',
 *     icon: <Eye className="h-4 w-4" />,
 *     onClick: () => router.push(`/item/${id}`),
 *   },
 *   {
 *     label: 'Send Message',
 *     icon: <MessageSquare className="h-4 w-4" />,
 *     onClick: () => openMessageModal(id),
 *     separator: true,
 *   },
 *   ...(status === 'active' ? [{
 *     label: 'Deactivate',
 *     icon: <Ban className="h-4 w-4" />,
 *     onClick: () => handleDeactivate(id),
 *   }] : []),
 * ];
 */
export const ActionDropdown = ({
  actions = [],
  align = 'end',
  className = '',
  disabled = false,
  ...props
}) => {
  const [open, setOpen] = useState(false);
  const timeoutRef = useRef(null);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // Close dropdown when a dialog/modal opens
  useEffect(() => {
    const handleDialogOpen = () => {
      setOpen(false);
    };

    // Listen for dialog/modal overlay creation
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE) {
            const element = node;
            // Check for dialog overlays
            if (
              element.matches('[role="dialog"]') ||
              element.querySelector('[role="dialog"]')
            ) {
              handleDialogOpen();
            }
          }
        });
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  if (!actions || actions.length === 0) {
    return null;
  }

  const handleActionClick = (action) => {
    // Close dropdown immediately when action is clicked
    setOpen(false);

    // Small delay to ensure dropdown closes before action executes
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      action.onClick();
    }, 50);
  };

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className={`border-none ${className}`}
          disabled={disabled}
          {...props}>
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align={align}
        className="w-48"
        // Prevent event bubbling
        onPointerDownOutside={(e) => {
          e.preventDefault();
          setOpen(false);
        }}
        onEscapeKeyDown={() => setOpen(false)}>
        {actions.map((action, index) => {
          if (!action) return null;

          return (
            <div key={index}>
              <DropdownMenuItem
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleActionClick(action);
                }}
                disabled={action.disabled}
                className={
                  action.variant === 'destructive'
                    ? 'text-red-600 focus:text-red-600'
                    : ''
                }>
                {action.icon && <span className="mr-2">{action.icon}</span>}
                {action.label}
              </DropdownMenuItem>
              {action.separator && <DropdownMenuSeparator />}
            </div>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ActionDropdown;
