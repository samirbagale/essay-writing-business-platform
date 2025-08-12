import { USER_LOGIN_FORM } from '@/constants/forms';
import { useFormContext } from 'react-hook-form';
import FormGenerator from '../form-generator';

const LoginForm = (props) => {
  const {
    register,
    formState: { errors },
  } = useFormContext();
  return (
    <>
      <h2 className="w-full text-gravel text-center md:text-4xl font-bold">
        Sign In
      </h2>
      <p className="w-full text-iridium text-center md:text-sm">
        Welcome! Sign in to your account
      </p>
      {USER_LOGIN_FORM.map((field) => (
        <FormGenerator
          key={field.id}
          {...field}
          errors={errors}
          register={register}
          name={field.name}
        />
      ))}
    </>
  );
};

export default LoginForm;
