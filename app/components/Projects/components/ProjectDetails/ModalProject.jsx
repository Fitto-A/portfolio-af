import React from 'react';
import { ProjectDetailsCotainer } from '../ProjectDetailsCotainer';
import { ScrollReveal } from '@/components/customComponents/scrollReveal/ScrollReveal';
import VideoContainer from './VideoContainer';
import ProjectTitle from './ProjectTitle';

export const ModalProject = ({ active, id }) => {
    return (
        <span className="animateBorderBox outline-none">
            <div className="flex flex-col justify-between space-y-12 py-10 w-full max-h-[96vh] overflow-y-auto ">
                <ProjectTitle active={active} id={id} />

                <div className="h-full">
                    <ScrollReveal content={active.details} active={active} id={id} />
                </div>

                <VideoContainer video={active.video} />

                <div className="h-full">
                    <ProjectDetailsCotainer images={active.images} />
                </div>
            </div>
        </span>
    );
};
