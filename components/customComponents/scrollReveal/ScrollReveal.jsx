'use client';
import React, { useEffect, useRef, useState } from 'react';
import { useMotionValueEvent, useScroll } from 'motion/react';
import { motion } from 'motion/react';
import { cn } from '@/app/lib/utils';
import Image from 'next/image';
import { Check, CircleDashed, CircleDotDashed, Disc2 } from 'lucide-react';
import { useTransform } from 'framer-motion';
import TechnologiesList from '@/app/[locale]/components/Projects/components/TechnologiesList';

export const ScrollReveal = ({ content, contentClassName, active, id }) => {
    const [activeCard, setActiveCard] = React.useState(0);
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        // uncomment line 22 and comment line 23 if you DONT want the overflow container and want to have it change on the entire page scroll
        // target: ref
        container: ref,
        offset: ['start start', 'end start'],
    });
    const cardLength = content.length;

    useMotionValueEvent(scrollYProgress, 'change', (latest) => {
        const cardsBreakpoints = content.map((_, index) => index / cardLength);
        const closestBreakpointIndex = cardsBreakpoints.reduce((acc, breakpoint, index) => {
            const distance = Math.abs(latest - breakpoint);
            if (distance < Math.abs(latest - cardsBreakpoints[acc])) {
                return index;
            }
            return acc;
        }, 0);
        setActiveCard(closestBreakpointIndex);
    });

    const backgroundColors = ['#0E121A', 'rgba(15, 46, 44, 0.726)', '#2C1116'];
    const linearGradients = [
        // 'linear-gradient(to bottom right, #0E121A, #0F2E2C)',
        'linear-gradient(to bottom right, #0E121A, rgba(15, 46, 44, 0.726))',
        'linear-gradient(to bottom right, rgba(15, 46, 44, 0.726), #2C1116)',
    ];

    const [backgroundGradient, setBackgroundGradient] = useState(linearGradients[0]);

    useEffect(() => {
        setBackgroundGradient(linearGradients[activeCard % linearGradients.length]);
    }, [activeCard]);

    //! Parallax Grid
    const translateDown = useTransform(scrollYProgress, [0, 1.3], [0, 2800]);
    const translateUp = useTransform(scrollYProgress, [1.3, 0], [2800, 0]);

    const combinedTranslate = useTransform(scrollYProgress, (latest) => {
        if (latest <= 0.5) return translateDown.get();
        return translateUp.get();
    });

    return (
        <motion.div
            animate={{
                backgroundColor: backgroundColors[activeCard % backgroundColors.length],
            }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="h-[30rem] overflow-y-auto overflow-x-hidden flex justify-center relative space-x-10 rounded-md py-10"
            ref={ref}
        >
            <div className="flex flex-col justify-between items-center space-y-32">
                {content.map((item, index) => (
                    <div className="flex flex-row justify-between space-x-12 w-full " key={item.title + index}>
                        <div className="w-full">
                            <div className="w-fit m-auto py-16">
                                <span className="flex flex-row space-x-1 ">
                                    {/* <CircleDashed className="mt-1.5 mr-3 text-green-500" size={24} /> */}
                                    {/* <CircleDotDashed className="mt-1.5 mr-3 text-green-500 " size={24} /> */}

                                    <motion.div
                                        style={{ y: combinedTranslate }}
                                        className={`${index === 0 ? 'flex' : 'hidden'}`}
                                    >
                                        <CircleDotDashed className="mt-1.5 mr-5 text-green-500 " size={24} />
                                    </motion.div>

                                    <span
                                        className={`${
                                            index === 0 ? 'ml-0' : 'pl-12'
                                        } text-transparent bg-clip-text bg-gradient-to-br from-green-500 from-[3%] to-black-100 to-35%`}
                                    >
                                        <h2 className=" text-2xl font-bold max-w-md mb-8 ">{item.title}</h2>
                                    </span>
                                </span>
                                {item.technologies && (
                                    <div className="flex flex-row space-x-2 pl-12 -mt-4 mb-8">
                                        <TechnologiesList key={index} technologies={item.technologies} />
                                    </div>
                                )}
                                <motion.div layoutId={`description-${active.description}-${id}`} className="-mt-4 pl-4">
                                    <p className="font-sans text-black-100 whitespace-pre-line text-sm max-w-md ml-[36px]">
                                        {item.content}
                                    </p>
                                </motion.div>
                            </div>
                        </div>
                        <motion.div
                            layoutId={`image-${active.title}-${id}`}
                            className="relative right-0 flex justify-end w-full min-h-[340px]"
                        >
                            <div className="relative right-0 flex justify-end w-full">
                                <Image
                                    src={item.image}
                                    alt={active.title}
                                    height={939}
                                    width={2500}
                                    className="flex bottom-0 object-contain "
                                />
                            </div>
                        </motion.div>
                    </div>
                ))}
                <div className="h-40" id="last-item" />
            </div>
        </motion.div>
    );
};
