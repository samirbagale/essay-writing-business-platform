import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { addMonths, format } from 'date-fns';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DayPicker } from 'react-day-picker';

// Days of week header component
export function DaysOfWeekHeader() {
  const daysOfWeek = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  return (
    <div className="grid grid-cols-7 mb-4">
      {daysOfWeek.map((day, i) => (
        <div key={i} className="text-xs text-center text-gray-500">
          {day}
        </div>
      ))}
    </div>
  );
}

// GitHub-style DateRangePicker component
export function DateRangePicker({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
  className,
  onRangeChange,
  onCancel,
  onUpdate,
}) {
  const [month, setMonth] = useState(new Date());
  const [compareMode, setCompareMode] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState(null);
  const [tempStartDate, setTempStartDate] = useState(startDate);
  const [tempEndDate, setTempEndDate] = useState(endDate);

  // Initialize temp dates when props change
  useEffect(() => {
    setTempStartDate(startDate);
    setTempEndDate(endDate);
  }, [startDate, endDate]);

  // Format date inputs with slashes: 4/30/2025
  const formatSlashDate = (date) => {
    if (!date) return '';
    return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
  };

  // Set both dates when a range is selected
  const handleRangeSelect = (range) => {
    if (range?.from) {
      setTempStartDate(range.from);
      if (range.to) {
        setTempEndDate(range.to);
      } else {
        // Don't set end date when only start date is selected
        // This allows the user to select a proper range
        setTempEndDate(null);
      }
      setSelectedPreset(null); // Clear preset when manually selecting dates
    }
  };

  // Function to apply a preset range
  const applyPreset = (preset) => {
    setSelectedPreset(preset);
    let newStartDate, newEndDate;

    const now = new Date();

    switch (preset) {
      // case 'today':
      //   newStartDate = now;
      //   newEndDate = now;
      //   break;
      // case 'yesterday': {
      //   const yesterday = new Date(now);
      //   yesterday.setDate(yesterday.getDate() - 1);
      //   newStartDate = yesterday;
      //   newEndDate = yesterday;
      //   break;
      // }
      case 'last7': {
        const last7 = new Date(now);
        last7.setDate(last7.getDate() - 6);
        newStartDate = last7;
        newEndDate = now;
        break;
      }
      case 'last14': {
        const last14 = new Date(now);
        last14.setDate(last14.getDate() - 13);
        newStartDate = last14;
        newEndDate = now;
        break;
      }
      case 'last30': {
        const last30 = new Date(now);
        last30.setDate(last30.getDate() - 29);
        newStartDate = last30;
        newEndDate = now;
        break;
      }
      case 'thisWeek': {
        const thisWeek = new Date(now);
        thisWeek.setDate(thisWeek.getDate() - now.getDay());
        newStartDate = thisWeek;
        newEndDate = now;
        break;
      }
      case 'lastWeek': {
        const lastWeekEnd = new Date(now);
        lastWeekEnd.setDate(lastWeekEnd.getDate() - now.getDay() - 1);
        const lastWeekStart = new Date(lastWeekEnd);
        lastWeekStart.setDate(lastWeekStart.getDate() - 6);
        newStartDate = lastWeekStart;
        newEndDate = lastWeekEnd;
        break;
      }
      case 'thisMonth': {
        const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        newStartDate = thisMonth;
        newEndDate = now;
        break;
      }
      case 'lastMonth': {
        const lastMonthStart = new Date(
          now.getFullYear(),
          now.getMonth() - 1,
          1
        );
        const lastMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0);
        newStartDate = lastMonthStart;
        newEndDate = lastMonthEnd;
        break;
      }
      default:
        return;
    }

    setTempStartDate(newStartDate);
    setTempEndDate(newEndDate);

    // Set focus to the selected month in calendar
    setMonth(newStartDate);
  };

  // Function to handle update/apply button
  const handleUpdate = () => {
    // Batch the updates by using onRangeChange instead of individual changes
    if (onRangeChange) {  
      onRangeChange({ from: tempStartDate, to: tempEndDate });
    } else {
      // Only call these if onRangeChange is not provided
      onStartDateChange(tempStartDate);
      onEndDateChange(tempEndDate);
    }

    if (onUpdate) {
      onUpdate();
    }
  };

  // Function to handle cancel button
  const handleCancel = () => {
    // Reset to original dates
    setTempStartDate(startDate);
    setTempEndDate(endDate);

    if (onCancel) {
      onCancel();
    }
  };

  // Calculate next month for second calendar
  const nextMonth = addMonths(month, 1);

  return (
    <div
      className={cn(
        'w-full rounded-lg bg-white border-gray-200 border-[0.5px] components-ui-calendar',
        className
      )}>
      {/* Top section with toggle */} {/* Compare toggle */}
      {/* <div className="p-4 border-b border-gray-200 border-[0.5px]">
        <div className="flex items-center">
          <div
            className={`relative w-12 h-6 rounded-full transition-colors ${
              compareMode ? 'bg-gray-700' : 'bg-gray-200'
            } cursor-pointer`}
            onClick={() => setCompareMode(!compareMode)}>
            <div
              className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform ${
                compareMode ? 'translate-x-6' : ''
              }`}></div>
          </div>
          <span className="ml-2 text-sm font-medium">Compare</span>
        </div>
      </div> */}
      {/* Date input section */}{' '}
      <div className="p-4 border-b border-gray-200 border-[0.5px]">
        <div className="flex gap-2 items-center">
          <div className="relative border-gray-200 border-[0.5px] rounded-md py-2 px-3 flex-1 text-center">
            <input
              type="text"
              className="w-full text-center outline-none text-gray-900"
              value={formatSlashDate(tempStartDate)}
              readOnly
            />
          </div>

          <span className="text-sm font-medium">-</span>

          <div className="relative border-gray-200 border-[0.5px] rounded-md py-2 px-3 flex-1 text-center">
            <input
              type="text"
              className="w-full text-center outline-none text-gray-900"
              value={formatSlashDate(tempEndDate)}
              readOnly
            />
          </div>
        </div>

        {compareMode && (
          <div className="flex gap-2 items-center mt-3">
            <div className="relative border-gray-200 border-[0.5px] rounded-md py-2 px-3 flex-1 text-center">
              <input
                type="text"
                className="w-full text-center outline-none text-gray-900"
                value="4/30/2025"
                readOnly
              />
            </div>

            <span className="text-sm font-medium">-</span>

            <div className="relative border-gray-200 border-[0.5px] rounded-md py-2 px-3 flex-1 text-center">
              <input
                type="text"
                className="w-full text-center outline-none text-gray-900"
                value="4/30/2025"
                readOnly
              />
            </div>
          </div>
        )}
      </div>
      {/* Calendar and presets section */}
      <div className="flex border-b border-gray-200 border-[0.5px]">
        {/* Dual calendar */}
        <div className="flex-1 border-r border-gray-200 border-[0.5px]">
          <div className="p-3 flex">
            {/* Navigation buttons */}
            <button
              className="p-1 rounded-md hover:bg-gray-50 text-gray-600"
              onClick={() => setMonth((prevMonth) => addMonths(prevMonth, -1))}
              aria-label="Previous month">
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex-1 flex justify-around">
              <div className="text-center font-medium">
                {format(month, 'MMMM yyyy')}
              </div>
              <div className="text-center font-medium">
                {format(nextMonth, 'MMMM yyyy')}
              </div>
            </div>

            <button
              className="p-1 rounded-md hover:bg-gray-50 text-gray-600"
              onClick={() => setMonth((prevMonth) => addMonths(prevMonth, 1))}
              aria-label="Next month">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Calendar grid */}
          <div className="grid grid-cols-2 gap-0">
            <div className="px-3 pb-4">
              <GitHubCalendar
                month={month}
                selected={tempStartDate}
                endDate={tempEndDate}
                onSelect={handleRangeSelect}
              />
            </div>
            <div className="px-3 pb-4">
              <GitHubCalendar
                month={nextMonth}
                selected={tempStartDate}
                endDate={tempEndDate}
                onSelect={handleRangeSelect}
              />
            </div>
          </div>
        </div>

        {/* Preset date ranges */}
        <div className="w-56 py-4">
          <div className="px-4 flex flex-col space-y-1">
            {/* <PresetButton
              label="Today"
              isSelected={selectedPreset === 'today'}
              onClick={() => applyPreset('today')}
            />

            <PresetButton
              label="Yesterday"
              isSelected={selectedPreset === 'yesterday'}
              onClick={() => applyPreset('yesterday')}
            /> */}

            <PresetButton
              label="Last 7 days"
              isSelected={selectedPreset === 'last7'}
              onClick={() => applyPreset('last7')}
            />

            <PresetButton
              label="Last 14 days"
              isSelected={selectedPreset === 'last14'}
              onClick={() => applyPreset('last14')}
            />

            <PresetButton
              label="Last 30 days"
              isSelected={selectedPreset === 'last30'}
              onClick={() => applyPreset('last30')}
            />

            <PresetButton
              label="This Week"
              isSelected={selectedPreset === 'thisWeek'}
              onClick={() => applyPreset('thisWeek')}
            />

            <PresetButton
              label="Last Week"
              isSelected={selectedPreset === 'lastWeek'}
              onClick={() => applyPreset('lastWeek')}
            />

            <PresetButton
              label="This Month"
              isSelected={selectedPreset === 'thisMonth'}
              onClick={() => applyPreset('thisMonth')}
            />

            <PresetButton
              label="Last Month"
              isSelected={selectedPreset === 'lastMonth'}
              onClick={() => applyPreset('lastMonth')}
            />
          </div>
        </div>
      </div>
      {/* Bottom action buttons */}
      <div className="flex justify-end gap-2 p-4">
        <button
          className="px-4 py-2 rounded-md border-[0.5px] border-gray-300 text-gray-700 hover:bg-gray-50"
          onClick={handleCancel}>
          Cancel
        </button>
        <button
          className="px-4 py-2 rounded-md bg-gray-900 text-white hover:bg-gray-800"
          onClick={handleUpdate}>
          Update
        </button>
      </div>
    </div>
  );
}

// Preset button component
function PresetButton({ label, isSelected, onClick }) {
  return (
    <button
      className={`flex items-center text-left px-3 py-1.5 rounded-md hover:bg-gray-50 ${
        isSelected ? 'text-gray-900' : ''
      }`}
      onClick={onClick}>
      <div className="w-6 flex-shrink-0 flex items-center justify-center">
        {isSelected && <Check className="h-4 w-4 text-gray-900" />}
      </div>
      <span className={isSelected ? 'font-medium' : ''}>{label}</span>
    </button>
  );
}

// GitHub-style calendar component
function GitHubCalendar({ month, selected, endDate, onSelect }) {
  // Track internal state for selection process
  const [selectionStart, setSelectionStart] = useState(selected);
  const [selectionEnd, setSelectionEnd] = useState(endDate);
  const [hoveredDate, setHoveredDate] = useState(null);
  const [selectionPhase, setSelectionPhase] = useState(
    selected && endDate ? 'complete' : 'start'
  );

  // Reset internal state when props change
  useEffect(() => {
    setSelectionStart(selected);
    setSelectionEnd(endDate);

    // Important: we need to determine the correct selection phase based on both props
    // If we have both dates, we're in 'complete' phase
    // If we only have start date, we're in 'selecting' phase
    // If we have neither, we're in 'start' phase
    if (selected && endDate) {
      setSelectionPhase('complete');
    } else if (selected && !endDate) {
      setSelectionPhase('selecting');
    } else {
      setSelectionPhase('start');
    }
  }, [selected, endDate]);

  // Handle day click for selection
  const handleDayClick = (date) => {
    // If we're starting a new selection or restarting after a complete selection
    if (selectionPhase === 'complete' || selectionPhase === 'start') {
      setSelectionStart(date);
      setSelectionEnd(null);
      setSelectionPhase('selecting');

      // Call the onSelect callback with just the start date
      if (onSelect) {
        onSelect({ from: date, to: null });
      }
    }
    // If we're in the middle of selecting a range
    else if (selectionPhase === 'selecting') {
      let start = selectionStart;
      let end = date;

      // Ensure start date is before end date
      if (date < selectionStart) {
        start = date;
        end = selectionStart;
      }

      setSelectionStart(start);
      setSelectionEnd(end);
      setSelectionPhase('complete');

      // Call the onSelect callback with the complete range
      if (onSelect) {
        onSelect({ from: start, to: end });
      }
    }
  };

  // Handle mouse enter for showing potential range
  const handleDayHover = (date) => {
    if (selectionPhase === 'selecting') {
      setHoveredDate(date);
    }
  };

  // Clear hovered date when mouse leaves the calendar
  const handleMouseLeave = () => {
    setHoveredDate(null);
  };

  // Generate days for the calendar
  const getDaysInMonth = () => {
    const year = month.getFullYear();
    const monthIndex = month.getMonth();
    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

    // Get the first day of the month
    const firstDay = new Date(year, monthIndex, 1).getDay();

    // Get the last day of the previous month
    const prevMonthLastDay = new Date(year, monthIndex, 0).getDate();

    // Previous month days to show
    const prevMonth = [];
    for (let i = firstDay - 1; i >= 0; i--) {
      prevMonth.push({
        date: new Date(year, monthIndex - 1, prevMonthLastDay - i),
        isCurrentMonth: false,
      });
    }

    // Current month days
    const currentMonth = [];
    for (let i = 1; i <= daysInMonth; i++) {
      currentMonth.push({
        date: new Date(year, monthIndex, i),
        isCurrentMonth: true,
      });
    }

    // Calculate how many next month days we need
    const totalDays = prevMonth.length + currentMonth.length;
    const nextMonthDays = 42 - totalDays; // 6 rows * 7 days = 42

    // Next month days to show
    const nextMonth = [];
    for (let i = 1; i <= nextMonthDays; i++) {
      nextMonth.push({
        date: new Date(year, monthIndex + 1, i),
        isCurrentMonth: false,
      });
    }

    return [...prevMonth, ...currentMonth, ...nextMonth];
  };

  const days = getDaysInMonth();

  // Check if two dates are the same day (using safer comparison)
  const isSameDate = (date1, date2) => {
    if (!date1 || !date2) return false;

    // Create new Date objects with just the date part (no time)
    const d1 = new Date(date1.getFullYear(), date1.getMonth(), date1.getDate());
    const d2 = new Date(date2.getFullYear(), date2.getMonth(), date2.getDate());

    return d1.getTime() === d2.getTime();
  };

  // Check if a date is the start of the range
  const isStartDate = (date) => {
    return isSameDate(date, selectionStart);
  };

  // Check if a date is the end of the range
  const isEndDate = (date) => {
    if (selectionPhase === 'selecting' && hoveredDate) {
      return isSameDate(date, hoveredDate);
    }
    return isSameDate(date, selectionEnd);
  };

  // Check if a date is in the selected range (inclusive of start and end dates)
  const isInRange = (date) => {
    if (!selectionStart) return false;

    // Create date-only objects for comparison
    const dateTime = new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate()
    ).getTime();
    const startTime = new Date(
      selectionStart.getFullYear(),
      selectionStart.getMonth(),
      selectionStart.getDate()
    ).getTime();

    // For complete selection
    if (selectionPhase === 'complete' && selectionStart && selectionEnd) {
      const endTime = new Date(
        selectionEnd.getFullYear(),
        selectionEnd.getMonth(),
        selectionEnd.getDate()
      ).getTime();

      return dateTime >= startTime && dateTime <= endTime;
    }

    // For in-progress selection with hover
    if (selectionPhase === 'selecting' && hoveredDate) {
      const hoverTime = new Date(
        hoveredDate.getFullYear(),
        hoveredDate.getMonth(),
        hoveredDate.getDate()
      ).getTime();

      if (hoverTime >= startTime) {
        return dateTime >= startTime && dateTime <= hoverTime;
      } else {
        return dateTime <= startTime && dateTime >= hoverTime;
      }
    }

    // Single date selection
    return dateTime === startTime;
  };

  return (
    <div className="w-full" onMouseLeave={handleMouseLeave}>
      <div className="grid grid-cols-7 gap-1">
        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day, index) => (
          <div
            key={index}
            className="text-xs text-center py-1 font-medium text-gray-600">
            {day}
          </div>
        ))}

        {days.map((day, i) => {
          const isStart = isStartDate(day.date);
          const isEnd = isEndDate(day.date);
          const inRange = isInRange(day.date) && !isStart && !isEnd;

          return (
            <button
              key={i}
              onClick={() => handleDayClick(day.date)}
              onMouseEnter={() => handleDayHover(day.date)}
              className={cn(
                'h-8 w-8 flex items-center justify-center text-sm font-normal relative',
                !day.isCurrentMonth && 'text-gray-400',
                isStart && 'bg-gray-900 text-white font-medium rounded-md',
                isEnd && 'bg-gray-900 text-white font-medium rounded-md',
                inRange && 'bg-gray-200',
                !inRange && !isStart && !isEnd && 'hover:bg-gray-50'
              )}>
              {day.date.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// Original DayPicker wrapper
function Calendar({ className, classNames, showOutsideDays = true, ...props }) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn('p-3', className)}
      classNames={{
        months: 'flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0',
        month: 'space-y-4',
        caption: 'flex justify-center pt-1 relative items-center',
        caption_label: 'text-sm font-medium',
        nav: 'space-x-1 flex items-center',
        nav_button: cn(
          buttonVariants({ variant: 'outline' }),
          'h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100'
        ),
        nav_button_previous: 'absolute left-1',
        nav_button_next: 'absolute right-1',
        table: 'w-full border-collapse space-y-1',
        head_row: 'flex',
        head_cell:
          'text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]',
        row: 'flex w-full mt-2',
        cell: 'h-9 w-9 text-center text-sm p-0 relative [&:has([aria-selected].day-range-end)]:rounded-r-md [&:has([aria-selected].day-outside)]:bg-accent/50 [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative',
        day: cn(
          buttonVariants({ variant: 'ghost' }),
          'h-9 w-9 p-0 font-normal aria-selected:opacity-100'
        ),
        day_range_end: 'day-range-end',
        day_selected:
          'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground',
        day_today: 'bg-accent text-accent-foreground',
        day_outside:
          'day-outside text-muted-foreground opacity-50 aria-selected:bg-accent/50 aria-selected:text-muted-foreground aria-selected:opacity-30',
        day_disabled: 'text-muted-foreground opacity-50',
        day_range_middle:
          'aria-selected:bg-accent aria-selected:text-accent-foreground',
        day_hidden: 'invisible',
        ...classNames,
      }}
      components={{
        IconLeft: ({ ...props }) => <ChevronLeft className="h-4 w-4" />,
        IconRight: ({ ...props }) => <ChevronRight className="h-4 w-4" />,
      }}
      {...props}
    />
  );
}
Calendar.displayName = 'Calendar';

export { Calendar };
