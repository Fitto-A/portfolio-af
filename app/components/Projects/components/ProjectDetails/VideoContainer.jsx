import React from 'react';
import ProjectVideo from './ProjectVideo';

export default function VideoContainer({ video }) {
    if (!video) return null;

    return (
        <div className="flex flex-row 2xl:gap-28 gap-16 justify-center items-center w-full py-8">
            <ProjectVideo video={video.url} />
            <div className="flex flex-col gap-4 max-w-xl">
                <h2 className="text-2xl font-bold text-black-200">{video.title}</h2>
                <p className="text-base text-white whitespace-normal ">{video.description}</p>
            </div>
        </div>
    );
}
