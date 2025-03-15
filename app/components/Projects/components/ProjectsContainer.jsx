import React from 'react';
import { ProjectsData } from '@/data/projectsData';
import ProjectCard from './ProjectCard';
import ExpandibleCard from './ExpandibleCard';

export default function ProjectsContainer() {
    return (
        <main className="bg-black-500 border border-black-200 p-12 overflow-x-hidden max-w-7xl m-auto m-8">
            <h1 className="text-lg text-black-300 text-center w-full font-sans mb-12">PROYECTOS SELECCIONADOS</h1>
            <ExpandibleCard ProjectsData={ProjectsData} />
            {/* {ProjectsData.map((project, index) => {
                return <ProjectCard key={index} project={project} />;
            })} */}
        </main>
    );
}
