import { LogOut, Menu } from 'lucide-react';
import Image from 'next/image';
import { useRef } from 'react';
import { useSelector } from 'react-redux';
import MenuItem from './menu-item';

const MaxMenu = ({ current, onExpand, sidebarMenu, onSignOut }) => {
  const user = useSelector((state) => state.auth.user);
  const profileRef = useRef(null);

  return (
    <div className="flex flex-col h-full relative">
      {/* Header - Fixed */}
      <div className="flex-shrink-0">
        <div className="flex justify-between items-center w-full pb-3 border-b-[1.5px] px-2">
          <Image
            src="/images/logo.svg"
            alt="LOGO"
            sizes="100%"
            className="animate-fade-in opacity-0 delay-300 fill-mode-forwards"
            style={{
              width: '50%',
              height: 'auto',
            }}
            width={0}
            height={0}
          />
          <Menu
            className="cursor-pointer animate-fade-in opacity-0 delay-300 fill-mode-forwards"
            onClick={onExpand}
          />
        </div>
      </div>

      {/* Scrollable Navigation Area */}
      <div className="animate-fade-in opacity-0 delay-300 fill-mode-forwards flex-1 flex flex-col min-h-0">
        <div className="flex-1 overflow-y-auto px-3 pt-4 pb-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
          {/* Main Navigation with nested menus */}
          <div className="space-y-1">
            <div className="space-y-0.5">
              {sidebarMenu.map((menu, key) => (
                <MenuItem size="max" {...menu} key={key} current={current} />
              ))}
            </div>
          </div>
          {/* Add dropdown sign out */}
          <div
            className="absolute bottom-0 left-0 right-0 border-t-[1.5px] border-gray-200 bg-[#FAFAFA]"
            ref={profileRef}>
            <div
              className="flex flex-row items-center justify-between gap-2 p-3 cursor-pointer hover:bg-gray-100 transition-colors"
              onClick={onSignOut}>
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-semibold text-xs">
                {user?.name ? user.name.charAt(0) : 'U'}
              </div>
              <div className="flex-1 flex-col items-start gap-1">
                <div className="flex items-center gap-1 text-xs font-semibold">
                  {user?.name || 'User'}
                </div>
                <div className="flex items-center text-xs text-gray-500">
                  {user?.email || 'user@example.com'}
                </div>
              </div>
              <LogOut className="h-4 w-4" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MaxMenu;
