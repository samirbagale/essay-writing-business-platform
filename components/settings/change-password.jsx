import { useChangePassword } from '@/hooks/settings/use-settings';
import FormGenerator from '../forms/form-generator';
import { Loader } from '../loader';
import { Button } from '../ui/button';
import { Label } from '../ui/label';

const ChangePassword = (props) => {
  const { register, errors, onChangePassword, loading } = useChangePassword();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
      <div className="g:col-span-1">
        <Label className="font-semibold">{'Change Password'}</Label>
      </div>
      <form onSubmit={onChangePassword} className="lg:col-span-4">
        <div className="lg:w-[500px] pt-4 flex flex-col gap-3">
          <FormGenerator
            register={register}
            errors={errors}
            name="password"
            placeholder="New Password"
            type="text"
            inputType="input"
          />
          <FormGenerator
            register={register}
            errors={errors}
            name="confirmPassword"
            placeholder="Confirm Password"
            type="text"
            inputType="input"
          />
          <Button className="bg-primary text-gray-100 font-semibold">
            <Loader loading={loading}>Change Password</Loader>
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ChangePassword;
