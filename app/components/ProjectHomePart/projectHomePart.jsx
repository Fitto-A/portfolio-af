import React from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import Image from 'next/image';
import CustomButton from '../CustomButton/customButton';

export default function ProjectHomePart({ data, reverse }) {
    const { title, image1, image2, subtitle, description, technologies } = data;

    return (
        <>
            {data && (
                <section className="flex flex-col justify-between h-full pt-8">
                    <article className="flex flex-col w-full h-1/6 ">
                        <div
                            className={`flex flex-col h-4/5 w-full justify-between relative ${
                                reverse ? ' text-start items-start pl-4' : ' items-end text-end pr-4'
                            }`}
                        >
                            <div className="flex flex-row space-x-4">
                                <CustomButton>About</CustomButton>
                                <CustomButton>Otros Proyectos</CustomButton>
                            </div>
                        </div>
                    </article>
                    <article className="flex flex-col w-full items-end ">
                        <motion.div
                            animate={{ x: 0 }}
                            initial={false}
                            className={`flex flex-col w-full text-black-100 2xl:mb-10 xl:mb-4 md:mb-4 sm:mb-4 ${
                                reverse ? ' text-end' : ' text-start '
                            }`}
                        >
                            <div className="flex flex-col px-8">
                                <h2 className="text-5xl font-semibold text-orange">{title}</h2>
                                <h2 className="text-xl text-green/60 ">{subtitle}</h2>
                            </div>
                            <p className="text-base mt-2 px-8 mb-6">{description}</p>
                        </motion.div>
                        <div className={`flex items-center w-full ${reverse ? 'flex-row-reverse ' : 'flex-row'} `}>
                            <Image
                                src={image2}
                                height={350}
                                alt=""
                                className={`flex bottom-0 drop-shadow-2xl ${
                                    reverse ? ' rounded-tl-lg' : ' rounded-tr-lg'
                                } `}
                            />

                            <div
                                className={`flex flex-col w-full ${reverse ? 'items-end pl-4' : 'items-start pr-4'}  `}
                            >
                                <div className="pb-2  w-full">
                                    {technologies.map((tec) => {
                                        return (
                                            <div
                                                key={tec}
                                                className={`py-1 flex flex-col w-full relative ${
                                                    reverse ? ' items-start' : ' pl-6 items-end '
                                                } `}
                                            >
                                                <div className="mb-2 text-green py-1 px-3 border border-green rounded-full uppercase text-sm">
                                                    {tec}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                                <div
                                    className={`pb-2 pt-4 flex relative w-full ${
                                        reverse ? ' justify-start' : ' pl-6 justify-end'
                                    }`}
                                >
                                    <CustomButton>Ver más detalles</CustomButton>
                                </div>
                            </div>
                            {/* <Image src={image2} height={300} alt="" className="flex bottom-0 rounded-tl-lg" /> */}
                            {/* <div className="flex flex-col justify-between items-start mb-4">
                                <div className="">
                                    <ul className="text-black ">
                                        <li>React</li>
                                        <li>Material Ui</li>
                                        <li>C#</li>
                                        <li>SQL</li>
                                        <li>Reporting Services</li>
                                    </ul>
                                </div>
                                <button className="py-2 px-4 bg-green rounded uppercase" type="button">
                                    Ver más
                                </button>
                            </div> */}
                        </div>
                    </article>
                </section>
            )}
        </>
    );
}
