import SettingsIcon from '@/icons/settings-icon';
import DocumentsIcon from 'icons/documents-icon';
import EmailIcon from 'icons/email-icon';
import PersonIcon from 'icons/person-icon';
import StarIcon from 'icons/star-icon';
import TimerIcon from 'icons/timer-icon';

// Role-based menu configurations
export const STUDENT_SIDEBAR_MENU = [
  {
    label: 'Student Portal',
    icon: <SettingsIcon />,
    path: 'student',
    subMenu: [
      {
        label: 'Assignments',
        icon: <DocumentsIcon />,
        path: 'admin/assignments',
      },
      {
        label: 'Business Clients',
        icon: <PersonIcon />,
        path: 'admin/business-clients',
      },
      {
        label: 'Fulfillers',
        icon: <StarIcon />,
        path: 'admin/fulfillers',
      },
    ],
  },
];

export const TUTOR_SIDEBAR_MENU = [
  {
    label: 'Tutor Portal',
    icon: <DocumentsIcon />,
    path: 'tutor',
    subMenu: [
      {
        label: 'Courses',
        icon: <DocumentsIcon />,
        path: 'tutor/courses',
      },
      {
        label: 'Students',
        icon: <EmailIcon />,
        path: 'tutor/students',
      },
      {
        label: 'Assignments',
        icon: <DocumentsIcon />,
        path: 'tutor/assignments',
      },
      {
        label: 'Exams',
        icon: <TimerIcon />,
        path: 'tutor/exams',
      },
    ],
  },
];

// Function to get role from URL path with fallback to user context
export const getRoleFromPath = (pathname, userRole = null) => {
  if (!pathname) return userRole || 'tutor'; // Default to user role

  const segments = pathname.split('/').filter(Boolean);

  if (segments.length === 0) return userRole || 'tutor';

  const firstSegment = segments[0];

  // Map URL segments to roles
  switch (firstSegment) {
    case 'tutor':
      return 'tutor';
    case 'student':
      return 'student';
    default:
      // For unknown paths, use user role from context or default to user
      return userRole || 'tutor';
  }
};

// Function to get sidebar menu based on role
export const getSidebarMenuByRole = (role) => {
  switch (role) {
    case 'tutor':
      return TUTOR_SIDEBAR_MENU;
    case 'student':
      return STUDENT_SIDEBAR_MENU;
    default:
      return [];
  }
};

// Function to get role-based menu from pathname with user context
export const getSidebarMenuFromPath = (pathname, userRole = null) => {
  const role = getRoleFromPath(pathname, userRole);
  return getSidebarMenuByRole(role);
};

// Legacy - keeping for backward compatibility
export const SIDE_BAR_MENU = [
  {
    label: 'Student Portal',
    icon: <SettingsIcon />,
    path: 'student',
    subMenu: [
      {
        label: 'Assignments',
        icon: <DocumentsIcon />,
        path: 'admin/assignments',
      },
      {
        label: 'Business Clients',
        icon: <PersonIcon />,
        path: 'admin/business-clients',
      },
      {
        label: 'Fulfillers',
        icon: <StarIcon />,
        path: 'admin/fulfillers',
      },
    ],
  },
  {
    label: 'Tutor Portal',
    icon: <DocumentsIcon />,
    path: 'tutor',
    subMenu: [
      {
        label: 'Courses',
        icon: <DocumentsIcon />,
        path: 'tutor/courses',
      },
      {
        label: 'Students',
        icon: <EmailIcon />,
        path: 'tutor/students',
      },
      {
        label: 'Assignments',
        icon: <DocumentsIcon />,
        path: 'tutor/assignments',
      },
      {
        label: 'Exams',
        icon: <TimerIcon />,
        path: 'tutor/exams',
      },
    ],
  },
];

export const TABS_MENU = [
  {
    label: 'unread',
    icon: <EmailIcon />,
  },
  {
    label: 'all',
    icon: <EmailIcon />,
  },
  {
    label: 'expired',
    icon: <TimerIcon />,
  },
  {
    label: 'starred',
    icon: <StarIcon />,
  },
];

// Legacy menu items - keeping for backward compatibility but will be replaced by nested structure
export const USER_MENU = [
  {
    label: 'Submit Assignment',
    icon: <DocumentsIcon />,
    path: 'user/submit',
  },
  {
    label: 'My Orders',
    icon: <EmailIcon />,
    path: 'user/orders',
  },
  {
    label: 'Track Progress',
    icon: <TimerIcon />,
    path: 'user/track',
  },
];

export const FULFILLER_MENU = [
  {
    label: 'Assigned Orders',
    icon: <DocumentsIcon />,
    path: 'fulfiller/orders',
  },
  {
    label: 'Upload Work',
    icon: <EmailIcon />,
    path: 'fulfiller/upload',
  },
  {
    label: 'My Performance',
    icon: <StarIcon />,
    path: 'fulfiller/performance',
  },
];

export const ADMIN_MENU = [
  {
    label: 'User Management',
    icon: <PersonIcon />,
    path: 'admin/users',
  },
  {
    label: 'Orders Overview',
    icon: <DocumentsIcon />,
    path: 'admin/orders',
  },
  {
    label: 'Quality Metrics',
    icon: <StarIcon />,
    path: 'admin/qa',
  },
  {
    label: 'Settings',
    icon: <SettingsIcon />,
    path: 'admin/settings',
  },
];

// Function to get the first submenu path for redirect
export const getFirstSubmenuPath = (role) => {
  try {
    // Ensure role is valid
    if (!role) {
      console.warn('getFirstSubmenuPath called with invalid role:', role);
      return '/dashboard';
    }

    const menu = getSidebarMenuByRole(role);

    // Ensure menu is valid
    if (!menu || !Array.isArray(menu)) {
      console.warn('Invalid menu returned for role:', role);
      return '/dashboard';
    }

    // Find the first menu item that has subMenu
    const menuWithSubmenu = menu.find(
      (item) =>
        item &&
        item.subMenu &&
        Array.isArray(item.subMenu) &&
        item.subMenu.length > 0
    );

    if (
      menuWithSubmenu &&
      menuWithSubmenu.subMenu[0] &&
      menuWithSubmenu.subMenu[0].path
    ) {
      return `/${menuWithSubmenu.subMenu[0].path}`;
    }

    // Fallback to dashboard if no submenu found
    return '/dashboard';
  } catch (error) {
    console.error('Error in getFirstSubmenuPath:', error);
    return '/dashboard';
  }
};

// Function to get first submenu path from pathname
export const getFirstSubmenuPathFromUrl = (pathname) => {
  try {
    const role = getRoleFromPath(pathname);
    return getFirstSubmenuPath(role);
  } catch (error) {
    console.error('Error in getFirstSubmenuPathFromUrl:', error);
    return '/dashboard';
  }
};
