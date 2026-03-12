import { NextResponse } from 'next/server';

const locales = ['es', 'en'];
const defaultLocale = 'es';

function getLocale(request) {
    const acceptLanguage = request.headers.get('accept-language') || '';
    const preferred = acceptLanguage.split(',').map((lang) => lang.split(';')[0].trim().substring(0, 2));
    return preferred.find((lang) => locales.includes(lang)) || defaultLocale;
}

export function middleware(request) {
    const { pathname } = request.nextUrl;

    const pathnameHasLocale = locales.some(
        (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
    );

    if (pathnameHasLocale) return;

    const locale = getLocale(request);
    request.nextUrl.pathname = `/${locale}${pathname}`;
    return NextResponse.redirect(request.nextUrl);
}

export const config = {
    matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
