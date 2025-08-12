// import { onCompleteUserRegistration } from 'actions/auth';
import { useToast } from 'components/ui/use-toast';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

export const useSignUpForm = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const methods = useForm({});

  const onGenerateOTP = async (email, password, onNext) => {
    try {
      await signUp.create({
        emailAddress: email,
        password: password,
      });

      await signUp.prepareEmailAddressVerification({ strategy: 'email_code' });

      onNext((prev) => prev + 1);
    } catch (error) {
      toast({
        title: 'Error',
        description: error.errors[0].longMessage,
      });
    }
  };

  const onHandleSubmit = methods.handleSubmit(async (values) => {
    try {
      setLoading(true);
      const completeSignUp = await signUp.attemptEmailAddressVerification({
        code: values.otp,
      });

      if (completeSignUp.status !== 'complete') {
        return { message: 'Something went wrong!' };
      }

      if (completeSignUp.status == 'complete') {
        if (!signUp.createdUserId) return;

        const registered = {};
        // await onCompleteUserRegistration(
        //   values.fullname,
        //   signUp.createdUserId,
        //   values.type
        // );

        if (registered?.status == 200 && registered.user) {
          await setActive({
            session: completeSignUp.createdSessionId,
          });

          setLoading(false);
          router.push('/');
        }

        if (registered?.status == 400) {
          toast({
            title: 'Error',
            description: 'Something went wrong!',
          });
        }
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: error.errors?.[0].longMessage,
      });
    }
  });
  return {
    methods,
    onHandleSubmit,
    onGenerateOTP,
    loading,
  };
};
