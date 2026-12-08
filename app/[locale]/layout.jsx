import './globals.css';
import { Inter, Tajawal } from 'next/font/google';
import { NextIntlClientProvider, useMessages } from 'next-intl';
import { getTranslations, unstable_setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import LanguageSwitcher from './components/LanguageSwitcher/LanguageSwitcher';

const inter = Inter({ subsets: ['latin'] });
const tajawal = Tajawal({ subsets: ['latin'], weight: ['400', '500', '700', '800'] });

const locales = ['es', 'en'];

export function generateStaticParams() {
    return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params: { locale } }) {
    const t = await getTranslations({ locale, namespace: 'metadata' });
    return {
        title: t('title'),
        description: t('description'),
    };
}

export default function RootLayout({ children, params: { locale } }) {
    if (!locales.includes(locale)) notFound();

    unstable_setRequestLocale(locale);
    const messages = useMessages();

    return (
        <html lang={locale} className="motion-safe:scroll-smooth">
            <body className={`${tajawal.className} ${inter.className}`}>
                <NextIntlClientProvider locale={locale} messages={messages}>
                    <LanguageSwitcher />
                    {children}
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
