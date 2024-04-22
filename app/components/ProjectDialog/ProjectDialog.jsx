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
            <DialogContent className="sm:max-w-[96%] overflow-x-hidden">
                <DialogHeader className="px-40 py-10 space-y-2 ">
                    <DialogTitle className="text-orange text-8xl font-semibold ">{project.title}</DialogTitle>
                    <DialogDescription className="text-black-300 text-4xl font-semibold mb-12">
                        {project.subtitle}
                    </DialogDescription>
                </DialogHeader>
                <article className="flex lg:flex-row flex-col px-20 space-x-8 justify-between items-center">
                    <div className="flex lg:flex-row flex-col space-x-6">
                        <Image src={project.shutter} height={450} alt="" className="" />
                        <Image src={project.shutter2} height={450} alt="" className="" />
                    </div>
                    <p className="whitespace-pre-line font-sans text-lg leading-8 text-black-100 border-t border-b border-black-400 max-w-lg h-fit py-4">
                        {project.description}
                    </p>
                </article>
                <br />
                <br />
                <br />
                <br />
                <article className="flex flex-row sm:max-w-[96%] justify-between items-center space-x-12">
                    <div className="max-w-3xl w-full">
                        {project.technologies && (
                            <div className="border-t border-b border-black-300 p-8 relative h-fit pl-40 ">
                                <h3 className="text-orange text-3xl font-semibold mb-6">Tecnologías y aptitudes:</h3>
                                {project.technologiesIntro && (
                                    <p className="font-sans text-lg leading-8 text-black-100 w-full">
                                        {project.technologiesIntro}
                                    </p>
                                )}
                                <div className="flex flex-col lg:flex-row space-x-4 space-y-4 flex-wrap items-end uppercase text-sm text-green mt-10">
                                    {project.technologies.map((tec) => {
                                        return (
                                            <div
                                                key={tec}
                                                className="py-1 px-4 border border-green rounded-full h-fit whitespace-nowrap"
                                            >
                                                {tec}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </div>
                    <div>
                        <div className="2xl:max-w-7xl lg:max-w-xl px-4">
                            {/* <Slider images={project.images} /> */}
                            <CarouselCustom images={project.images} />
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
                <DialogFooter></DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
