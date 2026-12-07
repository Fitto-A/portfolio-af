import React from 'react';

export default function ProjectVideo({ video }) {
    if (!video) return null;

    // Mockup de celular hecho solo con CSS: marco, notch, botones laterales y sombra.
    return (
        <div className="flex justify-center items-center w-fit">
            <div className="relative max-w-[320px] w-full">
                <div className="relative bg-gray-900 rounded-[2rem] p-1.5 shadow-2xl border-2 border-gray-800">
                    <div className="relative bg-black rounded-[1.5rem] overflow-hidden aspect-[9/18]">
                        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-16 h-3 bg-black rounded-b-2xl z-10"></div>

                        <video
                            src={video}
                            autoPlay
                            muted
                            loop
                            className="w-full h-full object-contain rounded-[1.5rem]"
                        />
                    </div>

                    <div className="absolute -right-0.5 top-1/4 w-0.5 h-6 bg-gray-700 rounded-r-full"></div>
                    <div className="absolute -right-0.5 top-1/4 w-0.5 h-6 bg-gray-700 rounded-r-full mt-8"></div>

                    <div className="absolute -right-0.5 top-1/2 transform -translate-y-1/2 w-0.5 h-8 bg-gray-700 rounded-l-full"></div>
                </div>

                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-3/4 h-2 bg-black/20 rounded-full blur-lg"></div>
            </div>
        </div>
    );
}
