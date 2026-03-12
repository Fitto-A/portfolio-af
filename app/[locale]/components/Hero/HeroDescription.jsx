'use client';
import React from 'react';
import { SlArrowDown, SlArrowLeft, SlArrowRight } from 'react-icons/sl';
import { useTranslations } from 'next-intl';

export default function HeroDescription({ onArrowLeft, onArrowRight }) {
    const t = useTranslations('hero');

    return (
        <div className="h-full relative grid grid-rows-5 gap-0">
            <div className="row-start-2 flex w-[100%] lg:w-full items-center m-auto h-full rotate-90 lg:rotate-0 -mt-[23rem] lg:-mt-0 justify-between">
                <div className="h-full flex items-end lg:items-center cursor-pointer" onClick={onArrowLeft}>
                    <SlArrowLeft
                        className={`h-10 w-10 font-thin transition-colors duration-500 text-black-300 hover:text-orange`}
                    />
                </div>
                <div className="h-full flex items-start lg:items-center cursor-pointer" onClick={onArrowRight}>
                    <SlArrowRight
                        className={`h-10 w-10 font-thin transition-colors duration-500 text-black-300 hover:text-orange`}
                    />
                </div>
            </div>
            <div className="row-start-4 gap-10 w-full flex flex-col absolute lg:relative justify-center items-center mt-10 b-black-200">
                <div className="w-full flex flex-col items-center space-y-0">
                    <h1 className="lg:text-5xl text-3xl font-bold text-green">{t('title')}</h1>
                    <h2 className="text-4xl text-black-300 center font-sans">{t('subtitle')}</h2>
                </div>
                <div>
                    <p className="text-black-100 text-lg whitespace-pre-line max-w-md text-center text-pretty leading-tight">
                        {t('description')}
                    </p>
                </div>
            </div>
            <span className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-pulse">
                <SlArrowDown className="h-10 w-10 text-green-500" />
            </span>
        </div>
    );
}
