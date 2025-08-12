import PageHead from '@/components/page-head';
import { useRouter } from 'next/router';
import { useEffect } from 'react';

export default function Custom404() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to homepage when a route is not found
    if (typeof window !== 'undefined') {
      router.replace('/');
    }
  }, [router]);

  return (
    <>
      <PageHead
        title="Page Not Found - EssayWritingBusiness"
        description="The page you're looking for doesn't exist. Redirecting to homepage..."
      />
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
        }}>
        <h1>Redirecting to homepage...</h1>
      </div>
    </>
  );
}
