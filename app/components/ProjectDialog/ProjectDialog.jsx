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
        <Dialog>
            <DialogTrigger asChild>
                <CustomButton>Ver Más</CustomButton>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[96%] max-w-full overflow-x-hidden">
                <DialogHeader className="md:px-40 md:py-10 px-4 py-8 space-y-2 ">
                    <DialogTitle className="text-orange md:text-8xl text-5xl font-semibold ">
                        {project.title}
                    </DialogTitle>
                    <DialogDescription className="text-black-300 md:text-4xl text-2xl font-semibold md:mb-12 mb-6">
                        {project.subtitle}
                    </DialogDescription>
                </DialogHeader>
                <article className="flex lg:flex-row flex-col md:px-20 px-4 md:space-x-8 justify-between items-center ">
                    <div className="flex lg:flex-row space-x-2 mb-10">
                        {/* //TODO: Cambiar por Carousel de 2 */}
                        {/* <Image src={project.shutter} height={450} alt="" className="" /> */}
                        <Image src={project.shutter2} height={450} alt="" className="" />
                    </div>
                    <p className="whitespace-pre-line font-sans md:text-lg md:leading-8 text-base text-black-100 border-t border-b border-black-400 max-w-lg h-fit py-4">
                        {project.description}
                    </p>
                </article>
                <br />
                <br />
                <article className="flex md:flex-row flex-col-reverse sm:max-w-[96%] max-w-full justify-between items-center md:space-x-12">
                    <div className="max-w-3xl w-full ">
                        {project.technologies && (
                            <div className="border-t border-b border-black-300 md:p-8 p-4 relative h-fit md:pl-40 ">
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
                    <div className="2xl:max-w-7xl lg:max-w-xl px-4 md:mb-0 mb-8">
                        {/* <Slider images={project.images} /> */}
                        <CarouselCustom images={project.images} />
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
                <DialogFooter></DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
