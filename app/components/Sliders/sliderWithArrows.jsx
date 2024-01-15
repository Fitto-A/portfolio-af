import React from 'react';
import { useKeenSlider } from 'keen-slider/react';
import 'keen-slider/keen-slider.min.css';
import './styles.css';
import Image from 'next/image';
import { ArrowLeft, ArrowRight } from './arrows';

export default function Slider({ images }) {
    const [sliderRef] = useKeenSlider({
        loop: true,
        mode: 'free-snap',
        slides: {
            perView: 3,
            spacing: 15,
        },
    });

    return (
        <div ref={sliderRef} className="keen-slider scale-125">
            {images?.map((img, index) => {
                return (
                    <Image
                        key={index}
                        className={`keen-slider__slide number-slide${index + 1}`}
                        src={img}
                        alt={img}
                        height={380}
                    />
                );
            })}

            {/* //TODO: not working */}
            {/* {sliderRef.current && (
                <>
                    <ArrowLeft active={sliderRef.current.isPrevActive} />
                    <ArrowRight active={sliderRef.current.isNextActive} />
                </>
            )} */}
        </div>
    );
}
