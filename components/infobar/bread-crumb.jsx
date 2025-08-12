import useSideBar from '@/context/use-sidebar';
// import { Loader } from '../loader';
// import { Switch } from '../ui/switch';

const BreadCrumb = (props) => {
  const {
    chatRoom,
    expand,
    loading,
    onActivateRealtime,
    onExpand,
    page,
    onSignOut,
    realtime,
  } = useSideBar();

  return (
    <div className="flex flex-col pt-8">
      <div className="flex gap-5 items-center">
        <h2 className="text-2xl font-bold capitalize">
          {page?.replace('leads', 'Lead Generation')}
        </h2>
        {/* {page === 'conversation' && chatRoom && (
          <Loader loading={loading} className="p-0 inline">
            <Switch
              defaultChecked={realtime}
              onClick={(e) => onActivateRealtime(e)}
              className="data-[state=checked]:bg-orange data-[state=unchecked]:bg-peach"
            />
          </Loader>
        )} */}
      </div>
      <p className="text-gray-500 pt-2 text-sm">
        {page == 'settings'
          ? 'Manage your widget settings, preferences and installations'
          : page == 'dashboard'
          ? ''
          : page == 'leads'
          ? 'Find all of the visitor who have been converted to leads'
          : page == 'widgets'
          ? 'Find real-time  online users. Click on a visitor to see their chat history'
          : 'Modify domain settings, change chatbot options, enter sales questions and train your bot to do what you want it to.'}
      </p>
    </div>
  );
};

export default BreadCrumb;
