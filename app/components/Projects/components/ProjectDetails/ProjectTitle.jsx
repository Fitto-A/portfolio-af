import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function ProjectTitle({ active, id }) {
    return (
        <div className="flex flex-col justify-between items-center space-y-28">
            <div className="text-center w-full">
                <motion.h3 layoutId={`title-${active.title}-${id}`} className="text-6xl text-green font-bold">
                    {active.title}
                </motion.h3>
                <motion.p
                    layoutId={`subtitle-${active.subtitle}-${id}`}
                    className="text-black-300 text-3xl font-semibold"
                >
                    {active.subtitle}
                </motion.p>
            </div>
        </div>
    );
}

{
    /* //? description & image grid 2 cols */
}
{
    /* <div className="grid grid-cols-2 gap-8 justify-between space-x-12 w-full pl-28 pr-0 ">
    <motion.div layoutId={`description-${active.description}-${id}`} className="w-fit m-auto">
        <p className="font-sans text-black-100 whitespace-pre-line text-sm py-12 max-w-md ">
            {active.description}
        </p>
    </motion.div>
    <motion.div
        layoutId={`image-${active.title}-${id}`}
        className="relative right-0 flex justify-end w-full min-h-[340px]"
    >
        <div className="relative right-0 flex justify-end w-full">
            <Image
                src={active.shutter2}
                alt={active.title}
                height={939}
                width={2500}
                className="flex bottom-0 object-cover "
            />
        </div>
    </motion.div>
</div> */
}
{
    /* //?  */
}
