import { AppProps } from 'next/app';
import '../styles/globals.css';
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { I18nProvider } from '../lib/i18n';

function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();

  useEffect(() => {
    // Handle any side effects or global state management here
  }, [router]);

  return (
    <I18nProvider>
      <Component {...pageProps} />
    </I18nProvider>
  );
}

export default MyApp;