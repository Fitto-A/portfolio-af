'use client';
import { useLocale } from 'next-intl';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect } from 'react';

const LOCALES = ['es', 'en'];

export default function LanguageSwitcher() {
    const locale = useLocale();
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        const saved = localStorage.getItem('preferred-language');
        if (saved && saved !== locale && LOCALES.includes(saved)) {
            handleLanguageChange(saved);
        }
    }, []);

    const handleLanguageChange = (newLocale) => {
        localStorage.setItem('preferred-language', newLocale);
        const segments = pathname.split('/');
        segments[1] = newLocale;
        router.push(segments.join('/'));
    };

    const nextLocale = locale === 'es' ? 'en' : 'es';

    return (
        <button
            onClick={() => handleLanguageChange(nextLocale)}
            className="fixed top-6 right-6 z-[200] flex items-center gap-2 px-3 py-1.5 rounded-full border border-black-300 bg-black-600/80 backdrop-blur-md text-sm font-medium text-black-100 hover:text-green hover:border-green transition-all duration-300"
        >
            <span className={locale === 'es' ? 'text-green' : 'text-black-300'}>ES</span>
            <span className="text-black-300">/</span>
            <span className={locale === 'en' ? 'text-green' : 'text-black-300'}>EN</span>
        </button>
    );
}
