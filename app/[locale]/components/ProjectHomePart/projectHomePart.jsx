'use client';
import React from 'react';
import { motion } from 'framer-motion';
import CustomButton from '../CustomButton/customButton';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

export default function ProjectHomePart({ data, reverse }) {
    const { title, image1, image2, subtitle, description, technologies } = data;
    const t = useTranslations('ui');

    return (
        <>
            {data && (
                <section className="flex flex-col justify-between h-full pt-8">
                    <article className="flex flex-col w-full h-1/6 ">
                        <div
                            className={`flex flex-col h-4/5 w-full justify-between relative px-8 ${
                                reverse ? ' text-start items-start ' : ' items-end text-end '
                            }`}
                        >
                            <div className="flex flex-row space-x-4">
                                <CustomButton>{t('about')}</CustomButton>
                                <CustomButton>{t('projects')}</CustomButton>
                            </div>
                        </div>
                    </article>
                    <article className="flex flex-col w-full items-end ">
                        <motion.div
                            animate={{ x: 0 }}
                            initial={false}
                            className={`flex flex-col w-full text-black-100 space-y-4  ${
                                reverse ? ' text-end' : ' text-start '
                            }`}
                        >
                            <div className="flex flex-col px-8">
                                <h2 className="text-4xl font-semibold text-orange">{title}</h2>
                                <h2 className="text-xl text-green ">{subtitle}</h2>
                            </div>
                            <p className="text-base px-8">{description}</p>
                        </motion.div>

                        <div
                            className={` flex flex-row w-full lg:px-8 py-6 space-x-2 relative ${
                                reverse ? 'justify-end' : 'justify-start'
                            } `}
                        >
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
                            className={`pb-6 flex relative w-full px-8  ${reverse ? ' justify-end' : 'justify-start'}`}
                        >
                            <CustomButton>{t('viewDetails')}</CustomButton>
                        </div>
                        <div
                            className={`flex items-center w-full h-full ${reverse ? 'flex-row-reverse ' : 'flex-row'} `}
                        >
                            <Image
                                src={image2}
                                height={400}
                                width={768}
                                alt=""
                                className="flex bottom-0"
                            />
                        </div>
                    </article>
                </section>
            )}
        </>
    );
}
