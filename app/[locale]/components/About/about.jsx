'use client';
import Image from 'next/image';
import React from 'react';
import { AboutData } from '@/data/data';
import { FiGithub } from 'react-icons/fi';
import { FaLinkedinIn } from 'react-icons/fa';
import CustomRoundedLink from '../CustomRoundedLink/CustomRoundedLink';
import { useTranslations } from 'next-intl';

export default function About() {
    const t = useTranslations('about');

    return (
        <section id="about" className="h-fit bg-gradient-about flex flex-row items-center py-12">
            <article className="flex md:flex-row flex-col w-full lg:space-x-20 space-x-0 items-center justify-center m-auto h-full p-20">
                <div className="flex flex-col space-y-2 relative">
                    <span className="flex lg:h-[200px] lg:w-[200px] h-[120px] w-[120px] m-auto rounded-full ">
                        <Image src={AboutData.avatar} height={200} className="rounded-full " alt="" />
                    </span>
                    <span className="flex flex-row space-x-2">
                        <div className="flex m-auto">
                            <CustomRoundedLink href="https://github.com/Fitto-A">
                                <FiGithub />
                            </CustomRoundedLink>
                        </div>
                        <div className="flex m-auto">
                            <CustomRoundedLink href="https://www.linkedin.com/in/agustin-fittipaldi/">
                                <FaLinkedinIn />
                            </CustomRoundedLink>
                        </div>
                    </span>
                </div>
                <p className="text-black-100 md:text-lg text-base whitespace-pre-line max-w-xl text-left ">
                    {t('description')}
                </p>
            </article>
        </section>
    );
}
