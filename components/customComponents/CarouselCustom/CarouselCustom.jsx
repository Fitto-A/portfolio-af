// import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel';
// import React from 'react';

// export default function CarouselCustom() {
//     return (
//         <Carousel>
//             <CarouselContent>
//                 <CarouselItem className="md:basis-1/2 lg:basis-1/3">...</CarouselItem>
//                 <CarouselItem className="md:basis-1/2 lg:basis-1/3">...</CarouselItem>
//                 <CarouselItem className="md:basis-1/2 lg:basis-1/3">...</CarouselItem>
//             </CarouselContent>
//         </Carousel>
//     );
// }

import * as React from 'react';

import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Image from 'next/image';

export default function CarouselCustom({ images, prevNextBtn = true }) {
    return (
        <Carousel
            opts={{
                align: 'start',
            }}
            className="w-full"
        >
            <CarouselContent>
                {images?.map((img, index) => (
                    <CarouselItem key={index}>
                        <Image
                            // * Se agrega index para corregir espaciado
                            // className={`keen-slider__slide number-slide${index + 1}`}
                            src={img}
                            alt={img}
                            height={380}
                        />
                    </CarouselItem>
                ))}
            </CarouselContent>
            {prevNextBtn && (
                <>
                    <CarouselPrevious />
                    <CarouselNext />
                </>
            )}
        </Carousel>
    );
}
