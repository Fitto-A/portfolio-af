import React from 'react';
import { PiArrowLeftThin, PiArrowRightThin } from 'react-icons/pi';
import { SlArrowDown } from 'react-icons/sl';
import { motion } from 'framer-motion';

function HomepageTitle({ opacityCenter }) {
    return (
        <motion.div style={{ opacity: opacityCenter }} className=" h-screen z-20 lg:col-span-1 grid grid-rows-3 gap-0">
            {' '}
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
                    <h1 className="text-5xl font-bold text-green whitespace-nowrap ">Agustin Fittipaldi</h1>
                    <h2 className="text-3xl text-black-300 center font-sans">Software Developer</h2>
                </div>
                <span>
                    <SlArrowDown className="text-2xl text-black-300 mt-8" />
                </span>
            </div>
        </motion.div>
    );
}

export default HomepageTitle;
