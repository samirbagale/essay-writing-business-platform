import { Menu } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import MenuItem from './menu-item';

const MinMenu = ({ onShrink, current, onSignOut, sidebarMenu }) => {
  const user = useSelector((state) => state.auth.user);
  const [activePopup, setActivePopup] = useState(null);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setActivePopup(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="p-3 -mt-3 flex flex-col h-full">
      <div className=" -m-3">
        <div className="flex justify-center items-center w-full pb-3 border-b-[1.5px] p-3">
          <Menu
            className="cursor-pointer animate-fade-in opacity-0 delay-300 fill-mode-forwards"
            onClick={onShrink}
          />
        </div>
      </div>
      <div className="animate-fade-in opacity-0 delay-300 fill-mode-forwards flex flex-col h-full pt-6">
        <div className="flex-none">
          {/* Main Navigation with nested menus */}
          <div className="mb-4">
            {sidebarMenu.map((menu, key) => (
              <MenuItem
                size="min"
                {...menu}
                key={key}
                current={current}
                activePopup={activePopup}
                setActivePopup={setActivePopup}
              />
            ))}
          </div>
        </div>

        <div
          className="absolute bottom-0 left-0 right-0 border-t-[1.5px] border-gray-200 bg-[#FAFAFA]"
          ref={profileRef}>
          <div
            className="flex flex-col items-center gap-2 p-3 cursor-pointer hover:bg-gray-100 transition-colors"
            onClick={onSignOut}>
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-semibold text-sm">
              {user?.name ? user.name.charAt(0) : 'U'}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-container::-webkit-scrollbar {
          width: 4px;
        }
        .scrollbar-container::-webkit-scrollbar-track {
          background: transparent;
        }
        .scrollbar-container::-webkit-scrollbar-thumb {
          background-color: rgba(0, 0, 0, 0.1);
          border-radius: 10px;
        }
        .scrollbar-container::-webkit-scrollbar-thumb:hover {
          background-color: rgba(0, 0, 0, 0.2);
        }
      `}</style>
    </div>
  );
};

export { MinMenu };
