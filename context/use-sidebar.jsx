import { logout } from '@/app/slices/authSlice';
import { getRoleFromPath, getSidebarMenuFromPath } from '@/constants/menu';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

const useSideBar = () => {
  const dispatch = useDispatch();
  const [expand, setExpand] = useState(true);
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);

  // Get user role from Redux state
  const userRole = useSelector((state) => state.auth.user?.role);

  const onGetCurrentMode = async () => {
    setLoading(true);
    const mode = {};
    if (mode) {
      setLoading(false);
    }
  };

  useEffect(() => {
    onGetCurrentMode();
  }, []);

  // Updated page detection to handle nested routes
  const getPageFromPathname = (pathname) => {
    if (!pathname) return '';

    const segments = pathname.split('/').filter(Boolean);

    if (segments.length === 0) return '';

    // For nested routes, return the full path for proper matching
    if (segments.length > 1) {
      // Check if it's one of our known nested routes
      const nestedRoutes = [
        'admin/assignments',
        'admin/business-clients',
        'admin/fulfillers',
        'fulfiller/my-assignments',
        'fulfiller/available-assignments',
        'preparer/my-assignments',
        'preparer/available-assignments',
        'user/assignment-history',
        'user/student-management',
        'user/user-management/supervisor',
        'user/user-management/sales-agent',
        'supervisor/my-assignments',
        'sales-agent/assignment-history',
        'sales-agent/student-management',
      ];

      const fullPath = segments.join('/');
      if (nestedRoutes.includes(fullPath)) {
        return fullPath;
      }

      // For other nested routes, return the parent
      return segments[0];
    }

    // For single-level routes, return the first segment
    return segments[0];
  };

  const page = getPageFromPathname(pathname);

  // Get current role from URL path with fallback to user role from Redux
  const currentRole = getRoleFromPath(pathname, userRole);

  // Get role-based sidebar menu
  const sidebarMenu = getSidebarMenuFromPath(pathname, userRole);

  const onSignOut = () => {
    console.log('SIGN OUT');
    dispatch(logout());
    window.location.href = '/auth/sign-in';
  };

  const onExpand = () => setExpand((prev) => !prev);

  return {
    expand,
    onExpand,
    page,
    onSignOut,
    loading,
    currentRole,
    sidebarMenu,
    userRole,
  };
};

export default useSideBar;
