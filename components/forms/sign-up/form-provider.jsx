import { Loader } from '@/components/loader';
import { useSignUpForm } from '@/hooks/sign-up/use-sign-up';
import { AuthContextProvider } from 'context/use-auth-context';
import { FormProvider } from 'react-hook-form';

const SignUpFormProvider = ({ children }) => {
  const { methods, onHandleSubmit, loading } = useSignUpForm();

  return (
    <AuthContextProvider>
      <FormProvider {...methods}>
        <form onSubmit={onHandleSubmit} className="h-full">
          <div className="flex flex-col justify-between gap-3 h-full">
            <Loader loading={loading}>{children}</Loader>
          </div>
        </form>
      </FormProvider>
    </AuthContextProvider>
  );
};

export default SignUpFormProvider;
