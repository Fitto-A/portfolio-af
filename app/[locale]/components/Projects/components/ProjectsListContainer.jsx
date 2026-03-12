'use client';
import React from 'react';
import ProjectsList from './ProjectsList';
import { useTranslations } from 'next-intl';

export default function ProjectsListContainer() {
    const t = useTranslations('ui');

    return (
        <main className="bg-black-600 border border-black-200 p-12 overflow-x-hidden 2xl:max-w-[1400px] max-w-7xl m-auto ">
            <h1 className="text-black-300 text-2xl font-medium text-center w-full mb-8">{t('sectionTitle')}</h1>
            <ProjectsList />
        </main>
    );
}
