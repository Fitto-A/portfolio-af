import React from 'react';
import { motion } from 'framer-motion';
import ProjectVideo from './ProjectVideo';
import Image from 'next/image';

export default function ProjectOverview({ project, id }) {
    return (
        <section className="flex flex-col space-y-12">
            <div className="grid grid-cols-3 items-center gap-x-12 m-auto ">
                {
                    project.overviewVideo.url && (
                        <motion.video
                            layoutId={`image-${project.title}-${id}`}
                            src={project.overviewVideo.url}
                            autoPlay
                            muted
                            loop
                            className="col-span-2 w-full h-full object-contain rounded-lg"
                            // controls
                        />
                    )

                    // <ProjectVideo video={project.overviewVideo.url} className="w-1/2" />
                }
                <motion.div layoutId={`description-${project.description}-${id}`} className="col-span-1 w-full pr-12">
                    <p className="font-sans text-black-100 text-base whitespace-pre-line 2xl:max-w-xl">
                        {project.overview}
                    </p>
                </motion.div>
            </div>
            <div className="grid grid-cols-3 items-center gap-x-12 m-auto ">
                {project.overview2 && (
                    <div className="col-span-1 w-full pl-12">
                        <p className="font-sans text-black-100 text-base whitespace-pre-line 2xl:max-w-xl">
                            {project.overview2}
                        </p>
                    </div>
                )}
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
                {/* {project.overviewVideo2.url && (
                    <video
                        src={project.overviewVideo2.url}
                        autoPlay
                        muted
                        loop
                        className="col-span-2 w-full h-full object-contain rounded-lg"
                        // controls
                    />
                )} */}
            </div>
        </section>
    );
}
