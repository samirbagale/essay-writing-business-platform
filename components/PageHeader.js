import { globalTimezoneList } from '@/utils/timezoneData';
import { useRouter } from 'next/router';
import { useDispatch } from 'react-redux';

const MAX_COUNT = 1;
const TIMEZONE_PROPS = globalTimezoneList.map((tz, idx) => ({
  value: tz,
  label: tz,
  key: idx,
}));

import { BoxContainer } from '@/layouts/partials/Box';

const PageHeader = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  return (
    <BoxContainer
      className={`h-[72px] navbar fixed top-0 left-0 items-start bg-white border-b  ${
        windowSize?.width < 0 && '!px-[8px]'
      }`}></BoxContainer>
  );
};

export default PageHeader;
