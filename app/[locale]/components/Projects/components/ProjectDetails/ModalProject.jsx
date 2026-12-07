import React from 'react';
import { ProjectDetailsCotainer } from '../ProjectDetailsCotainer';
import VideoContainer from './VideoContainer';
import ProjectTitle from './ProjectTitle';
import ProjectOverview from './ProjectOverview';
import ProjectHorizontalScroll from './ProjectHorizontalScroll';
import KeyContributions from './KeyContributions';

export const ModalProject = ({ active, id }) => {
    return (
        <span className="animateBorderBox outline-none">
            <div className="flex flex-col justify-between space-y-20 py-10 w-full max-h-[96vh] overflow-y-auto ">
                <ProjectTitle active={active} id={id} />

                <section className="flex flex-col items-start justify-start space-y-4 w-full m-auto mt-12 ">
                    <ProjectOverview project={active} id={id} />
                </section>
                {active.keyContributions?.length > 0 && (
                    <section className="flex flex-col items-start justify-start space-y-4 w-full m-auto">
                        <KeyContributions project={active} id={id} />
                    </section>
                )}

                <ProjectHorizontalScroll project={active} id={id} />

                <VideoContainer video={active.video} />

                <div className="h-full">
                    <ProjectDetailsCotainer images={active.images} />
                </div>
            </div>
        </span>
    );
};
