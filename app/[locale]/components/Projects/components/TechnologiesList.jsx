import React from 'react';

export default function TechnologiesList({ technologies }) {
    return (
        <div className="flex flex-row w-full text-green text-xs flex-wrap gap-2 justify-end">
            {technologies.map((tec) => {
                return (
                    <div key={tec} className="py-1 px-2 border border-green rounded-full h-fit ">
                        {tec}
                    </div>
                );
            })}
        </div>
    );
}
