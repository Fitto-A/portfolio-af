'use client';
import React, { useRef } from 'react';
import '@/app/globals.css';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import LogoImage from '../../assets/Logo-af-green-01.svg';
import { PiArrowLeftThin, PiArrowRightThin } from 'react-icons/pi';
import ProjectHomePart from './ProjectHomePart/projectHomePart';
import { HomeProjects as data } from '@/data/data';

export default function AnimateBg() {
    const x = useMotionValue(0);
    const xInput = [-500, -200, 0, 200, 500];
    const opacityLeft = useTransform(x, xInput, ['1', '0', '0', '0', '0']);
    const opacityCenter = useTransform(x, xInput, ['0', '0', '1', '0', '0']);
    const opacityRight = useTransform(x, xInput, ['0', '0', '0', '0', '1']);

    return (
        <>
            <motion.div className="h-screen w-screen grid grid-cols-3 gap-0 bg-black">
                <motion.div
                    style={{ opacity: opacityLeft }}
                    className="bg-black-300 h-screen z-20 flex flex-col justify-between gap-0  pt-8 relative"
                >
                    {data && <ProjectHomePart data={data[0]} reverse={false} />}
                </motion.div>
                <motion.div
                    style={{ opacity: opacityCenter }}
                    className="bg-black h-screen z-20 grid grid-rows-3 gap-0"
                >
                    <div className="flex w-3/4 items-center m-auto justify-between"></div>
                    <div className="flex w-3/4 items-center m-auto h-full -mt-8 justify-between">
                        <PiArrowLeftThin className="text-7xl text-black-300" />
                        {/* <h5 className="text-black-300 text-xl font-light">PROYECTOS</h5> */}
                        <PiArrowRightThin className="text-7xl text-black-300" />
                    </div>
                    <div className="w-full flex flex-col justify-center items-center">
                        <h1 className="text-5xl font-bold text-green mb-4">Agustin Fittipaldi</h1>
                        <h2 className="text-3xl text-black-300 center font-sans">Desarrollo web Full Stack</h2>
                    </div>
                </motion.div>
                <motion.div
                    style={{ opacity: opacityRight }}
                    className="bg-black-300 h-screen z-20 flex flex-col justify-between gap-0  pt-8 relative "
                >
                    {data && <ProjectHomePart data={data[1]} reverse={true} />}
                </motion.div>
            </motion.div>
            <motion.div
                className="h-48 w-48 -mt-28 bg-transparent flex rounded-md absolut cursor-pointer m-auto z-50 absolute"
                drag
                style={{ x }}
                // dragDirectionLock={false}
                dragConstraints={{
                    top: -100,
                    left: -500,
                    right: 500,
                    bottom: 100,
                }}
            >
                {/* // ! LOGO */}
                <LogoImage className="opacity-40 hover:opacity-100 " />
                {/* <Image src={LogoImage} width={500} alt="Logo AF" /> */}
            </motion.div>
        </>
    );
}
