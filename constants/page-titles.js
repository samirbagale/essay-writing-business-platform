export const PAGE_TITLES = {
  // Settings
  settings: 'Settings - EssayWritingBusiness',

  // Auth pages
  'auth/sign-in': 'Sign In - EssayWritingBusiness',
  'auth/sign-up': 'Sign Up - EssayWritingBusiness',

  // Default/Home
  home: 'EssayWritingBusiness - Essay Writing Business',

  // 404
  404: 'Page Not Found - EssayWritingBusiness',

  // Dynamic routes
  'settings/[id]': 'Settings - Essay Writing Business',
};

export const getPageTitle = (pathname) => {
  // Handle dynamic routes
  if (pathname.includes('/settings/') && pathname !== '/settings') {
    return PAGE_TITLES['settings/[id]'];
  }

  // Remove leading slash and get the route
  const route = pathname.startsWith('/') ? pathname.slice(1) : pathname;

  // Return specific title or default
  return PAGE_TITLES[route] || PAGE_TITLES.home;
};
