'use client';
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import '@/app/globals.css';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import LogoImage from '../../assets/monogramaAF2.svg';
import { PiArrowLeftThin, PiArrowRightThin } from 'react-icons/pi';
import { SlArrowDown } from 'react-icons/sl';
import { IoIosArrowDown } from 'react-icons/io';
import ProjectHomePart from './ProjectHomePart/projectHomePart';
import { HomeProjects as data } from '@/data/data';
import ProjectHomePartResponsive from './ProjectHomePart/projectHomePartResponsive';
import { PiHandGrabbing } from 'react-icons/pi';
import LeftCard from './landingPage/LeftCard';

// Check windows size on page load
function useWindowSize() {
    const [size, setSize] = useState([0, 0]);

    useLayoutEffect(() => {
        function updateSize() {
            setSize([window.innerWidth, window.innerHeight]);
        }
        window.addEventListener('resize', updateSize);
        updateSize();
        return () => window.removeEventListener('resize', updateSize);
    }, []);
    return size;
}

export default function AnimateBg() {
    const [grabIndicator, setGrabIndicator] = useState(true);
    const [width, height] = useWindowSize();
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Rango para que elementos cambien su opacidad. Cambian los que usan esta prop en style
    // Rangos [left, top, center, bottom, right]
    // Rango de movimiento del logo lo tiene el div en sí (dragConstraints).
    let xInput = [-500, -200, 0, 200, 500];
    let rangeOpacityLeft = ['1', '0', '0', '0', '0'];
    let rangeOpacityCenter = ['0', '0', '1', '0', '0'];
    let rangeOpacityRight = ['0', '0', '0', '0', '1'];

    if (width > 1500) {
        xInput = [-500, -200, 0, 200, 500];
        rangeOpacityLeft = ['1', '0', '0', '0', '0'];
        rangeOpacityCenter = ['0', '0', '1', '0', '0'];
        rangeOpacityRight = ['0', '0', '0', '0', '1'];
    } else {
        xInput = [-500, -200, 0, 200, 500];
        rangeOpacityLeft = ['0', '1', '0', '0', '0'];
        rangeOpacityCenter = ['0', '0', '1', '0', '0'];
        rangeOpacityRight = ['0', '0', '0', '1', '0'];
    }

    const opacityLeft = useTransform(width > 1500 ? x : y, xInput, rangeOpacityLeft);
    const opacityCenter = useTransform(width > 1500 ? x : y, xInput, rangeOpacityCenter);
    const opacityRight = useTransform(width > 1500 ? x : y, xInput, rangeOpacityRight);

    useEffect(() => {
        if (x.current !== 0 && grabIndicator) {
            setGrabIndicator(false);
        }
    }, [x, y, grabIndicator]);

    const checkIntersection = (logoElement, textElement) => {
        if (!logoElement || !textElement) return false;
        const logoRect = logoElement.getBoundingClientRect();
        const textRect = textElement.getBoundingClientRect();

        return !(
            logoRect.right < textRect.left ||
            logoRect.left > textRect.right ||
            logoRect.bottom < textRect.top ||
            logoRect.top > textRect.bottom
        );
    };

    useEffect(() => {
        const logoElement = document.querySelector('.logo-svg'); // Asegúrate de agregar esta clase al LogoImage
        const textElement = document.querySelector('h3');

        const handleDrag = () => {
            const isIntersecting = checkIntersection(logoElement, textElement);
            // Emitir un evento personalizado que LeftCard escuchará
            const event = new CustomEvent('logoIntersection', { detail: { isIntersecting } });
            window.dispatchEvent(event);
        };

        document.addEventListener('mousemove', handleDrag);
        return () => document.removeEventListener('mousemove', handleDrag);
    }, []);

    return (
        <>
            <motion.div className="bg-gradient opacity-100 h-screen w-screen grid grid-rows-3 lg:grid-cols-5 gap-0 ">
                <motion.div
                    style={{ opacity: opacityLeft }}
                    className="backdrop-blur-sm shadow-2xl h-[calc(100vh-4rem)] z-20 lg:col-span-2 flex flex-col justify-between gap-0 relative m-8 rounded-xl border border-black-300 items-center"
                >
                    {width > 1500 ? (
                        <>
                            <LeftCard data={data[0]} reverse={false} />
                        </>
                    ) : (
                        // <>{data && <ProjectHomePart data={data[0]} reverse={false} />}</>
                        <>{data && <ProjectHomePartResponsive data={data[0]} reverse={false} />}</>
                    )}
                </motion.div>
                <motion.div
                    style={{ opacity: opacityCenter }}
                    className=" h-screen z-20 lg:col-span-1 grid grid-rows-3 gap-0"
                >
                    <div className="flex w-full items-center m-auto justify-between"></div>
                    <div className="flex w-[100%] lg:w-full items-center m-auto h-full rotate-90 lg:rotate-0 -mt-[23rem] lg:-mt-8 justify-between">
                        <div className="h-full flex items-end lg:items-center">
                            <PiArrowLeftThin className="text-7xl text-black-300" />
                        </div>
                        <div className="h-full flex items-start lg:items-center">
                            <PiArrowRightThin className="text-7xl text-black-300" />
                        </div>
                    </div>
                    <div className="w-full flex flex-col absolute lg:relative justify-center items-center mt-[23rem] lg:mt-0 b-black-200 ">
                        <div className="w-full flex flex-col items-center space-y-2">
                            <h1 className="text-5xl font-bold text-green ">Agustin Fittipaldi</h1>
                            <h2 className="text-3xl text-black-300 center font-sans">Software Developer</h2>
                        </div>
                        <span>
                            <SlArrowDown className="text-2xl text-black-300 mt-8" />
                        </span>
                    </div>
                </motion.div>
                <motion.div
                    style={{ opacity: opacityRight }}
                    className="backdrop-blur-sm shadow-2xl h-screen z-20 lg:col-span-2 flex flex-col justify-between gap-0 absolute lg:relative "
                >
                    {width > 1500 ? (
                        <>{data && <ProjectHomePart data={data[1]} reverse={true} />}</>
                    ) : (
                        <>{data && <ProjectHomePartResponsive data={data[1]} reverse={true} />}</>
                    )}
                </motion.div>
            </motion.div>
            <motion.div
                className="h-48 w-48 -mt-28 bg-transparent flex rounded-md absolut cursor-grab active:cursor-grabbing m-auto z-50 absolute justify-center items-end -mb-[36px] -mr-[26px]"
                drag
                style={width > 1500 ? { x } : { y }}
                // dragDirectionLock={false}
                dragConstraints={
                    width > 1500
                        ? {
                              top: -100,
                              left: -500,
                              right: 500,
                              bottom: 100,
                          }
                        : {
                              top: -250,
                              left: -50,
                              right: 50,
                              bottom: 250,
                          }
                }
            >
                {/* // ! LOGO */}
                <LogoImage onClick={() => setGrabIndicator(false)} className="opacity-40 hover:opacity-100 logo-svg" />
                {grabIndicator && (
                    <span className="absolute flex h-6 w-6 -ml-4 mb-4">
                        <span className="animate-ping-slow absolute inline-flex h-full w-full rounded-full bg-orange opacity-75"></span>
                        <PiHandGrabbing className="relative inline-flex text-2xl text-white m-auto" />
                    </span>
                )}

                {/* <h1 className="text-4xl text-white">
                    {height};{width}
                </h1> */}
                {/* <Image src={LogoImage} width={500} alt="Logo AF" /> */}
            </motion.div>
        </>
    );
}
