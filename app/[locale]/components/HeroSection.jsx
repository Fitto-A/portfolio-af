'use client';
import React from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { FiDownload, FiGithub, FiMail } from 'react-icons/fi';
import { FaLinkedinIn } from 'react-icons/fa';
import LogoImage from '@/assets/monogramaAF2.svg';
import { ContactData, CvFiles, HeroStack } from '@/data/data';
import HeroShowcase from './Hero/HeroShowcase';
import CustomRoundedLink from './CustomRoundedLink/CustomRoundedLink';
import './CustomButton/customButton.scss';

// Mismo estilo que el botón 'Ver más' de las tarjetas de proyectos.
const cardButton = 'form-btn animacion-btn p-2 text-xs rounded';
// Los dos botones principales usan el mismo estilo, un poco más grandes.
const actionButton = 'form-btn animacion-btn items-center gap-2 rounded px-5 py-2.5';
const secondaryButton = `${actionButton} form-btn--muted`;
const contactLink = 'inline-flex items-center gap-2 py-1 text-black-100 transition-colors hover:text-green';

export default function HeroSection() {
    const t = useTranslations('hero');
    const locale = useLocale();
    const cvUrl = CvFiles[locale];

    return (
        <header className="bg-gradient flex min-h-screen w-full flex-col px-6 sm:px-10 lg:px-16">
            <nav className="mx-auto flex w-full max-w-7xl min-[1440px]:max-w-[96rem] items-center gap-3 py-6 pr-24 sm:gap-4">
                <LogoImage className="h-9 w-10 shrink-0" aria-hidden="true" />
                <a href="#projects" className={cardButton}>
                    {t('navProjects')}
                </a>
                <a href="#about" className={cardButton}>
                    {t('navAbout')}
                </a>
            </nav>

            <div className="mx-auto grid w-full max-w-7xl min-[1440px]:max-w-[96rem] min-[1440px]:grid-cols-[2fr_3fr] flex-1 content-center items-center gap-12 py-8 lg:grid-cols-[5fr_6fr] lg:gap-16">
                <div className="flex min-w-0 flex-col items-start">
                    <h1 className="text-4xl font-extrabold leading-tight text-green sm:text-5xl xl:text-6xl">
                        {t('title')}
                    </h1>
                    <p className="mt-2 text-2xl font-medium text-white sm:text-3xl">{t('subtitle')}</p>
                    <p className="mt-6 max-w-lg text-lg leading-relaxed text-black-100">{t('description')}</p>

                    <ul aria-label={t('stackLabel')} className="mt-6 flex flex-wrap gap-2">
                        {HeroStack.map((technology) => (
                            <li
                                key={technology}
                                className="rounded-md bg-black-450 px-3 py-1 text-sm text-black-100"
                            >
                                {technology}
                            </li>
                        ))}
                    </ul>

                    <div className="mt-8 flex flex-wrap gap-3">
                        <a href="#projects" className={actionButton}>
                            {t('viewProjects')}
                        </a>
                        {cvUrl ? (
                            <a href={cvUrl} download className={secondaryButton}>
                                <FiDownload aria-hidden="true" />
                                {t('downloadCv')}
                            </a>
                        ) : (
                            <button type="button" aria-disabled="true" title={t('cvSoon')} className={secondaryButton}>
                                <FiDownload aria-hidden="true" />
                                {t('downloadCv')}
                            </button>
                        )}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4 text-sm">
                        <div className="flex items-center gap-3">
                            <CustomRoundedLink className="animation-btn animation-btn--sm" href={ContactData.github} aria-label="GitHub">
                                <FiGithub aria-hidden="true" />
                            </CustomRoundedLink>
                            <CustomRoundedLink className="animation-btn animation-btn--sm" href={ContactData.linkedin} aria-label="LinkedIn">
                                <FaLinkedinIn aria-hidden="true" />
                            </CustomRoundedLink>
                        </div>
                        <a href={`mailto:${ContactData.email}`} className={contactLink}>
                            <FiMail aria-hidden="true" />
                            {ContactData.email}
                        </a>
                    </div>
                </div>

                {/* El tope por alto evita que la captura grande empuje el recorrido fuera de la pantalla. */}
                <div className="w-full min-w-0 justify-self-end min-[1440px]:max-w-[calc((100vh-19rem)*1.6)]">
                    <HeroShowcase />
                </div>
            </div>
        </header>
    );
}
