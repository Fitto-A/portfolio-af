'use client';
import React, { useEffect, useRef, useState } from 'react';
import CustomButton from '../CustomButton/customButton';
import Landing1 from '@/assets/landingPage/landing1.png';
import Image from 'next/image';
import { GlowingEffect } from '@/components/customComponents/GlowingEffect';
import { GalleryHorizontalEnd } from 'lucide-react';

export default function LeftCard({ data, reverse }) {
    const [isHovered, setIsHovered] = useState(false);
    const textRef = useRef(null);
    const cardRef = useRef(null);

    const { title, image1, image2, subtitle, description, technologies } = data;

    const handleMouseEnter = () => {
        setIsHovered(true);
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
    };

    return (
        <div className="p-12 h-full ">
            {data && (
                <div className="flex flex-col h-full justify-between">
                    <div className="flex flex-row space-x-8">
                        <CustomButton>About</CustomButton>
                        <CustomButton>Proyectos</CustomButton>
                    </div>
                    <div className="flex flex-row max-w-[220px] justify-end">
                        <div
                            ref={textRef}
                            className={`
                                mt-20 h-[80px] w-[80px] rounded-full flex items-center justify-center
                                relative overflow-hidden transition-all duration-500
                            `}
                            onMouseEnter={handleMouseEnter}
                            onMouseLeave={handleMouseLeave}
                        >
                            {/* Fondo base */}
                            <div className="absolute inset-0 bg-transparent"></div>

                            {/* Gradiente que aparece en hover */}
                            <div
                                className={`
                                    absolute inset-0 
                                    bg-gradient-to-tl from-orange-500/60 from-10% to-transparent to-50%
                                    transition-opacity duration-700 ease-in-out
                                    ${isHovered ? 'opacity-100' : 'opacity-0'}
                                `}
                            ></div>

                            <GalleryHorizontalEnd
                                size={40}
                                className={`
                                    rotate-180 relative z-10
                                    transition-colors duration-500
                                    ${isHovered ? 'text-orange-500' : 'text-black-300'}
                                `}
                            />
                        </div>
                    </div>
                    <div className="flex flex-row h-fit space-x-8 items-center">
                        <div
                            className={`max-w-[220px] flex justify-start items-center ${
                                isHovered
                                    ? '-translate-x-96 transition-all duration-500 ease-in-out'
                                    : 'translate-x-0 transition-all duration-500 ease-in-out'
                            }`}
                        >
                            <Image src={Landing1} alt="Landing 1" className="w-fit h-full object-contain mb-8" />
                        </div>
                        <span>
                            <h2 className="text-[42px] text-green font-semibold ml-6 mb-10">{title}</h2>
                            <div ref={cardRef} className="relative h-fit rounded-xl border p-6 mb-24">
                                <GlowingEffect
                                    spread={40}
                                    glow={true}
                                    disabled={false}
                                    proximity={64}
                                    inactiveZone={0.01}
                                    useBoxShadow={false}
                                    useBothEffects={true}
                                />
                                <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl border-0.75 backdrop-blur-sm">
                                    <div className="flex flex-col space-y-8 justify-center ">
                                        <h2 className="text-xl text-green font-semibold">{subtitle}</h2>
                                        <p className="text-base text-black-100 whitespace-pre-line max-w-sm">
                                            {description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </span>
                    </div>
                </div>
            )}
        </div>
    );
}
