import React from 'react';
import Head from 'next/head';
import { useTranslation } from 'react-i18next';
import TransferCard from '../components/TransferCard';

const HomePage = () => {
  const { t } = useTranslation();

  return (
    <div>
      <Head>
        <title>{t('home.title')}</title>
        <meta name="description" content={t('home.description')} />
      </Head>
      <header>
        <h1>{t('home.welcome')}</h1>
        <input type="text" placeholder={t('home.searchPlaceholder')} />
      </header>
      <main>
        <h2>{t('home.featuredTransfers')}</h2>
        <div className="transfer-list">
          {/* Sample data for featured transfers */}
          {[1, 2, 3].map((id) => (
            <TransferCard key={id} id={id} />
          ))}
        </div>
      </main>
      <footer>
        <p>{t('home.footerText')}</p>
      </footer>
    </div>
  );
};

export default HomePage;