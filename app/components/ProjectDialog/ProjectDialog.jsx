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
            <DialogContent className=" sm:max-w-[96%] max-w-full overflow-x-hidden outline-none w-full">
                <span className="animateBorderBox outline-none">
                    <DialogHeader className="lg:px-24 md:px-40 md:py-10 px-4 py-8 space-y-2  text-start w-full">
                        <DialogTitle className="text-orange md:text-8xl text-5xl font-semibold ">
                            {project.title}
                        </DialogTitle>
                        <DialogDescription className="text-black-300 md:text-4xl text-2xl font-semibold md:mb-12 mb-6">
                            {project.subtitle}
                        </DialogDescription>
                    </DialogHeader>

                    <article className="flex lg:flex-row flex-col lg:px-0 md:px-20 px-4 justify-between items-start h-full w-full md:space-x-32 z-40 ">
                        <span className="w-full pl-14 border-t-[3px] border-black-400">
                            <p className="whitespace-pre-line font-sans 2xl:text-lg text-base text-pretty text-black-100 h-fit pt-8">
                                {project.description}
                            </p>
                        </span>
                        <div className="flex flex-col">
                            <span className="relative w-[600px] hover:scale-110 cursor-zoom-in rounded-lg transition-500 z-20">
                                <Image src={project.shutter} alt="Gedef Descktop" />
                            </span>
                            {project.responsiveProject && (
                                <span className="-translate-y-60 -translate-x-20 shadow-xl overflow-hidden w-[200px] hover:scale-110 cursor-zoom-in rounded-lg transition-500 z-30">
                                    <Image src={project.shutter2} alt="GEDEF Mobile" />
                                </span>
                            )}
                        </div>
                    </article>

                    <article className="flex lg:flex-row md:flex-row flex-col-reverse w-full justify-between items-center md:space-x-16 lg:px-14 mt-32 -translate-y-60 ">
                        <div className="w-full">
                            {project.technologies && (
                                <div className="relative h-fit w-full text-pretty">
                                    <h3 className="text-orange md:text-3xl text-2xl font-semibold mb-6">
                                        Tecnologías y aptitudes:
                                    </h3>
                                    {project.technologiesIntro && (
                                        <p className="font-sans md:text-lg md:leading-8 text-base text-black-100 w-full">
                                            {project.technologiesIntro}
                                        </p>
                                    )}
                                    <div className="flex md:flex-col flex-row lg:flex-row flex-wrap items-end uppercase text-sm text-green md:mt-10 mt-4">
                                        {project.technologies.map((tec) => {
                                            return (
                                                <div
                                                    key={tec}
                                                    className="py-1 px-4 border border-green rounded-full h-fit whitespace-nowrap md:mr-4 md:mb-4 mt-2"
                                                >
                                                    {tec}
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="w-fit cursor-zoom-in ">
                            <CarouselCustom images={project.images} />
                        </div>
                    </article>

                    {(project.description2 || project.acquiredKnowledge) && (
                        <article className="flex flex-row px-14 w-full items-start md:space-x-16 mt-32 -translate-y-60 -mb-16">
                            <div className="w-fit cursor-zoom-in">
                                <CarouselCustom images={project.images} />
                            </div>
                            {project.description2 && (
                                <span className="border border-black-300 rounded p-10 w-full">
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

                    <DialogFooter></DialogFooter>
                </span>
            </DialogContent>
        </Dialog>
    );
}
