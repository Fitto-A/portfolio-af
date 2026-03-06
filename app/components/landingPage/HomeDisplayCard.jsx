'use client';
import React, { useEffect, useRef, useState } from 'react';
import CustomButton from '../CustomButton/customButton';
import Landing1 from '@/assets/landingPage/landing1.png';
import Image from 'next/image';
import { GlowingEffect } from '@/components/customComponents/GlowingEffect';
import { GalleryHorizontalEnd } from 'lucide-react';

export default function HomeDisplayCard({ data, reverse = false }) {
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
        <div className="2xl:p-12 p-6 h-full ">
            {data && (
                <div className="flex flex-col h-full justify-between">
                    <div className={`flex flex-row space-x-8 ${reverse ? 'justify-end' : 'justify-start'}`}>
                        <CustomButton>About</CustomButton>
                        <CustomButton>Proyectos</CustomButton>
                    </div>
                    <div className={`flex flex-row max-w-[220px] ${reverse ? 'justify-start' : 'justify-end'}`}>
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
                        </div>
                    </div>
                    <div
                        className={`flex h-fit space-x-8 items-center ${
                            reverse ? 'flex-row-reverse space-x-reverse' : 'flex-row'
                        }`}
                    >
                        <div className="max-w-[220px] flex justify-start items-center">
                            <Image src={Landing1} alt="Landing 1" className="w-fit h-full object-contain mb-8" />
                        </div>
                        <span>
                            <h2
                                className={`text-[42px] text-green font-semibold mb-10 ${
                                    reverse ? 'mr-6 text-right' : 'ml-0 text-left'
                                }`}
                            >
                                {title}
                            </h2>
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
                                    <div
                                        className={`flex flex-col space-y-8 justify-center ${
                                            reverse ? 'text-right' : 'text-left'
                                        }`}
                                    >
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
