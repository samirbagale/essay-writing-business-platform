import SettingsIcon from '@/icons/settings-icon';
import { useRouter } from 'next/router';
import { Card } from '../ui/card';
import BreadCrumb from './bread-crumb';

const InfoBar = ({ showIcons, id }) => {
  const router = useRouter();
  return (
    <div className="flex w-full justify-between items-center py-1 mb-8 ">
      <BreadCrumb />
      {showIcons && (
        <div className="flex gap-3 items-center">
          {showIcons?.includes('settings') && (
            <div>
              <Card
                className="rounded-xl flex gap-3 py-3 px-4 text-ghost"
                onClick={() => router.push(`/settings/${id}`)}>
                <SettingsIcon />
                {/* <Star></Star> */}
              </Card>
            </div>
          )}
          {/* <Avatar>
          <AvatarFallback className="bg-orange text-white">
            <Headphones />
          </AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar> */}
        </div>
      )}
    </div>
  );
};

export default InfoBar;
