import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ProjectDetailsCotainer } from './ProjectDetailsCotainer';
import { ScrollReveal } from '@/components/customComponents/scrollReveal/ScrollReveal';

export const ModalProject = ({ active, id }) => {
    return (
        <span className="animateBorderBox outline-none">
            <div className="flex flex-col justify-between space-y-12 py-10  w-full max-h-[90vh] overflow-y-auto ">
                <div className="flex justify-between items-center ">
                    <div className="text-center w-full">
                        <motion.h3 layoutId={`title-${active.title}-${id}`} className="text-6xl text-green font-bold">
                            {active.title}
                        </motion.h3>
                        <motion.p
                            layoutId={`subtitle-${active.subtitle}-${id}`}
                            className="text-black-300 text-3xl font-semibold"
                        >
                            {active.subtitle}
                        </motion.p>
                    </div>
                </div>
                <div className="flex flex-row justify-between space-x-8 w-full px-12">
                    <motion.div layoutId={`image-${active.title}-${id}`}>
                        <div className="relative right-0 flex justify-end w-full">
                            <Image
                                src={active.shutter2}
                                alt={active.title}
                                height={300}
                                width={432}
                                className="flex bottom-0"
                            />
                        </div>
                    </motion.div>
                </div>
                <div className="h-full">
                    <ScrollReveal content={exampleContent} />
                </div>

                {/* //! ??? */}
                {/* <div className="pt-4 relative px-4">
                    <motion.div
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-neutral-600 text-xs md:text-sm lg:text-base h-40 md:h-fit pb-10 flex flex-col items-start gap-4 overflow-auto dark:text-neutral-400 [mask:linear-gradient(to_bottom,white,white,transparent)] [scrollbar-width:none] [-ms-overflow-style:none] [-webkit-overflow-scrolling:touch]"
                    >
                        {typeof active.content === 'function' ? active.content() : active.content}
                    </motion.div>
                </div> */}
                <div className="h-full">
                    <ProjectDetailsCotainer images={active.images} />
                </div>
            </div>
        </span>
    );
};

const exampleContent = [
    {
        title: 'Collaborative Editing',
        description:
            'Work together in real time with your team, clients, and stakeholders. Collaborate on documents, share ideas, and make decisions quickly. With our platform, you can streamline your workflow and increase productivity.',
        content: (
            <div className="h-full w-full bg-[linear-gradient(to_bottom_right,var(--cyan-500),var(--emerald-500))] flex items-center justify-center text-white">
                Collaborative Editing
            </div>
        ),
    },
    {
        title: 'Real time changes',
        description:
            'See changes as they happen. With our platform, you can track every modification in real time. No more confusion about the latest version of your project. Say goodbye to the chaos of version control and embrace the simplicity of real-time updates.',
        content: (
            <div className="h-full w-full  flex items-center justify-center text-white">
                {/* <Image
                    src="/linear.webp"
                    width={300}
                    height={300}
                    className="h-full w-full object-cover"
                    alt="linear board demo"
                /> */}
            </div>
        ),
    },
    {
        title: 'Version control',
        description:
            "Experience real-time updates and never stress about version control again. Our platform ensures that you're always working on the most recent version of your project, eliminating the need for constant manual updates. Stay in the loop, keep your team aligned, and maintain the flow of your work without any interruptions.",
        content: (
            <div className="h-full w-full bg-[linear-gradient(to_bottom_right,var(--orange-500),var(--yellow-500))] flex items-center justify-center text-white">
                Version control
            </div>
        ),
    },
    {
        title: 'Running out of content',
        description:
            "Experience real-time updates and never stress about version control again. Our platform ensures that you're always working on the most recent version of your project, eliminating the need for constant manual updates. Stay in the loop, keep your team aligned, and maintain the flow of your work without any interruptions.",
        content: (
            <div className="h-full w-full bg-[linear-gradient(to_bottom_right,var(--cyan-500),var(--emerald-500))] flex items-center justify-center text-white">
                Running out of content
            </div>
        ),
    },
];
