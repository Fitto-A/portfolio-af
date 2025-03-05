'use client';
import React, { useState } from 'react';
import { ProjectsData } from '@/data/projectsData';
import { PiArrowLeftThin, PiArrowRightThin } from 'react-icons/pi';
import ModalProject from '../ModalProjects/modalProject';
import { ProjectDialog } from '../ProjectDialog/ProjectDialog';
import CarouselCustom from '@/components/customComponents/CarouselCustom/CarouselCustom';
import ProjectsContainer from './components/ProjectsContainer';

export default function Projects() {
    const [openModal, setOpenModal] = useState(false);
    const [projectModalId, setProjectModalId] = useState(0);

    function openProjectModal(id) {
        setProjectModalId(id);
        setOpenModal(true);
    }

    return (
        <main className="bg-gradient py-24 overflow-x-hidden ">
            {/* <span className="flex m-auto md:pt-10 py-4 md:px-14 px-6 w-full text-center">
                <h2 className="text-4xl text-black-300 text-center w-full font-sans">Proyectos</h2>
            </span> */}
            {openModal && projectModalId > 0 && <ModalProject projectId={projectModalId} setOpenModal={setOpenModal} />}

            <ProjectsContainer />

            {ProjectsData?.map((project, index) => {
                return (
                    <section
                        key={project.title}
                        className="z-10 md:grid md:grid-cols-2 md:gap-0 flex flex-col md:py-14 py-6 md:px-14 px-2 w-full md:w-[90%] 2xl:w-[86%] m-auto "
                    >
                        {/* //* DATA */}
                        <article className="flex flex-col justify-between ">
                            <div className="bg-black-600 flex flex-col border border-black-300 md:p-8 p-4 relative h-fit md:border-r-0  ">
                                <h4 className="text-orange md:text-5xl text-4xl font-semibold">{project.title}</h4>
                                <h4 className="text-black-300 md:text-2xl text-xl font-semibold mb-4">
                                    {project.subtitle}
                                </h4>
                                <p
                                    className={`font-sans text-black-100 whitespace-pre-line md:text-base text-sm break-words transition-all ease-out duration-300`}
                                >
                                    {project.description}
                                </p>

                                <div className="flex item-start lg:mt-8 mt-4">
                                    <ProjectDialog projectId={project.id} />
                                </div>
                            </div>
                            <div className="bg-black-600 flex md:flex-col lg:flex-row flex-row md:space-x-4 md:space-y-4 space-y-2 flex-wrap border border-black-300 md:p-8 p-4 relative h-fit md:border-r-0 md:border-y border-y-0 uppercase text-green text-sm items-end">
                                {project.technologies.map((tec) => {
                                    return (
                                        <div
                                            key={tec}
                                            className="py-1 px-4 border border-green rounded-full h-fit md:mr-0 mr-2"
                                        >
                                            {tec}
                                        </div>
                                    );
                                })}
                            </div>
                        </article>
                        {/* //* IMAGES */}
                        <article className="bg-black-600 flex flex-col border border-black-300 justify-center">
                            <div className="flex w-full justify-between items-center p-2">
                                <PiArrowLeftThin className="text-3xl text-black-300" />
                                <div className="border-black-300 border-t w-3/5"></div>
                                <PiArrowRightThin className="text-3xl text-black-300" />
                            </div>

                            <div className="md:px-8 px-4 md:py-4 py-2 ">
                                {/* <Slider images={project.images} /> */}
                                <CarouselCustom images={project.images} prevNextBtn={false} />
                            </div>
                            <div className="flex w-full justify-between items-center p-2">
                                <PiArrowLeftThin className="text-3xl text-black-300" />
                                <div className="border-black-300 border-t w-3/5"></div>
                                <PiArrowRightThin className="text-3xl text-black-300" />
                            </div>
                        </article>
                    </section>
                );
            })}
        </main>
    );
}
