import React from 'react';
import { PiArrowLeftThin, PiArrowRightThin } from 'react-icons/pi';
import { SlArrowDown } from 'react-icons/sl';

export default function HeroDescription() {
    return (
        <div className="h-full grid grid-rows-5 gap-0">
            {/* <div className="flex w-full items-center m-auto justify-between"></div> */}
            <div className="row-start-2 flex w-[100%] lg:w-full items-center m-auto h-full rotate-90 lg:rotate-0 -mt-[23rem] lg:-mt-8 justify-between">
                <div className="h-full flex items-end lg:items-center">
                    <PiArrowLeftThin className="text-7xl text-black-300" />
                </div>
                <div className="h-full flex items-start lg:items-center">
                    <PiArrowRightThin className="text-7xl text-black-300" />
                </div>
            </div>
            <div className="row-start-4 gap-8  w-full flex flex-col absolute lg:relative justify-center items-center mt-10 b-black-200 ">
                <div className="w-full flex flex-col items-center space-y-1">
                    <h1 className="lg:text-5xl text-3xl font-bold text-green ">Agustin Fittipaldi</h1>
                    <h2 className="text-4xl text-black-300 center font-sans">Software Developer</h2>
                </div>
                <div>
                    <p className="text-black-100 text-lg whitespace-pre-line max-w-md text-center text-pretty">
                        Con más de 3 años de experiencia en desarrollo web, diseño y construyo plataformas completas:
                        planificación, arquitectura y experiencia de usuario. Mi objetivo es crear sistemas robustos,
                        escalables y orientados a brindar soluciones claras y eficientes.
                    </p>
                </div>
                <span>
                    <SlArrowDown className="text-4xl text-green-500 " />
                </span>
            </div>
        </div>
    );
}
