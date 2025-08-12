import { Loader } from '@/components/loader';
import { AuthContextProvider } from 'context/use-auth-context';
import { useSignInForm } from 'hooks/sign-in/use-sign-in';
import { FormProvider } from 'react-hook-form';

const SignInFormProvider = ({ children }) => { // creates  a variable siginformprovider and assigns it to the function 
// children is an object destructuring of the functions parameter 

  const { methods, onHandleSubmit, loading } = useSignInForm();
  // Destructures the values returned by the custom hook `useSignInForm()` and assigns them to the variables `methods`, `onHandleSubmit`, and `loading`
  return (
    <AuthContextProvider>
      <FormProvider {...methods}>
        <form onSubmit={onHandleSubmit} className="h-full">
          <div className="flex flex-col justify-between items-center gap-3 h-full">
            <Loader loading={loading}>{children}</Loader>
          </div>
        </form>
      </FormProvider>
    </AuthContextProvider>
  );
};

export default SignInFormProvider;
