import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { Check, ChevronDown, Search, X } from 'lucide-react';
import React, { useEffect, useMemo, useRef, useState } from 'react';

const SearchableSelect = React.forwardRef(
  (
    {
      options = [],
      value,
      onValueChange,
      placeholder = 'Select option...',
      searchPlaceholder = 'Search options...',
      emptyText = 'No options found.',
      className,
      isInsideModal = false,
      disabled = false,
      allowClear = true,
      showSearch = true,
      ...props
    },
    ref
  ) => {
    const [open, setOpen] = useState(false);
    const [searchValue, setSearchValue] = useState('');
    const [isInModal, setIsInModal] = useState(isInsideModal);
    const [position, setPosition] = useState({ top: 0, left: 0, width: 0 });

    const triggerRef = useRef(null);
    const dropdownRef = useRef(null);
    const searchInputRef = useRef(null);
    const containerRef = useRef(null);

    useEffect(() => {
      if (open) {
        // Check for modal indicators when dropdown opens
        const hasModal =
          document.querySelector('[role="dialog"]') ||
          document.querySelector('.fixed.inset-0');
        setIsInModal(!!hasModal);
      }
    }, [open]);

    // Find the selected option
    const selectedOption = useMemo(() => {
      return options.find((option) => option.value === value) || null;
    }, [options, value]);

    // Filter options based on search
    const filteredOptions = useMemo(() => {
      if (!showSearch || !searchValue.trim()) return options;

      const search = searchValue.toLowerCase().trim();
      return options.filter((option) => {
        // Use searchText if available, otherwise fallback to label
        const searchableText =
          option.searchText ||
          (typeof option.label === 'string' ? option.label : '');
        return searchableText.toLowerCase().includes(search);
      });
    }, [options, searchValue, showSearch]);

    const handleSelect = (optionValue) => {
      onValueChange(optionValue);
      setSearchValue('');
      setOpen(false);
    };

    const clearSelection = (e) => {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      onValueChange('');
      return false;
    };

    const updatePosition = () => {
      if (triggerRef.current) {
        const rect = triggerRef.current.getBoundingClientRect();
        setPosition({
          top: rect.bottom + window.scrollY,
          left: rect.left + window.scrollX,
          width: rect.width,
        });
      }
    };

    const handleOpenChange = (newOpen) => {
      if (newOpen) {
        // Update position before opening
        updatePosition();
      }
      setOpen(newOpen);
      if (!newOpen) {
        setSearchValue('');
      }
    };

    // Handle click outside to close dropdown
    useEffect(() => {
      const handleClickOutside = (event) => {
        if (
          open &&
          containerRef.current &&
          !containerRef.current.contains(event.target) &&
          dropdownRef.current &&
          !dropdownRef.current.contains(event.target)
        ) {
          setOpen(false);
        }
      };

      const handleScroll = () => {
        if (open) {
          updatePosition();
        }
      };

      if (open) {
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('scroll', handleScroll, true);
        window.addEventListener('resize', updatePosition);

        // Focus the search input
        if (showSearch && searchInputRef.current) {
          setTimeout(() => {
            searchInputRef.current.focus();
          }, 10);
        }
      }

      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
        document.removeEventListener('scroll', handleScroll, true);
        window.removeEventListener('resize', updatePosition);
      };
    }, [open, showSearch]);

    return (
      <div className="relative" ref={containerRef}>
        <Button
          ref={(node) => {
            // Handle both the forwarded ref and our local ref
            if (typeof ref === 'function') ref(node);
            else if (ref) ref.current = node;
            triggerRef.current = node;
          }}
          type="button"
          variant="outline"
          role="combobox"
          aria-expanded={open}
          disabled={disabled}
          onClick={() => {
            if (!disabled) handleOpenChange(!open);
          }}
          className={cn(
            'w-full justify-between text-left font-normal',
            !selectedOption && 'text-muted-foreground',
            className
          )}
          {...props}>
          <span className="truncate">
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <div className="flex items-center gap-1">
            {selectedOption && allowClear && (
              <div
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  clearSelection(e);
                }}
                className="hover:bg-gray-200 rounded-full p-1 transition-colors cursor-pointer"
                title="Clear selection"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    e.stopPropagation();
                    clearSelection(e);
                  }
                }}
                aria-label="Clear selection">
                <X className="h-3 w-3" />
              </div>
            )}
            <ChevronDown className="h-4 w-4 shrink-0 opacity-50" />
          </div>
        </Button>

        {/* Dropdown Menu */}
        {open && (
          <div
            ref={dropdownRef}
            className={cn(
              'absolute max-h-[300px] p-0 overflow-hidden rounded-lg shadow-lg border bg-white',
              isInModal ? 'z-[9999]' : 'z-50'
            )}
            style={{
              width: `${position.width}px`,
              top: '100%',
              left: 0,
              marginTop: '4px',
            }}>
            {/* Fixed Search Header */}
            {showSearch && (
              <div className="flex-shrink-0 px-3 py-1 border-b bg-white">
                <div
                  className="relative"
                  onClick={(e) => e.stopPropagation()}
                  onTouchStart={(e) => e.stopPropagation()}>
                  <Search className="absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <Input
                    ref={searchInputRef}
                    placeholder={searchPlaceholder}
                    value={searchValue}
                    onClick={(e) => e.stopPropagation()}
                    onTouchStart={(e) => e.stopPropagation()}
                    onChange={(e) => setSearchValue(e.target.value)}
                    onMouseDown={(e) => e.stopPropagation()}
                    className="pl-5 h-8 text-sm"
                    style={{
                      border: 'none',
                      outline: 'none',
                      boxShadow: 'none',
                      borderRadius: '0',
                      pointerEvents: 'auto',
                      touchAction: 'manipulation',
                      WebkitAppearance: 'none',
                    }}
                    onKeyDown={(e) => {
                      e.stopPropagation();
                      // Handle Enter key to select first option
                      if (e.key === 'Enter' && filteredOptions.length > 0) {
                        handleSelect(filteredOptions[0].value);
                      }
                    }}
                  />
                </div>
              </div>
            )}

            {/* Scrollable Options List */}
            <div
              className="overflow-y-auto max-h-[200px] overscroll-contain"
              style={{
                WebkitOverflowScrolling: 'touch',
                scrollbarWidth: 'thin',
              }}>
              {filteredOptions.length === 0 ? (
                <div className="p-4 text-center text-gray-500 text-sm">
                  {searchValue.trim() !== '' ? (
                    <>No options found for &quot;{searchValue}&quot;</>
                  ) : (
                    emptyText
                  )}
                </div>
              ) : (
                filteredOptions.map((option) => (
                  <div
                    key={`${option.label}-${option.value}-${
                      option.searchText ? option.searchText : ''
                    }`}
                    className={cn(
                      'relative flex items-center justify-between px-3 py-2 text-sm cursor-pointer select-none hover:bg-gray-50 focus:bg-gray-50',
                      value === option.value && 'bg-blue-50 text-blue-900'
                    )}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      handleSelect(option.value);
                    }}
                    onMouseDown={(e) => e.preventDefault()}
                    role="option"
                    aria-selected={value === option.value}>
                    <span className="flex-1 truncate">{option.label}</span>
                    {value === option.value && (
                      <Check className="h-4 w-4 text-blue-600 flex-shrink-0 ml-2" />
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    );
  }
);

SearchableSelect.displayName = 'SearchableSelect';

export { SearchableSelect };
