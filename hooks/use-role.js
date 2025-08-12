import { getFirstSubmenuPath, getRoleFromPath } from '@/constants/menu';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

const useRole = () => {
  const userRole = useSelector((state) => state.auth.user?.role);
  const isAllowedForRole = (roleArray) => {
    return roleArray.includes(userRole);
  };

  return { userRole, isAllowedForRole };
};

// Hook for automatic redirect to first submenu
export const useAutoRedirectToSubmenu = (expectedRole) => {
  const router = useRouter();
  const userRole = useSelector((state) => state?.auth?.user?.role);
  const [isRedirecting, setIsRedirecting] = useState(false);

  useEffect(() => {
    try {
      // Wait for router to be ready
      if (!router || !router.isReady) return;

      const pathname = router.asPath?.split('?')[0]; // Remove query parameters
      if (!pathname) return;

      const segments = pathname.split('/').filter(Boolean);

      // Only redirect if we're on the exact parent path (not a subpath)
      const isParentRoute = segments.length === 1;

      if (!isParentRoute) return;

      const urlRole = getRoleFromPath(pathname);
      const currentRole = userRole || urlRole; // Use userRole if available, otherwise infer from URL

      // Check if we're on a parent route that should redirect
      const shouldRedirect =
        (segments[0] === 'admin' &&
          (currentRole === 'admin' || expectedRole === 'admin')) ||
        (segments[0] === 'fulfiller' &&
          (currentRole === 'fulfiller' || expectedRole === 'fulfiller')) ||
        (segments[0] === 'preparer' &&
          (currentRole === 'data_entry' || expectedRole === 'data_entry')) ||
        (segments[0] === 'user' &&
          (currentRole === 'user' || expectedRole === 'user'));

      if (shouldRedirect) {
        setIsRedirecting(true);
        const firstSubmenuPath = getFirstSubmenuPath(currentRole);

        // Add a small delay to prevent potential race conditions
        const timeoutId = setTimeout(() => {
          if (router.replace) {
            router.replace(firstSubmenuPath).catch((error) => {
              console.error('Redirect error:', error);
              setIsRedirecting(false);
            });
          }
        }, 100);

        // Cleanup timeout on unmount
        return () => clearTimeout(timeoutId);
      }
    } catch (error) {
      console.error('Error in useAutoRedirectToSubmenu:', error);
      setIsRedirecting(false);
    }
  }, [router, userRole, expectedRole]);

  return { isRedirecting };
};

export default useRole;
