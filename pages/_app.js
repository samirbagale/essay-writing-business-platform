import { store } from '@/app/store';

import '@/styles/globals.css';

import { FontLoader } from '@/components/font-loader';
import { Toaster } from '@/components/ui/toaster';
import Authenticator from '@/lib/domain/authenticator';
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { Provider } from 'react-redux';
import Layout from './main-layout';

function MyApp({ Component, pageProps }) {
  // const router = useRouter();
  // const isAuthenticated = Authenticator.isAuthenticated();

  // useEffect(() => {
  //   if (!isAuthenticated) {
  //     router.push('/auth/sign-in');
  //   }
  // }, [isAuthenticated, router.pathname]);

  return (
    <Provider store={store}>
      <Layout>
        <FontLoader />
        <Component {...pageProps} />
        <Toaster />
      </Layout>
    </Provider>
  );
}

export default MyApp;
