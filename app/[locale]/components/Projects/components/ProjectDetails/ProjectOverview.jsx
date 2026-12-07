import React from 'react';
import { motion } from 'framer-motion';
import ProjectVideo from './ProjectVideo';
import Image from 'next/image';

export default function ProjectOverview({ project, id }) {
    return (
        <section className="flex flex-col space-y-12">
            <div className="grid grid-cols-5 items-center gap-x-20 m-auto ">
                {project?.overviewVideo?.url ? (
                    <motion.div
                        layoutId={`image-${project.title}-${id}`}
                        className={`${project.overviewVideo.responsive ? 'col-span-1 col-start-2' : 'col-span-3 col-start-1'} w-full h-full object-contain rounded-lg`}
                    >
                        {project.overviewVideo.responsive ? (
                            <ProjectVideo video={project.overviewVideo.url} />
                        ) : (
                            <video src={project.overviewVideo.url} autoPlay muted loop />
                        )}
                    </motion.div>
                ) : (
                    <>
                        {project?.shutter2 && (
                            <motion.div
                                layoutId={`image-${project.title}-${id}`}
                                className="col-span-2 w-full h-full object-cover rounded-lg"
                            >
                                <Image
                                    src={project.shutter2}
                                    alt={project.title}
                                    width={1920}
                                    height={1080}
                                    quality={100}
                                    sizes="(max-width: 768px) 100vw, 66vw"
                                    className="w-full h-full object-cover rounded-lg"
                                />
                            </motion.div>
                        )}
                    </>
                )}
                <motion.div layoutId={`description-${project.intro}-${id}`} className="col-span-2 w-full pr-12">
                    <p className="font-sans text-black-100 text-base whitespace-pre-line 2xl:max-w-xl">
                        {project.overview}
                    </p>
                </motion.div>
            </div>
            <div className="grid grid-cols-3 items-center gap-x-12 m-auto ">
                {project.overview2 && (
                    <div className={`${project.shutter2 ? 'col-span-1' : 'col-span-3'} w-full px-12`}>
                        <p className="font-sans text-black-100 text-base whitespace-pre-line 2xl:max-w-xl m-auto">
                            {project.overview2}
                        </p>
                    </div>
                )}
                {project.shutter2 && (
                    <div className="col-span-2 w-full h-full object-contain rounded-lg">
                        <Image
                            src={project.shutter2}
                            alt={project.title}
                            width={1920}
                            height={1080}
                            quality={100}
                            sizes="(max-width: 768px) 100vw, 66vw"
                            className="w-full h-full object-cover rounded-lg"
                        />
                    </div>
                )}
            </div>
        </section>
    );
}
