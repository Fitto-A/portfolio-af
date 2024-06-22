import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import CustomButton from '../CustomButton/customButton';
import { useEffect, useState } from 'react';
import { ProjectsData } from '@/data/projectsData';
import Image from 'next/image';
import Slider from '../Sliders/slider';
import CarouselCustom from '@/components/customComponents/CarouselCustom/CarouselCustom';

export function ProjectDialog({ projectId }) {
    const [project, setProject] = useState({});

    useEffect(() => {
        let result = ProjectsData.find((p) => p.id === projectId);
        setProject(result);
    }, [projectId]);

    return (
        <Dialog className="">
            <DialogTrigger asChild>
                <CustomButton>Ver Más</CustomButton>
            </DialogTrigger>
            <DialogContent className=" sm:max-w-[96%] max-w-full overflow-x-hidden outline-none">
                <span className="animateBorderBox outline-none">
                    <DialogHeader className="lg:px-24 md:px-40 md:py-10 px-4 py-8 space-y-2  text-start w-full">
                        <DialogTitle className="text-orange md:text-8xl text-5xl font-semibold ">
                            {project.title}
                        </DialogTitle>
                        <DialogDescription className="text-black-300 md:text-4xl text-2xl font-semibold md:mb-12 mb-6">
                            {project.subtitle}
                        </DialogDescription>
                    </DialogHeader>

                    <article className="flex lg:flex-row flex-col lg:px-0 md:px-20 px-4 md:space-x-8 justify-between items-start h-full w-full  ">
                        <span className="w-[700px] pl-24 border-t-[3px] border-black-400">
                            <p className="whitespace-pre-line font-sans 2xl:text-lg text-base text-pretty text-black-100 h-fit pt-8">
                                {project.description}
                            </p>
                        </span>
                        <div className="flex lg:flex-row">
                            {project.responsiveProject && (
                                <span className="rounded-lg translate-y-28 translate-x-20 shadow-xl overflow-hidden h-[400px] w-[200px] z-30">
                                    <Image
                                        src={project.shutter2}
                                        // width={214}
                                        // height={446}
                                        alt=""
                                        className="rounded-lg"
                                        fill
                                        sizes="100vw"
                                    />
                                </span>
                            )}
                            <span className="relative 2xl:w-[800px] w-[600px] h-auto">
                                <Image
                                    src={project.shutter}
                                    // width={800}
                                    // height={450}
                                    fill
                                    alt="Gedef"
                                    className="z-20"
                                />
                            </span>
                        </div>
                    </article>
                    <br />
                    <br />
                    <br />
                    <br />
                    <article className="flex lg:flex-row md:flex-row flex-col-reverse w-full justify-between items-center md:space-x-8 lg:px-24 xl:mt-20 mt-8 ">
                        <div className="w-full  ">
                            {project.technologies && (
                                <div className="relative h-fit w-[700px] text-pretty">
                                    <h3 className="text-orange md:text-3xl text-2xl font-semibold mb-6">
                                        Tecnologías y aptitudes:
                                    </h3>
                                    {project.technologiesIntro && (
                                        <p className="font-sans md:text-lg md:leading-8 text-base text-black-100 w-full">
                                            {project.technologiesIntro}
                                        </p>
                                    )}
                                    <div className="flex md:flex-col flex-row lg:flex-row md:space-x-4 md:space-y-4 space-y-2 flex-wrap items-end uppercase text-sm text-green md:mt-10 mt-4">
                                        {project.technologies.map((tec) => {
                                            return (
                                                <div
                                                    key={tec}
                                                    className="py-1 px-4 border border-green rounded-full h-fit whitespace-nowrap md:mr-0 mr-2"
                                                >
                                                    {tec}
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="w-fit ">
                            <CarouselCustom images={project.images} />
                        </div>
                    </article>
                    <br />
                    <br />
                    <br />
                    <br />
                    {(project.description2 || project.acquiredKnowledge) && (
                        <article className="flex flex-row px-24 w-full items-start">
                            {project.description2 && (
                                <span className="border border-black-300 rounded p-10 w-[700px]">
                                    <p className="font-sans text-lg leading-8 text-black-100 text-pretty">
                                        {project.description2}
                                    </p>
                                </span>
                            )}
                            {project.acquiredKnowledge && (
                                <p className="font-sans text-lg leading-8 text-black-100 border-t border-b border-black-400 py-4 px-40">
                                    {project.acquiredKnowledge}
                                </p>
                            )}
                        </article>
                    )}
                    <br />
                    <br />
                    <br />
                    <br />
                    <DialogFooter></DialogFooter>
                </span>
            </DialogContent>
        </Dialog>
    );
}
