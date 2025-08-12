import { activePage } from '@/app/slices/activePageSlice';
import Router, { useRouter } from 'next/router';
import { useDispatch, useSelector } from 'react-redux';

function RoleBasedRoute({ Component, pageProps }) {
  const dispatch = useDispatch();
  const userRole = useSelector((state) => state.auth.user.role);
  let allowed = true;
  const router = useRouter();
  const basePathName = router.pathname?.split('/')[0];
  if (basePathName === '/admin' && userRole !== 'admin') {
    allowed = false;
  }
  if (basePathName === '/preparer' && userRole !== 'data_entry') {
    allowed = false;
  }
  if (basePathName === '/super-admin' && userRole !== 'super-admin') {
    allowed = false;
  }
  if (basePathName === '/super-user' && userRole !== 'super-user') {
    allowed = false;
  }
  if (basePathName === '/owner' && userRole !== 'owner') {
    allowed = false;
  }

  if (!allowed) {
    dispatch(activePage({ activePage: 'Home' }));
    Router.push('/');
  }
  return <Component {...pageProps} />;
}

export default RoleBasedRoute;
