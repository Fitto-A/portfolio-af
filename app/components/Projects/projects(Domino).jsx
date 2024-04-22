'use client';
import React, { useState } from 'react';
import { ProjectsData } from '@/data/projectsData';
import Slider from '../Sliders/slider';
import { PiArrowLeftThin, PiArrowRightThin } from 'react-icons/pi';
import CustomButton from '../CustomButton/customButton';
import ModalProject from '../ModalProjects/modalProject';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';
import { ProjectDialog } from '../ProjectDialog/ProjectDialog';

export default function Projects() {
    const [openModal, setOpenModal] = useState(false);
    const [projectModalId, setProjectModalId] = useState(0);

    function openProjectModal(id) {
        setProjectModalId(id);
        setOpenModal(true);
    }

    return (
        <main className="bg-black py-8 overflow-x-hidden">
            {openModal && projectModalId > 0 && <ModalProject projectId={projectModalId} setOpenModal={setOpenModal} />}
            {ProjectsData?.map((project, index) => {
                return !(index % 2) ? (
                    <section
                        key={project.title}
                        className="z-10 grid grid-cols-2 gap-0 py-14 px-14 w-[90%] 2xl:w-[86%] m-auto"
                    >
                        {/* //* DATA */}
                        <article className="flex flex-col justify-between">
                            <div className="flex flex-col border border-black-300 p-8 relative h-fit border-r-0">
                                <h4 className="text-orange text-5xl font-semibold">{project.title}</h4>
                                <h4 className="text-black-300 text-2xl font-semibold mb-4">{project.subtitle}</h4>
                                <p className="font-sans text-black-100 ">{project.description}</p>
                                <div className="flex item-start mt-4">
                                    <CustomButton onClick={() => openProjectModal(project.id)}>Ver más</CustomButton>
                                    {/* <ProjectDialog projectId={project.id} /> */}
                                </div>
                            </div>
                            <div className="flex flex-col lg:flex-row space-x-4 space-y-4 flex-wrap border border-black-300 p-8 relative h-fit border-r-0 uppercase text-green text-sm items-end">
                                {project.technologies.map((tec) => {
                                    return (
                                        <div key={tec} className="py-1 px-4 border border-green rounded-full h-fit">
                                            {tec}
                                        </div>
                                    );
                                })}
                            </div>
                        </article>
                        {/* //* IMAGES */}
                        <article className="flex flex-col border border-black-300">
                            <div className="flex w-full justify-between items-center p-2">
                                <PiArrowLeftThin className="text-3xl text-black-300" />
                                <div className="border-black-300 border-t w-3/5"></div>
                                <PiArrowRightThin className="text-3xl text-black-300" />
                            </div>

                            <div className="px-8 py-4">
                                <Slider images={project.images} />
                            </div>
                            <div className="flex w-full justify-between items-center p-2">
                                <PiArrowLeftThin className="text-3xl text-black-300" />
                                <div className="border-black-300 border-t w-3/5"></div>
                                <PiArrowRightThin className="text-3xl text-black-300" />
                            </div>
                        </article>
                    </section>
                ) : (
                    <section
                        key={project.title}
                        className="grid grid-cols-2 gap-0 py-14 px-14 w-[90%] 2xl:w-[86%] m-auto"
                    >
                        {/* //* IMAGES */}
                        <div className="flex flex-col border border-black-300">
                            <div className="flex w-full justify-between items-center p-2">
                                <PiArrowLeftThin className="text-3xl text-black-300" />
                                <div className="border-black-300 border-t w-3/5"></div>
                                <PiArrowRightThin className="text-3xl text-black-300" />
                            </div>

                            <div className="px-8 py-4">
                                <Slider images={project.images} />
                            </div>
                            <div className="flex w-full justify-between items-center p-2">
                                <PiArrowLeftThin className="text-3xl text-black-300" />
                                <div className="border-black-300 border-t w-3/5"></div>
                                <PiArrowRightThin className="text-3xl text-black-300" />
                            </div>
                        </div>
                        {/* //* DATA */}
                        <article className="flex flex-col justify-between">
                            <div className="flex flex-col border border-black-300 p-8 relative h-fit border-l-0">
                                <h4 className="text-orange text-5xl font-semibold">{project.title}</h4>
                                <h4 className="text-black-300 text-2xl font-semibold mb-4">{project.subtitle}</h4>
                                <p className="font-sans text-black-100 ">
                                    {project.description} {project.description}
                                </p>
                                <div className="flex item-start mt-4">
                                    <CustomButton onClick={() => openProjectModal(project.id)}>Ver más</CustomButton>
                                </div>
                            </div>
                            <div className="flex flex-col lg:flex-row border border-black-300 p-8 relative h-fit border-l-0 uppercase text-green text-sm">
                                {project.technologies.map((tec) => {
                                    return (
                                        <div key={tec} className="py-1 px-4 border border-green rounded-full mr-2">
                                            {tec}
                                        </div>
                                    );
                                })}
                            </div>
                        </article>
                    </section>
                );
            })}
        </main>
    );
}
