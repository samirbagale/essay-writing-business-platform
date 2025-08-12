import { getPageTitle } from '@/constants/page-titles';
import Head from 'next/head';
import { useRouter } from 'next/router';

const PageHead = ({ title, description, customTitle }) => {
  const router = useRouter();

  // Use custom title if provided, otherwise generate from pathname
  const pageTitle = customTitle || title || getPageTitle(router.pathname);

  // Default description
  const defaultDescription =
    description ||
    'EssayWritingBusiness - essay writing business platform. Write essays for your business.';

  return (
    <Head>
      <title>{pageTitle}</title>
      <meta name="description" content={defaultDescription} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="icon" href="/favicon.ico" />
    </Head>
  );
};

export default PageHead;
