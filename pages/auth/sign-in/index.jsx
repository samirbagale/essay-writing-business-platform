import PageHead from '@/components/page-head';
import SignInFormProvider from 'components/forms/sign-in/form-provider';
import LoginForm from 'components/forms/sign-in/login-form';
import { Button } from 'components/ui/button';

import { useRouter } from 'next/router';
import { useEffect } from 'react';
import Authenticator from '../../../lib/domain/authenticator';

const SignInPage = () => {
  const isAuthenticated = Authenticator.isAuthenticated();
  const router = useRouter();

  useEffect(() => {
    const clear = router?.query?.clear;
    if (clear) {
      try {
        Authenticator.logout(true);
      } catch {}
      // Remove query and avoid redirect loop
      router.replace('/auth/sign-in?noRedirect=1');
    }
  }, [router?.query?.clear]);

  // Removed auto-redirect to allow visiting sign-in even when already authenticated
  return (
    <>
      <PageHead
        title="Sign In - EssayWritingBusiness"
        description="Sign in to your EssayWritingBusiness account to access your dashboard and manage your essay writing business."
      />
      <div className="flex-1 py-36 md:px-16 w-full">
        <div className="flex justify-center flex-col h-full gap-3">
          <SignInFormProvider>
            <div className="!w-[384px] flex flex-col gap-3 !p-[24px]">
              <LoginForm />
              <div className="w-full flex flex-col gap-3 items-center mt-[12px]">
                <Button type="submit" variant="default" className="w-full">
                  Submit
                </Button>
                {/* <p>
                  Don't have an account?{' '}
                  <Link href="/auth/sign-up" className="font-bold">
                    Create one
                  </Link>
                </p> */}
              </div>
            </div>
          </SignInFormProvider>
        </div>
      </div>
    </>
  );
};

export default SignInPage;
