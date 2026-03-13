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
import HomepageTitle from '../homepage/components/HomepageTitle';
import LogoAnimation from '../homepage/components/LogoAnimation';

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

                <HomepageTitle opacityCenter={opacityCenter} />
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
            <LogoAnimation
                width={width}
                x={x}
                y={y}
                setGrabIndicator={setGrabIndicator}
                grabIndicator={grabIndicator}
            />
        </>
    );
}
