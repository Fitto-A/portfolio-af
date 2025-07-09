import React from 'react';

export default function ProjectVideo({ video }) {
    if (!video) return null;

    return (
        <div className="flex justify-center items-center w-fit">
            {/* Contenedor del celular */}
            <div className="relative max-w-[320px] w-full">
                {/* Marco del celular */}
                <div className="relative bg-gray-900 rounded-[2rem] p-1.5 shadow-2xl border-2 border-gray-800">
                    {/* Pantalla del celular */}
                    <div className="relative bg-black rounded-[1.5rem] overflow-hidden aspect-[9/18]">
                        {/* Notch (muesca superior) */}
                        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-16 h-3 bg-black rounded-b-2xl z-10"></div>

                        {/* Video */}
                        <video
                            src={video}
                            autoPlay
                            muted
                            loop
                            className="w-full h-full object-contain rounded-[1.5rem]"
                            // controls
                        />
                    </div>

                    {/* Botones laterales volúmen */}
                    <div className="absolute -right-0.5 top-1/4 w-0.5 h-6 bg-gray-700 rounded-r-full"></div>
                    <div className="absolute -right-0.5 top-1/4 w-0.5 h-6 bg-gray-700 rounded-r-full mt-8"></div>

                    {/* Botón lateral bloqueo */}
                    <div className="absolute -right-0.5 top-1/2 transform -translate-y-1/2 w-0.5 h-8 bg-gray-700 rounded-l-full"></div>
                </div>

                {/* Sombra del celular */}
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-3/4 h-2 bg-black/20 rounded-full blur-lg"></div>
            </div>
        </div>
    );
}
