import React from 'react';
import { motion } from 'framer-motion';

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
