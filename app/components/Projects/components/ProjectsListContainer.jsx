import React from 'react';
import ProjectCard from './ProjectCard';
import ProjectsList from './ProjectsList';
import { BackgroundGradientAnimation } from '@/components/customComponents/BgGradientAnim/BgGradienAnim';

export default function ProjectsListContainer() {
    return (
        <main className="bg-reflection-2 border border-black-200 p-12 overflow-x-hidden max-w-7xl m-auto m-8">
            <h1 className="text-lg text-black-300 text-center w-full font-sans mb-12">PROYECTOS SELECCIONADOS</h1>
            <ProjectsList />
        </main>
    );
}
