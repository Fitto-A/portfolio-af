import Image from 'next/image';
import React from 'react';
import CustomButton from '../../CustomButton/customButton';
import { motion } from 'framer-motion';
import TechnologiesList from './TechnologiesList';

export default function ProjectCard({ project, id, setActive }) {
    return (
        <motion.div
            layoutId={`card-${project.title}-${id}`}
            key={`card-${project.title}-${id}`}
            className="border border-black-200 p-8 bg-card-gradient"
        >
            <article className="grid grid-cols-2 gap-8 h-full">
                <section className="flex flex-col justify-center space-y-10">
                    <div className="flex flex-col">
                        <motion.h4 layoutId={`title-${project.title}-${id}`} className="text-5xl text-green font-bold">
                            <span className="text-transparent bg-clip-text bg-gradient-to-br from-black-300 from-20% to-green-500 to-60%">
                                {project.title}
                            </span>
                        </motion.h4>
                        <motion.h4
                            layoutId={`subtitle-${project.subtitle}-${id}`}
                            className="text-black-300 text-3xl font-medium"
                        >
                            {project.subtitle}
                        </motion.h4>
                    </div>
                    <motion.div layoutId={`description-${project.description}-${id}`}>
                        <p className="font-sans text-black-100 text-sm whitespace-pre-line 2xl:max-w-xl">
                            {project.description}
                        </p>
                    </motion.div>
                    <div className="flex flex-row w-full justify-between items-center 2xl:max-w-xl">
                        <div className="w-fit whitespace-nowrap flex-nowrap mr-8">
                            <CustomButton onClick={() => setActive(project)}>Ver Más</CustomButton>
                        </div>
                        <TechnologiesList technologies={project.technologies} />
                    </div>
                </section>

                <section className="flex flex-col items-center justify-center -mr-20">
                    <motion.div layoutId={`image-${project.title}-${id}`}>
                        <Image src={project.shutter} height={400} width={768} alt="" className="flex bottom-0" />
                    </motion.div>
                </section>
            </article>
        </motion.div>
    );
}
