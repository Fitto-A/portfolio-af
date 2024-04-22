import Image from 'next/image';
import React from 'react';
import { AboutData } from '@/data/data';
import { FiGithub } from 'react-icons/fi';
import { FaLinkedinIn } from 'react-icons/fa';
import CustomRoundedLink from '../CustomRoundedLink/CustomRoundedLink';

export default function About() {
    return (
        <section className="h-96 bg-black-400 flex flex-row items-center">
            <article className="flex flex-row w-full space-x-12 items-center justify-center m-auto">
                <div className="flex flex-col space-y-2">
                    <span className="flex h-[200px] w-[200px] m-auto">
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
                <p className="text-black-100 text-lg whitespace-pre-line max-w-xl text-left">{AboutData.description}</p>
            </article>
        </section>
    );
}
