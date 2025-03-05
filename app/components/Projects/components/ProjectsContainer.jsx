import React from 'react';
import { ProjectsData } from '@/data/projectsData';
import ProjectCard from './ProjectCard';

export default function ProjectsContainer() {
    return (
        <main className="bg-black-500 border border-black-200 p-12 overflow-x-hidden m-8 max-w-7xl m-auto">
            <h1 className="text-lg text-black-300 text-center w-full font-sans mb-12">PROYECTOS SELECCIONADOS</h1>
            {ProjectsData.map((project, index) => {
                return <ProjectCard key={index} project={project} />;
            })}
        </main>
    );
}
