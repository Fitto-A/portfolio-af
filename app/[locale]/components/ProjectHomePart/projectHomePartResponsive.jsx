'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import CustomButton from '../CustomButton/customButton';
import { useTranslations } from 'next-intl';

export default function ProjectHomePartResponsive({ data, reverse }) {
    const { title, image1, image2, subtitle, description, technologies } = data;
    const t = useTranslations('ui');

    return (
        <>
            {data && (
                <div className={`${reverse ? 'flex flex-col' : 'flex flex-col-reverse'} h-full`}>
                    <section
                        className={
                            reverse ? 'flex flex-col-reverse w-full items-end' : 'flex flex-col w-full items-end '
                        }
                    >
                        <article className="flex flex-col w-full h-full">
                            <motion.div
                                animate={{ x: 0 }}
                                initial={false}
                                className={`flex flex-col w-full text-black-100 space-y-4 text-start `}
                            >
                                <div className="flex flex-col px-6">
                                    <h2 className="text-4xl font-semibold text-orange">{title}</h2>
                                    <h2 className="text-xl text-green ">{subtitle}</h2>
                                </div>
                                <p className="text-base px-6">{description}</p>
                            </motion.div>

                            <div className={` flex flex-row w-full px-6 py-6 space-x-2 relative justify-start `}>
                                {technologies.map((tec) => {
                                    return (
                                        <div
                                            key={tec}
                                            className=" text-green py-1 px-2 border border-green rounded-full text-xs uppercase"
                                        >
                                            {tec}
                                        </div>
                                    );
                                })}
                            </div>

                            <div
                                className={`pb-12 flex relative w-full px-6 justify-start ${
                                    reverse ? ' justify-start ' : 'justify-start'
                                }`}
                            >
                                <CustomButton>{t('viewDetails')}</CustomButton>
                            </div>
                        </article>

                        <div
                            className={`flex h-full w-full ${
                                reverse ? 'flex-row-reverse mb-12 items-start' : 'flex-row items-end'
                            } `}
                        >
                            <Image
                                src={image2}
                                height={400}
                                width={768}
                                alt=""
                                className="flex bottom-0"
                            />
                        </div>
                    </section>
                    <section
                        className={` flex flex-col w-full h-full px-6 py-6 ${
                            reverse ? ' justify-end' : 'justify-start'
                        }`}
                    >
                        <div className="flex flex-row justify-end space-x-4">
                            <CustomButton>{t('about')}</CustomButton>
                            <CustomButton>{t('projects')}</CustomButton>
                        </div>
                    </section>
                </div>
            )}
        </>
    );
}
