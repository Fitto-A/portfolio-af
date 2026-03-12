import React from 'react';
import ProjectCard from './ProjectCard';
import ProjectsList from './ProjectsList';
import { BackgroundGradientAnimation } from '@/components/customComponents/BgGradientAnim/BgGradienAnim';

export default function ProjectsListContainer() {
    return (
        // <main className="bg-reflection-2 border border-black-200 p-12 overflow-x-hidden 2xl:max-w-[1400px] max-w-7xl m-auto ">
        <main className="bg-black-600 border border-black-200 p-12 overflow-x-hidden 2xl:max-w-[1400px] max-w-7xl m-auto ">
            <h1 className="text-black-300 text-2xl font-medium text-center w-full mb-8">PROYECTOS SELECCIONADOS</h1>
            <ProjectsList />
        </main>
    );
}
