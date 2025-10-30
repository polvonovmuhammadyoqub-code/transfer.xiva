import React from 'react';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';

const Header: React.FC = () => {
    const { t } = useTranslation();

    return (
        <header className="header">
            <div className="logo">
                <Link href="/">
                    <h1>{t('common:appName')}</h1>
                </Link>
            </div>
            <nav>
                <ul>
                    <li>
                        <Link href="/listings">{t('common:listings')}</Link>
                    </li>
                    <li>
                        <Link href="/about">{t('common:about')}</Link>
                    </li>
                    <li>
                        <Link href="/contact">{t('common:contact')}</Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;