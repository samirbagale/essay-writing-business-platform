import useSideBar from '@/context/use-sidebar';
import { cn } from 'lib/utils';
import MaxMenu from './maximized-menu';
import { MinMenu } from './minimized-menu';

const SideBar = ({ isLoading }) => {
  const { expand, onExpand, page, sidebarMenu, currentRole, onSignOut } =
    useSideBar();

  return (
    <div
      className={cn(
        'bg-[#FAFAFA] dark:bg-neutral-950 h-full w-[280px] fill-mode-forwards  fixed md:relative pt-5 border-r border-gray-200',
        expand == undefined && '',
        expand == true
          ? 'animate-open-sidebar'
          : expand == false && 'animate-close-sidebar'
      )}>
      {expand ? (
        <MaxMenu
          isLoading={isLoading}
          current={page}
          onExpand={onExpand}
          sidebarMenu={sidebarMenu}
          currentRole={currentRole}
          onSignOut={onSignOut}
        />
      ) : (
        <MinMenu
          isLoading={isLoading}
          onShrink={onExpand}
          current={page}
          sidebarMenu={sidebarMenu}
          onSignOut={onSignOut}
        />
      )}
    </div>
  );
};

export default SideBar;
