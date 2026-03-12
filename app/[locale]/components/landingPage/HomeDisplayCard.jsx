'use client';
import React, { useRef } from 'react';
import CustomButton from '../CustomButton/customButton';
import Image from 'next/image';
import { GlowingEffect } from '@/components/customComponents/GlowingEffect';
import { useTranslations } from 'next-intl';

export default function HomeDisplayCard({ data, reverse = false }) {
    const textRef = useRef(null);
    const cardRef = useRef(null);
    const t = useTranslations('ui');

    const { title, image1, image2, subtitle, description, technologiesAbbreviated, role } = data;

    return (
        <div className="2xl:p-12 p-6 h-full">
            {data && (
                <div className={`flex flex-col 2xl:flex-col h-full gap-6 ${reverse ? '2xl:flex-row-reverse' : ''}`}>
                    <div className="flex flex-col justify-between 2xl:w-full">
                        <div className={`flex flex-row space-x-8 ${reverse ? 'justify-end' : 'justify-start'}`}>
                            <CustomButton>{t('about')}</CustomButton>
                            <CustomButton>{t('projects')}</CustomButton>
                        </div>
                    </div>
                    <section
                        className={`flex flex-col ${reverse ? 'items-end' : 'items-start'} items-start justify-between h-full mt-6 w-full`}
                    >
                        <div
                            className={`2xl:w-full flex-1 flex items-center justify-center ${reverse ? '2xl:justify-end' : '2xl:justify-start'} overflow-hidden rounded-lg`}
                        >
                            <Image
                                src={image1}
                                alt="Landing 1"
                                className="max-h-[200px] 2xl:max-h-[45vh] w-auto h-auto object-contain"
                            />
                        </div>
                        <div className="flex flex-col items-start justify-center">
                            <span className="flex flex-row justify-between items-end mb-2 pl-12 2xl:mb-2 2xl:mt-3 w-full">
                                <h2
                                    className={`text-[28px] 2xl:text-[45px] leading-tight text-green font-semibold ${
                                        reverse ? '2xl:text-aaaaaaa' : '2xl:text-left'
                                    }`}
                                >
                                    {title}
                                </h2>
                                <div className="flex flex-row space-x-2 justify-end pr-6">
                                    {technologiesAbbreviated.map((tec, index) => {
                                        return (
                                            <span key={tec} className="flex flex-row items-center space-x-1">
                                                <div className=" text-green py-1 rounded-full text-xs uppercase">
                                                    {tec}
                                                </div>
                                                {index !== technologiesAbbreviated.length - 1 && (
                                                    <span className="text-green text-xl">•</span>
                                                )}
                                            </span>
                                        );
                                    })}
                                </div>
                            </span>
                            <div ref={cardRef} className="relative rounded-xl border p-4 2xl:py-6 2xl:px-12">
                                <GlowingEffect
                                    spread={40}
                                    glow={true}
                                    disabled={false}
                                    proximity={64}
                                    inactiveZone={0.01}
                                    useBoxShadow={false}
                                    useBothEffects={true}
                                />
                                <div className="relative flex flex-col gap-2 2xl:gap-1 overflow-hidden backdrop-blur-sm">
                                    <h3
                                        className={`text-base 2xl:text-lg text-green font-medium text-center ${
                                            reverse ? '2xl:text-left' : '2xl:text-left'
                                        }`}
                                    >
                                        {subtitle}
                                    </h3>
                                    <p
                                        className={`text-xs 2xl:text-sm text-black-100 whitespace-pre-line leading-relaxed text-center ${
                                            reverse ? '2xl:text-left' : '2xl:text-left'
                                        }`}
                                    >
                                        {description}
                                    </p>
                                    {role && (
                                        <p className="text-xs 2xl:text-sm text-green whitespace-pre-line leading-relaxed text-center ">
                                            {role}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            )}
        </div>
    );
}
