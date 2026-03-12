import Image from 'next/image';
import React, { useEffect, useState } from 'react';
import { ProjectsData } from '@/data/projectsData';
import SliderWithArrows from '../Sliders/sliderWithArrows';
import Slider from '../Sliders/slider';

const ModalProject = ({ projectId, setOpenModal }) => {
    const [project, setProject] = useState({});

    useEffect(() => {
        let result = ProjectsData.find((p) => p.id === projectId);
        setProject(result);
    }, [projectId]);

    function closeModal() {
        setOpenModal(false);
    }

    return (
        <section className="z-20 bg-black opacity-[0.99] min-h-[100vw] h-max w-[90%] m-auto absolute border-2 border-white rounded flex flex-col overflow-x-hidden py-12 px-6 -mt-8">
            <div className="w-full flex justify-end px-20">
                <button className="text-orange text-3xl" type="button" onClick={closeModal}>
                    X
                </button>
            </div>
            <article className="flex flex-col px-40">
                <h1 className="text-orange text-8xl font-semibold ">{project.title}</h1>
                <h3 className="text-black-300 text-4xl font-semibold mb-12">{project.subtitle}</h3>
            </article>
            <article className="flex flex-col">
                <div className="flex justify-start pe-20 items-center space-x-16">
                    <Image
                        src={project.shutter}
                        height={450}
                        alt=""
                        className={`flex bottom-0 drop-shadow-2xl rounded-r-lg`}
                    />
                    <Image
                        src={project.shutter2}
                        height={450}
                        alt=""
                        className={`flex bottom-0 drop-shadow-2xl rounded-lg `}
                    />
                    <p className="font-sans text-lg leading-8 text-black-100 border-t border-b border-black-400 py-4">
                        {project.description}
                    </p>
                </div>
            </article>
            <br />
            <br />
            <br />
            <br />
            <article className="flex flex-row w-full justify-between items-center space-x-16">
                <div>
                    {project.technologies && (
                        <div className="border-t border-b border-black-300 p-8 relative h-fit pl-40">
                            <h3 className="text-orange text-3xl font-semibold mb-6">Tecnologías y aptitudes:</h3>
                            {project.technologiesIntro && (
                                <p className="font-sans text-lg leading-8 text-black-100 w-4/6">
                                    {project.technologiesIntro}
                                </p>
                            )}
                            <div className="flex flex-col lg:flex-row space-x-4 space-y-4 flex-wrap items-end uppercase text-sm text-green mt-10">
                                {project.technologies.map((tec) => {
                                    return (
                                        <div key={tec} className="py-1 px-4 border border-green rounded-full h-fit">
                                            {tec}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>
                <div>
                    <div className="py-4">
                        <Slider images={project.images} />
                    </div>
                </div>
            </article>
            <br />
            <br />
            {(project.description2 || project.acquiredKnowledge) && (
                <article className="border-t border-b border-black-400 px-40">
                    {project.description2 && (
                        <p className="font-sans text-lg leading-8 text-black-100 py-4">{project.description2}</p>
                    )}
                    {project.acquiredKnowledge && (
                        <p className="font-sans text-lg leading-8 text-black-100 border-t border-b border-black-400 py-4 px-40">
                            {project.acquiredKnowledge}
                        </p>
                    )}
                </article>
            )}
        </section>
    );
};

export default ModalProject;
