import Image from 'next/image';
import React from 'react';
import CustomButton from '../../CustomButton/customButton';
import { motion } from 'framer-motion';
import TechnologiesList from './TechnologiesList';
import { ExternalLink } from 'lucide-react';

export default function ProjectCard({ project, id, setActive }) {
    //! layoutId: TRANCICION DE CARD A MODAL.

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

                    <div className="flex flex-col items-start justify-start w-full space-y-4 ">
                        {project.link && (
                            <div className="whitespace-nowrap  w-full justify-start  flex flex-row items-center 2xl:max-w-xl">
                                {/* <div className="absolute top-0 left-0 w-full h-full bg-orange opacity-50 z-0"></div> */}
                                <button
                                    onClick={() => window.open(project.link, '_blank')}
                                    className="bg-transparent text-orange text-sm hover:text-green transition-all duration-500 flex flex-row items-center"
                                >
                                    Ver Sitio <ExternalLink className="w-4 h-4 ml-1" />
                                </button>
                                {/* <CustomButton onClick={() => window.open(project.link, '_blank')}>Ver Sitio</CustomButton> */}
                            </div>
                        )}

                        <div className="flex flex-row w-full justify-between items-center 2xl:max-w-xl">
                            <div className="w-fit whitespace-nowrap flex-nowrap mr-8">
                                <CustomButton onClick={() => setActive(project)}>Ver Más</CustomButton>
                            </div>
                            <TechnologiesList technologies={project.technologies} />
                        </div>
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
