'use client';
import React from 'react';
import { useKeenSlider } from 'keen-slider/react';
import 'keen-slider/keen-slider.min.css';
import './styles.css';
import Image from 'next/image';

export default function Slider({ images }) {
    const [sliderRef] = useKeenSlider({
        loop: true,
        mode: 'free-snap',
        slides: {
            perView: 1,
            spacing: 15,
        },
    });

    return (
        <div ref={sliderRef} className="keen-slider">
            {images?.map((img, index) => {
                return (
                    <Image
                        key={index}
                        // * Se agrega index para corregir espaciado
                        className={`keen-slider__slide number-slide${index + 1}`}
                        src={img}
                        alt={img}
                        height={380}
                    />
                );
            })}
        </div>
    );
}
