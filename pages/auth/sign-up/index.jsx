import PageHead from '@/components/page-head';
import ButtonHandler from 'components/forms/sign-up/button-handlers';
import SignUpFormProvider from 'components/forms/sign-up/form-provider';
import HighLightBar from 'components/forms/sign-up/highlight-bar';
import RegistrationFormStep from 'components/forms/sign-up/registration-step';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import Authenticator from '../../../lib/domain/authenticator';

const SignUp = (props) => {
  const isAuthenticated = Authenticator.isAuthenticated();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/');
    }
  }, [isAuthenticated]);

  return (
    <>
      <PageHead
        title="Sign Up - EssayWritingBusiness"
        description="Create your EssayWritingBusiness account and start building your essay writing business."
      />
      <div className="flex-1 py-36 md:px-16 w-full">
        <div className="flex flex-col h-full gap-3">
          <SignUpFormProvider>
            <div className="flex flex-col gap-3">
              <RegistrationFormStep />
              <ButtonHandler />
            </div>
            <HighLightBar />
          </SignUpFormProvider>
        </div>
      </div>
    </>
  );
};

export default SignUp;
