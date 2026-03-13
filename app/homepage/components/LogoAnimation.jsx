import React from 'react';
import { motion } from 'framer-motion';
import LogoImage from '../../../assets/monogramaAF2.svg';
import { PiHandGrabbing } from 'react-icons/pi';

export default function LogoAnimation({ width, x, y, setGrabIndicator, grabIndicator }) {
    return (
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
        </motion.div>
    );
}
