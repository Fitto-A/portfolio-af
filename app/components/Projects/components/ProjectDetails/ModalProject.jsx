import React from 'react';
import { ProjectDetailsCotainer } from '../ProjectDetailsCotainer';
import { ScrollReveal } from '@/components/customComponents/scrollReveal/ScrollReveal';
import VideoContainer from './VideoContainer';
import ProjectTitle from './ProjectTitle';
import ProjectOverview from './ProjectOverview';

export const ModalProject = ({ active, id }) => {
    return (
        <span className="animateBorderBox outline-none">
            <div className="flex flex-col justify-between space-y-20 py-10 w-full max-h-[96vh] overflow-y-auto ">
                <ProjectTitle active={active} id={id} />

                {/* <div className="h-full">
                    <ScrollReveal content={active.details} active={active} id={id} />
                </div> */}
                <section className="flex flex-col items-start justify-start space-y-4 w-full m-auto mt-12 ">
                    <ProjectOverview project={active} id={id} />
                </section>

                <VideoContainer video={active.video} />

                <div className="h-full">
                    <ProjectDetailsCotainer images={active.images} />
                </div>
            </div>
        </span>
    );
};
