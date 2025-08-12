import { useLoginMutation } from '@/app/endpoints/auth';
import { login as loginAction } from '@/app/slices/authSlice';
import { useToast } from '@/components/ui/use-toast';
import { yupResolver } from '@hookform/resolvers/yup';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { loginSchema } from '../../validations/login-validation';

export const useSignInForm = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();
  const methods = useForm({
    resolver: yupResolver(loginSchema),
  }); 

  const [login, { isLoading, error }] = useLoginMutation();

  const onHandleSubmit = methods.handleSubmit(async (values) => {
    const { email, password, remember_me } = values;

    try {
      // check if "Remember Me" is selected
      if (remember_me) {
        localStorage.setItem('remember_me', true);
        localStorage.setItem('username', email);
        localStorage.setItem('pwd', password);
      } else {
        // clear stored data if "Remember Me" is not selected
        localStorage.removeItem('remember_me');
        localStorage.removeItem('username');
        localStorage.removeItem('pwd');
      }
      setLoading(true);

      

      let res = await login({ data: { email, password } }).unwrap();

      dispatch(loginAction(res?.data));

      // Handle Organization
      if (res?.data?.organizationId) {
        const organizationId = res?.data?.organizationId;

        console.log(
          'Login successful, setting organizationId:',
          organizationId
        );

        // Store organization data in localStorage
        localStorage.setItem('organizationId', organizationId);
      } else {
        console.warn('No organizationId returned in login response');
      }
      setTimeout(() => {
        router.push('/');
      }, 10);

      toast({
        variant: 'success',
        title: 'Success',
        description: 'Welcome back!',
      });
    } catch (error) {
      console.log(error);
      toast({
        variant: 'destructive',

        title: 'Error',
        description:
          error?.error_message ?? 'Email/Password is incorrect try again',
      });
    } finally {
      setLoading(false);
    }
  });

  return {
    methods,
    onHandleSubmit,
    loading,
  };
};
