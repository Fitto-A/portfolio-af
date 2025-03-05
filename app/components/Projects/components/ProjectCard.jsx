import Image from 'next/image';
import React from 'react';
import CustomButton from '../../CustomButton/customButton';
import { ProjectDialog } from '../../ProjectDialog/ProjectDialog';

export default function ProjectCard({ project }) {
    return (
        <section className=" border border-black-200 p-8 mb-12 bg-card-gradient">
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
                            <ProjectDialog projectId={project.id} />
                        </div>
                        {/* <div className="w-fit whitespace-nowrap flex-nowrap mr-8">
                            <CustomButton>Ver Más</CustomButton>
                        </div> */}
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
                        <Image src={project.shutter} height={400} width={768} alt="" className="flex bottom-0" />
                    </div>
                </div>
            </div>
        </section>
    );
}
