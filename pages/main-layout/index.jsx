import SideBar from '@/components/sidebar';
import { BaseProvider } from '@/context/user-context';
import Authenticator from '@/lib/domain/authenticator';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

const Layout = ({ children }) => {
  const isAuthenticated = Authenticator.isAuthenticated();
  const [isSSR, setIsSSR] = useState(true);
  const router = useRouter();

  useEffect(() => {
    setIsSSR(false);
  }, []);

  // Check if we're on essay writing business pages
  const isEssayBusinessPage =
    router.pathname.startsWith('/student') ||
    router.pathname.startsWith('/tutor');

  return (
    !isSSR && (
      <BaseProvider>
        <div className="flex h-screen w-full overflow-hidden">
          {
            // Show sidebar for essay business pages
            isEssayBusinessPage && <SideBar />
          }

          {
            // isEssayBusinessPage ? (
            //   <div className="w-full h-screen flex flex-col pl-8">
            //     <RoleBasedLayout>{children}</RoleBasedLayout>
            //   </div>
            // ) :
            <div className="w-full h-screen overflow-auto flex flex-col pl-8">
              {children}
            </div>
          }
        </div>
      </BaseProvider>
    )
  );
};

export default Layout;
