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
        <section className="z-20 bg-black opacity-[0.99] min-h-[100vw] h-max w-full flex flex-col absolute overflow-x-hidden py-12 -mt-8">
            <div className="w-full flex justify-end px-20">
                <button className="text-orange text-3xl" type="button" onClick={closeModal}>
                    X
                </button>
            </div>
            <div className="flex flex-col px-40">
                <h1 className="text-orange text-7xl font-semibold ">{project.title}</h1>
                <h3 className="text-black-300 text-3xl font-semibold mb-12">{project.subtitle}</h3>
            </div>
            <div className="flex flex-col">
                <div className="flex justify-start pe-20 items-center">
                    <Image
                        src={project.shutter}
                        height={450}
                        alt=""
                        className={`flex bottom-0 drop-shadow-2xl rounded-r-lg mr-6`}
                    />
                    <Image
                        src={project.shutter2}
                        height={450}
                        alt=""
                        className={`flex bottom-0 drop-shadow-2xl rounded-lg mr-12 `}
                    />
                    <p className="font-sans text-lg leading-8 text-black-100">{project.description} </p>
                </div>
            </div>
            <div className="flex flex-row w-full justify-between mt-36">
                <div>
                    <div className="px-8 py-4">
                        <Slider images={project.images} />
                    </div>
                </div>
                <div>
                    <Image
                        src={project.shutter2}
                        height={450}
                        alt=""
                        className={`flex bottom-0 drop-shadow-2xl rounded-lg mr-12 `}
                    />
                </div>
            </div>
        </section>
    );
};

export default ModalProject;
