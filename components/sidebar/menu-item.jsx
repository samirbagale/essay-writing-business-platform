import { cn } from 'lib/utils';
import { ChevronDown, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const MenuItem = ({
  size,
  path,
  icon,
  label,
  current,
  subMenu,
  level = 0,
  activePopup,
  setActivePopup,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [manuallyCollapsed, setManuallyCollapsed] = useState(false);
  const [popoverPosition, setPopoverPosition] = useState({ top: 0, left: 0 });
  const linkRef = useRef(null);
  const timeoutRef = useRef(null);

  // Check if current page matches this item or any of its sub-items
  const isActive =
    current === path ||
    (subMenu && subMenu.some((sub) => current === sub.path));
  const isSubItemActive =
    subMenu && subMenu.some((sub) => current === sub.path);

  // Auto-expand if a sub-item is active, but respect manual collapse
  useEffect(() => {
    if (isSubItemActive && !isExpanded && !manuallyCollapsed) {
      setIsExpanded(true);
    }
    // Reset manual collapse flag when navigating to a different section
    if (!isSubItemActive) {
      setManuallyCollapsed(false);
    }
  }, [current, isSubItemActive, isExpanded, manuallyCollapsed]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleToggle = (e) => {
    if (subMenu) {
      e.preventDefault();
      const newExpandedState = !isExpanded;
      setIsExpanded(newExpandedState);

      // If collapsing while a sub-item is active, mark as manually collapsed
      if (!newExpandedState && isSubItemActive) {
        setManuallyCollapsed(true);
      }
    }
  };

  const handleClick = (e) => {
    // Only handle toggle for items with subMenus
    if (subMenu) {
      handleToggle(e);
    }
    // For items without subMenus, let the Link handle navigation naturally
    // Don't call onSignOut here - that should only be called from the user profile area
  };

  // Function to render icon - hide icons for sub-menu items
  const renderIcon = (iconElement, isCurrentlyActive) => {
    if (!iconElement) return null;

    // Don't render icons for sub-menu items
    if (level > 0) {
      return null;
    }

    return iconElement;
  };

  // Calculate popover position
  const updatePopoverPosition = () => {
    if (linkRef.current) {
      const rect = linkRef.current.getBoundingClientRect();
      setPopoverPosition({
        top: rect.top,
        left: rect.right + 4, // Reduced gap to make transition easier
      });
    }
  };

  const handleMouseEnter = () => {
    if (subMenu && setActivePopup) {
      // Clear any existing timeout
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      updatePopoverPosition();
      setActivePopup(path);
    }
  };

  const handleMouseLeave = () => {
    if (subMenu && setActivePopup) {
      // Add a delay before hiding to allow mouse movement to popover
      timeoutRef.current = setTimeout(() => {
        setActivePopup(null);
      }, 150); // 150ms delay
    }
  };

  const handlePopoverMouseEnter = () => {
    // Clear timeout when mouse enters popover
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const handlePopoverMouseLeave = () => {
    if (setActivePopup) {
      // Immediate hide when leaving popover
      setActivePopup(null);
    }
  };

  switch (size) {
    case 'max':
      return (
        <div className="w-full">
          <Link
            onClick={handleClick}
            className={cn(
              'flex items-center justify-between w-full transition-colors',
              level === 0 ? 'my-1.5' : 'my-0.5',
              level > 0
                ? 'px-2 py-1 pl-10 text-sm' // Reduced padding for sub-items
                : 'px-2 py-2', // Standard padding for main items
              !current
                ? 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                : isActive
                ? level > 0
                  ? 'bg-gray-50 text-gray-900 font-semibold' // Semibold styling for active sub-items
                  : 'text-gray-700 hover:text-gray-700 hover:bg-gray-50' // No active background for main items
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
            )}
            href={!subMenu ? `/${path}` : '#'}>
            <span className="flex gap-2 items-center min-w-0 flex-1">
              {level === 0 && (
                <span className="flex-shrink-0">
                  {renderIcon(icon, level > 0 && current === path)}
                </span>
              )}
              <span
                className={cn(
                  'truncate',
                  level > 0 && current === path
                    ? 'text-[15px] font-semibold text-gray-900'
                    : level > 0
                    ? 'text-[15px]'
                    : ''
                )}>
                {label}
              </span>
            </span>
            {subMenu && (
              <span className="ml-auto flex-shrink-0">
                {isExpanded ? (
                  <ChevronDown className="h-3 w-3" />
                ) : (
                  <ChevronRight className="h-3 w-3" />
                )}
              </span>
            )}
          </Link>

          {/* Render sub-menu items with improved spacing */}
          {subMenu && isExpanded && (
            <div className="space-y-3">
              {subMenu.map((subItem, index) => (
                <MenuItem
                  key={index}
                  size="max"
                  {...subItem}
                  current={current}
                  level={level + 1}
                  activePopup={activePopup}
                  setActivePopup={setActivePopup}
                />
              ))}
            </div>
          )}
        </div>
      );

    case 'min':
      const isPopupOpen = activePopup === path;

      return (
        <div className="w-full relative">
          <Link
            ref={linkRef}
            onClick={handleClick}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className={cn(
              !current
                ? 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                : isActive
                ? 'text-gray-700 hover:text-gray-700 hover:bg-gray-50'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50',
              'rounded-lg py-2 flex items-center justify-center relative transition-colors',
              level === 0 ? 'my-1.5' : 'my-1'
            )}
            href={!subMenu ? `/${path}` : '#'}
            title={label}>
            {icon}
            {subMenu && (
              <div className="absolute -bottom-0.5 -right-0.5 bg-gray-600 text-white rounded-full w-2.5 h-2.5 flex items-center justify-center">
                <span className="text-xs leading-none">
                  {isPopupOpen ? '−' : '+'}
                </span>
              </div>
            )}
          </Link>

          {/* Portal-based popover for minimized menu */}
          {subMenu &&
            isPopupOpen &&
            typeof window !== 'undefined' &&
            createPortal(
              <div
                className="fixed bg-white shadow-lg rounded-lg py-2 border border-gray-200 min-w-[200px] max-w-[250px]"
                style={{
                  top: `${popoverPosition.top}px`,
                  left: `${popoverPosition.left}px`,
                  zIndex: 9999,
                }}
                onMouseEnter={handlePopoverMouseEnter}
                onMouseLeave={handlePopoverMouseLeave}>
                <div className="px-3 py-2 text-xs font-medium text-gray-500 border-b border-gray-100 truncate">
                  {label}
                </div>
                <div className="py-1">
                  {subMenu.map((subItem, index) => (
                    <Link
                      key={index}
                      href={`/${subItem.path}`}
                      className={cn(
                        'block px-3 py-2 hover:bg-gray-50 transition-colors',
                        current === subItem.path
                          ? 'bg-gray-50 font-semibold text-gray-900 border-l-2 border-primary'
                          : 'text-gray-700'
                      )}>
                      <span
                        className={cn(
                          'truncate text-[15px]',
                          current === subItem.path
                            ? 'font-semibold text-gray-900'
                            : ''
                        )}>
                        {subItem.label}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>,
              document.body
            )}
        </div>
      );

    default:
      return null;
  }
};

export default MenuItem;
