'use client';

import { CircleDotDashed } from 'lucide-react';
import { useTranslations } from 'next-intl';
import React, { useRef, useCallback } from 'react';
import gsap from 'gsap';

function ContributionItem({ contribution }) {
    const itemRef = useRef(null);

    const handleMouseEnter = useCallback(() => {
        const el = itemRef.current;
        if (!el) return;
        const top = el.querySelector('.text-top');
        const bottom = el.querySelector('.text-bottom');

        gsap.killTweensOf([top, bottom]);
        gsap.to(top, {
            yPercent: -100,
            duration: 0.4,
            ease: 'power3.inOut',
        });
        gsap.to(bottom, {
            yPercent: -100,
            duration: 0.4,
            ease: 'power3.inOut',
        });
    }, []);

    const handleMouseLeave = useCallback(() => {
        const el = itemRef.current;
        if (!el) return;
        const top = el.querySelector('.text-top');
        const bottom = el.querySelector('.text-bottom');

        gsap.killTweensOf([top, bottom]);
        gsap.to(top, {
            yPercent: 0,
            duration: 0.4,
            ease: 'power3.inOut',
        });
        gsap.to(bottom, {
            yPercent: 0,
            duration: 0.4,
            ease: 'power3.inOut',
        });
    }, []);

    return (
        <li
            ref={itemRef}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="text-3xl font-bold text-black-100 uppercase flex flex-row items-center justify-start space-x-2 cursor-pointer"
        >
            <span>
                <CircleDotDashed className="w-6 h-6 mr-2" />
            </span>
            <div className="relative overflow-hidden">
                <span className="text-top block">
                    {contribution}
                </span>
                <span className="text-bottom block absolute top-full left-0">
                    {contribution}
                </span>
            </div>
        </li>
    );
}

export default function KeyContributions({ project, id }) {
    const t = useTranslations('ui');
    const { keyContributions } = project;

    return (
        <div className="flex flex-col items-center justify-center space-y-4 w-full m-auto">
            <h2 className="text-2xl font-bold">{t('keyContributions')}</h2>
            <ul className="flex flex-col items-start justify-start space-y-3">
                {keyContributions.map((contribution) => (
                    <ContributionItem
                        key={contribution}
                        contribution={contribution}
                    />
                ))}
            </ul>
        </div>
    );
}
