import Image from 'next/image';
import React from 'react';
import CustomButton from '../../CustomButton/customButton';
import { ProjectDialog } from '../../ProjectDialog/ProjectDialog';
import { AnimatePresence, motion } from 'framer-motion';

export default function ProjectCard({ project, id, setActive }) {
    return (
        <motion.div
            layoutId={`card-${project.title}-${id}`}
            key={`card-${project.title}-${id}`}
            className="border border-black-200 p-8  bg-card-gradient"
        >
            <div className="grid grid-cols-2 gap-8 h-full">
                <span className="flex flex-col ">
                    <div className="flex flex-col mb-8">
                        <motion.h4 layoutId={`title-${project.title}-${id}`} className="text-5xl text-green font-bold">
                            <span className="text-transparent bg-clip-text bg-gradient-to-br from-black-300 from-20% to-green-500 to-60%">
                                {project.title}
                            </span>
                        </motion.h4>
                        <motion.h4
                            layoutId={`subtitle-${project.subtitle}-${id}`}
                            className="text-black-300 text-3xl font-semibold"
                        >
                            {project.subtitle}
                        </motion.h4>
                        {/* <h4 className="text-5xl text-green font-bold">{project.title}</h4> */}
                        {/* <h4 className="text-black-300 text-3xl font-semibold">{project.subtitle}</h4> */}
                    </div>
                    <div>
                        <p className="font-sans text-black-100 text-sm whitespace-pre-line">{project.description}</p>
                    </div>
                    <div className="flex flex-row w-full justify-between">
                        {/* <div className="w-fit whitespace-nowrap flex-nowrap mr-8">
                            <ProjectDialog projectId={project.id} />
                        </div> */}
                        <div className="w-fit whitespace-nowrap flex-nowrap mr-8">
                            <CustomButton onClick={() => setActive(project)}>Ver Más</CustomButton>
                        </div>
                        <div className="flex flex-row w-full text-green text-xs flex-wrap gap-2">
                            {project.technologies.map((tec) => {
                                return (
                                    <div key={tec} className="py-1 px-2 border border-green rounded-full h-fit ">
                                        {tec}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </span>
                <div className="flex flex-col items-center justify-center">
                    {/* <Image src={project.image} alt={project.title} width={100} height={100} /> */}
                    <div className="flex flex-col -mr-20">
                        <motion.div layoutId={`image-${project.title}-${id}`}>
                            <Image src={project.shutter} height={400} width={768} alt="" className="flex bottom-0" />
                        </motion.div>
                    </div>
                </div>
            </div>
            {/* <div className="flex gap-4 flex-col md:flex-row ">
                            <motion.div layoutId={`image-${card.title}-${id}`}>
                                <Image
                                    width={100}
                                    height={100}
                                    src={card.src}
                                    alt={card.title}
                                    className="h-40 w-40 md:h-14 md:w-14 rounded-lg object-cover object-top"
                                />
                            </motion.div>
                            <div className="">
                                <motion.h3
                                    layoutId={`title-${card.title}-${id}`}
                                    className="font-medium text-neutral-800 dark:text-neutral-200 text-center md:text-left"
                                >
                                    {card.title}
                                </motion.h3>
                                <motion.p
                                    layoutId={`description-${card.description}-${id}`}
                                    className="text-neutral-600 dark:text-neutral-400 text-center md:text-left"
                                >
                                    {card.description}
                                </motion.p>
                            </div>
                        </div> */}
            {/* <motion.button
                            layoutId={`button-${project.title}-${id}`}
                            className="px-4 py-2 text-sm rounded-full font-bold bg-gray-100 hover:bg-green-500 hover:text-white text-black mt-4 md:mt-0"
                        >
                            {card.ctaText}
                        </motion.button> */}
        </motion.div>
    );
}

/* <section className=" border border-black-200 p-8 mb-12 bg-card-gradient">
<div className="grid grid-cols-2 gap-8 h-full">
    <span className="flex flex-col ">
        <div className="flex flex-col mb-8">
            <h4 className="text-5xl text-green font-bold">{project.title}</h4>
            <h4 className="text-black-300 text-3xl font-semibold">{project.subtitle}</h4>
        </div>
        <div>
            <p className="font-sans text-black-100 text-sm whitespace-pre-line">{project.description}</p>
        </div>
        <div className="flex flex-row w-full justify-between">

 
            <div className="w-fit whitespace-nowrap flex-nowrap mr-8">
                <CustomButton>Ver Más</CustomButton>
            </div> 
            <div className="flex flex-row w-full text-green text-xs flex-wrap gap-2">
                {project.technologies.map((tec) => {
                    return (
                        <div key={tec} className="py-1 px-2 border border-green rounded-full h-fit ">
                            {tec}
                        </div>
                    );
                })}
            </div>
        </div>
    </span>
    <div className="flex flex-col items-center justify-center">
        <div className="flex flex-col -mr-20">
            <Image src={project.shutter} height={400} width={768} alt="" className="flex bottom-0" />
        </div>
    </div>
</div>
</section> */

/* <div className="w-fit whitespace-nowrap flex-nowrap mr-8">
<ProjectDialog projectId={project.id} />
</div> */
