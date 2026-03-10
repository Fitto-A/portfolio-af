'use client';
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import '@/app/globals.css';
import { animate, motion, useMotionValue, useTransform } from 'framer-motion';
import LogoImage from '../../assets/monogramaAF2.svg';
import { HomeProjects as data } from '@/data/data';
import ProjectHomePartResponsive from './ProjectHomePart/projectHomePartResponsive';
import { PiHandGrabbing } from 'react-icons/pi';
import HomeDisplayCard from './landingPage/HomeDisplayCard';
import HeroDescription from './Hero/HeroDescription';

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

export default function HeroSection() {
    const [grabIndicator, setGrabIndicator] = useState(true);
    const [nudgeKey, setNudgeKey] = useState(0);
    const [width, height] = useWindowSize();
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    useEffect(() => {
        if (!grabIndicator) return;
        const interval = setInterval(() => {
            setNudgeKey((prev) => prev + 1);
        }, 10000);
        return () => clearInterval(interval);
    }, [grabIndicator]);

    // Rango para que elementos cambien su opacidad. Cambian los que usan esta prop en style
    // Rangos [left, top, center, bottom, right]
    // Rango de movimiento del logo lo tiene el div en sí (dragConstraints).
    let xInput = [-500, -200, 0, 200, 500];
    let rangeOpacityLeft = ['1', '0', '0', '0', '0'];
    let rangeOpacityCenter = ['0', '0', '1', '0', '0'];
    let rangeOpacityRight = ['0', '0', '0', '0', '1'];

    if (width > 1200) {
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

    const opacityLeft = useTransform(width > 1200 ? x : y, xInput, rangeOpacityLeft);
    const opacityCenter = useTransform(width > 1200 ? x : y, xInput, rangeOpacityCenter);
    const opacityRight = useTransform(width > 1200 ? x : y, xInput, rangeOpacityRight);

    const handleDragEnd = () => {
        if (grabIndicator) setGrabIndicator(false);
    };

    const handleArrowLeft = () => {
        setGrabIndicator(false);
        const motionVal = width > 1200 ? x : y;
        const target = width > 1200 ? -500 : -250;
        animate(motionVal, target, { type: 'spring', stiffness: 80, damping: 20 });
    };

    const handleArrowRight = () => {
        setGrabIndicator(false);
        const motionVal = width > 1200 ? x : y;
        const target = width > 1200 ? 500 : 250;
        animate(motionVal, target, { type: 'spring', stiffness: 80, damping: 20 });
    };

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
            <motion.div className="bg-gradient opacity-100 h-screen w-screen grid grid-rows-3 2xl:grid-cols-5 gap-0 grid-cols-3">
                <motion.div
                    style={{ opacity: opacityLeft }}
                    className="backdrop-blur-sm shadow-2xl h-[calc(100vh-4rem)] z-20 2xl:col-span-2 flex flex-col justify-between gap-0 relative m-8 rounded-xl border border-black-300 items-center"
                >
                    {width > 1200 ? (
                        <>
                            <HomeDisplayCard data={data[0]} reverse={false} />
                        </>
                    ) : (
                        // <>{data && <ProjectHomePart data={data[0]} reverse={false} />}</>
                        <>{data && <ProjectHomePartResponsive data={data[0]} reverse={false} />}</>
                    )}
                </motion.div>
                <motion.div style={{ opacity: opacityCenter }} className=" h-screen z-20 2xl:col-span-1 ">
                    <HeroDescription onArrowLeft={handleArrowLeft} onArrowRight={handleArrowRight} />
                </motion.div>
                <motion.div
                    style={{ opacity: opacityRight }}
                    className="backdrop-blur-sm shadow-2xl h-[calc(100vh-4rem)] z-20 2xl:col-span-2 flex flex-col justify-between gap-0 relative m-8 rounded-xl border border-black-300 items-center"
                >
                    {width > 1200 ? (
                        <>{data && <HomeDisplayCard data={data[1]} reverse={true} />}</>
                    ) : (
                        // <>{data && <ProjectHomePart data={data[1]} reverse={true} />}</>
                        <>{data && <ProjectHomePartResponsive data={data[1]} reverse={true} />}</>
                    )}
                </motion.div>
            </motion.div>
            <motion.div
                className="h-48 w-48 2xl:-mt-[28rem] lg:-mt-[25rem] -mt-16 bg-transparent flex rounded-md absolut cursor-grab active:cursor-grabbing m-auto z-50 absolute justify-center items-end -mb-[36px] -mr-[26px]"
                drag
                style={width > 1200 ? { x } : { y }}
                // dragDirectionLock={false}
                dragConstraints={
                    width > 1200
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
                onDragEnd={handleDragEnd}
            >
                <motion.div
                    key={nudgeKey}
                    className="w-full h-full flex justify-center items-end relative"
                    animate={{ x: [0, -12, 14, -2, 0] }}
                    transition={{
                        duration: 1.5,
                        ease: [0.25, 0.1, 0.25, 1],
                        times: [0, 0.2, 0.4, 0.65, 0.85, 1],
                        delay: nudgeKey === 0 ? 0.8 : 0,
                    }}
                >
                    <LogoImage
                        onClick={() => setGrabIndicator(false)}
                        className="opacity-40 hover:opacity-100 logo-svg"
                    />
                    {grabIndicator && (
                        <span className="absolute flex h-6 w-6 -ml-4 mb-4">
                            <span className="animate-ping-slow absolute inline-flex h-full w-full rounded-full bg-orange opacity-75"></span>
                            <PiHandGrabbing className="relative inline-flex text-2xl text-white m-auto" />
                        </span>
                    )}
                </motion.div>
            </motion.div>
        </>
    );
}
