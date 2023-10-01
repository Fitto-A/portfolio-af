import React from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import Image from 'next/image';
import CustomButton from '../CustomButton/customButton';

export default function ProjectHomePartResponsive({ data, reverse }) {
    const { title, image1, image2, subtitle, description, technologies } = data;

    return (
        <>
            {data && (
                <div className={`${reverse ? 'flex flex-col' : 'flex flex-col-reverse'} h-full`}>
                    <section
                        className={
                            reverse ? 'flex flex-col-reverse w-full items-end' : 'flex flex-col w-full items-end '
                        }
                    >
                        <motion.div
                            animate={{ x: 0 }}
                            initial={false}
                            className={` w-full text-black-100 2xl:mb-10 xl:mb-4 md:mb-4 sm:mb-4 ${
                                reverse ? ' text-end flex flex-col-reverse' : 'flex flex-col text-start '
                            }`}
                        >
                            <div className={`${reverse ? 'justify-end ' : 'justify-start '} flex flex-wrap w-full p-6`}>
                                {technologies.map((tec) => {
                                    return (
                                        <div
                                            key={tec}
                                            className={`py-1 flex  relative ${
                                                reverse ? ' items-start ml-6' : 'items-end mr-6 '
                                            } `}
                                        >
                                            <div className="mb-2 text-green py-1 px-3 border border-green rounded-full uppercase text-sm">
                                                {tec}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                            <div className="flex flex-col w-full h-full px-6 mb-6">
                                <div className="flex flex-col ">
                                    <h2 className="text-5xl font-semibold text-orange">{title}</h2>
                                    <h2 className="text-xl text-green/60 ">{subtitle}</h2>
                                </div>
                                <p className="text-base mt-2">{description}</p>
                            </div>
                        </motion.div>
                        <div
                            className={`flex  w-full ${
                                reverse ? 'flex-row-reverse mb-12 items-start' : 'flex-row items-end'
                            } `}
                        >
                            <Image
                                src={image2}
                                height={350}
                                alt=""
                                className={`flex bottom-0 drop-shadow-2xl ${
                                    reverse ? ' rounded-bl-lg' : ' rounded-tr-lg'
                                } `}
                            />

                            <div
                                className={`flex flex-col w-full ${reverse ? 'items-end pl-4' : 'items-start pr-4'}  `}
                            >
                                <div
                                    className={`flex relative w-full  ${
                                        reverse ? ' justify-start pt-6 pb-6' : 'justify-end pl-6 pb-6'
                                    }`}
                                >
                                    <CustomButton>Ver más</CustomButton>
                                </div>
                            </div>
                        </div>
                    </section>
                    <section className={`${reverse ? 'justify-end' : 'justify-start'} flex flex-col w-full h-full `}>
                        <div
                            className={`flex flex-col h-full w-full  relative ${
                                reverse
                                    ? 'justify-end text-start items-start pl-6 mb-6'
                                    : 'justify-start items-end text-end pr-6 mt-6'
                            }`}
                        >
                            <div>
                                <CustomButton>Más Proyectos</CustomButton>
                            </div>
                        </div>
                    </section>
                </div>
            )}
        </>
    );
}
