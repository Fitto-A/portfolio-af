'use client';
import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { useTranslations } from 'next-intl';
import LogoImage from '@/assets/monogramaAF2.svg';
import { HomeProjects, getHomeProjectsWithTranslations } from '@/data/data';

const SLIDE_INTERVAL = 4000;

// Cada captura se descubre de izquierda a derecha sobre la anterior, siguiendo al monograma.
function Screenshot({ project, index, count, progress, alt, hidden, tick, reduceMotion }) {
    const current = tick % project.images.length;
    const previous = (tick - 1) % project.images.length;

    const reveal = useTransform(progress, (value) =>
        index === 0 ? 1 : Math.min(Math.max(value * (count - 1) - (index - 1), 0), 1)
    );
    const clipPath = useTransform(reveal, (value) => `inset(0 ${(1 - value) * 100}% 0 0)`);
    const edgePosition = useTransform(reveal, (value) => `${value * 100}%`);
    const edgeOpacity = useTransform(reveal, (value) => (value > 0.005 && value < 0.995 ? 1 : 0));

    return (
        <>
            <motion.div className="absolute inset-0 isolate" style={{ clipPath }} aria-hidden={hidden}>
                {/* La foto actual se revela sobre la anterior, igual que al cambiar de proyecto. */}
                {project.images.map((image, position) => (
                    <motion.div
                        key={image.src}
                        className="absolute inset-0 bg-black-450"
                        style={{ zIndex: position === current ? 2 : position === previous ? 1 : 0 }}
                        initial={false}
                        animate={{
                            clipPath:
                                position === current && tick > 0 && !reduceMotion
                                    ? ['inset(0% 100% 0% 0%)', 'inset(0% 0% 0% 0%)']
                                    : 'inset(0% 0% 0% 0%)',
                        }}
                        transition={{ duration: position === current ? 0.8 : 0, ease: 'easeInOut' }}
                        aria-hidden={position !== current}
                    >
                        <Image
                            src={image}
                            alt={alt}
                            fill
                            priority={index === 0 && position === 0}
                            sizes="(min-width: 1024px) 60vw, 100vw"
                            className="object-cover object-left-top"
                        />
                    </motion.div>
                ))}
            </motion.div>
            {/* Borde del revelado: solo se ve mientras la captura está a medio descubrir. */}
            <motion.div
                aria-hidden="true"
                className="absolute inset-y-0 -ml-0.5 w-1 bg-green"
                style={{ left: edgePosition, opacity: edgeOpacity }}
            />
        </>
    );
}

export default function HeroShowcase() {
    const t = useTranslations();
    // El orden de HomeProjects es el orden de las paradas del recorrido.
    const projects = getHomeProjectsWithTranslations(HomeProjects, t.raw('homeProjects'));
    const lastIndex = projects.length - 1;

    const [activeIndex, setActiveIndex] = useState(0);
    const [trackWidth, setTrackWidth] = useState(0);
    const trackRef = useRef(null);
    const dragging = useRef(false);
    const hasMoved = useRef(false);
    const reduceMotion = useReducedMotion();

    const x = useMotionValue(0);
    const progress = useMotionValue(0);
    const active = projects[activeIndex];

    // Cada proyecto recuerda en qué foto quedó; solo avanza el que está a la vista.
    const [ticks, setTicks] = useState({});
    const [paused, setPaused] = useState(false);
    const activeKey = active.key;

    useEffect(() => {
        if (paused || reduceMotion) return;
        const interval = setInterval(() => {
            setTicks((previous) => ({ ...previous, [activeKey]: (previous[activeKey] || 0) + 1 }));
        }, SLIDE_INTERVAL);
        return () => clearInterval(interval);
    }, [activeKey, paused, reduceMotion]);

    useEffect(() => {
        const observer = new ResizeObserver(([entry]) => setTrackWidth(entry.contentRect.width));
        observer.observe(trackRef.current);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        return x.on('change', (value) => progress.set(trackWidth ? value / trackWidth : 0));
    }, [x, progress, trackWidth]);

    const stopPosition = (index) => (lastIndex ? (index / lastIndex) * trackWidth : 0);

    const moveTo = (index) => {
        setActiveIndex(index);
        hasMoved.current = true;
        animate(x, stopPosition(index), reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 140, damping: 22 });
    };

    // Reubica el monograma cuando cambia el ancho de la línea.
    useEffect(() => {
        x.set(stopPosition(activeIndex));
        progress.set(lastIndex ? activeIndex / lastIndex : 0);
    // Solo al cambiar el ancho: los cambios de parada ya los anima moveTo.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [trackWidth]);

    // Un único empujón al cargar para mostrar que el monograma se puede arrastrar.
    useEffect(() => {
        if (!trackWidth || reduceMotion) return;
        const timeout = setTimeout(() => {
            if (!hasMoved.current) animate(x, [0, 36, 0], { duration: 1.1, ease: 'easeInOut' });
        }, 1200);
        return () => clearTimeout(timeout);
    }, [trackWidth, reduceMotion, x]);

    const nearestStop = () => (trackWidth ? Math.round((x.get() / trackWidth) * lastIndex) : 0);

    return (
        <div className="flex w-full min-w-0 flex-col gap-5">
            <div
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                className="relative isolate aspect-[16/10] w-full overflow-hidden rounded-xl border border-black-200 bg-black-450 shadow-2xl">
                {projects.map((project, index) => (
                    <Screenshot
                        key={project.key}
                        project={project}
                        index={index}
                        count={projects.length}
                        progress={progress}
                        alt={t('hero.screenshotAlt', { project: project.title })}
                        hidden={index !== activeIndex}
                        tick={ticks[project.key] || 0}
                        reduceMotion={reduceMotion}
                    />
                ))}
            </div>

            <div role="group" aria-label={t('hero.chooseProject')}>
                {/* El margen lateral deja lugar al monograma en las puntas. */}
                <div className="px-6">
                    <div ref={trackRef} className="relative h-12">
                        <div className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-black-200" />
                        <motion.div
                            className="absolute left-0 top-1/2 h-0.5 w-full origin-left -translate-y-1/2 bg-green"
                            style={{ scaleX: progress }}
                        />
                        {projects.map((project, index) => (
                            <span
                                key={project.key}
                                className="absolute top-1/2 -ml-1.5 -mt-1.5 h-3 w-3 rounded-full bg-black-250"
                                style={{ left: `${lastIndex ? (index / lastIndex) * 100 : 0}%` }}
                            />
                        ))}
                        <motion.div
                            aria-hidden="true"
                            drag="x"
                            dragConstraints={{ left: 0, right: trackWidth }}
                            dragElastic={0}
                            dragMomentum={false}
                            style={{ x }}
                            onDragStart={() => {
                                dragging.current = true;
                                hasMoved.current = true;
                            }}
                            onDrag={() => dragging.current && setActiveIndex(nearestStop())}
                            onDragEnd={() => {
                                dragging.current = false;
                                moveTo(nearestStop());
                            }}
                            className="absolute left-0 top-0 -ml-6 flex h-12 w-12 cursor-grab items-center justify-center rounded-full border-2 border-green bg-black-500 shadow-lg active:cursor-grabbing"
                        >
                            <LogoImage className="pointer-events-none h-6 w-7" />
                        </motion.div>
                    </div>
                </div>

                <div className="mt-2 flex items-start justify-between gap-2">
                    {projects.map((project, index) => (
                        <React.Fragment key={project.key}>
                            {/* Hito intermedio de la operación: solo tiene sentido entre dos paradas. */}
                            {projects.length === 2 && index === 1 && (
                                <span className="pt-1 text-sm text-black-100 opacity-70">{t('hero.midStage')}</span>
                            )}
                            <button
                                type="button"
                                aria-pressed={index === activeIndex}
                                onClick={() => moveTo(index)}
                                className={`flex flex-col rounded-md px-2 py-1 transition-colors hover:text-green ${
                                    index === 0 ? 'items-start text-left' : 'items-end text-right'
                                } ${index === activeIndex ? 'text-white' : 'text-black-100'}`}
                            >
                                <span className="text-sm">{project.stage}</span>
                                <span
                                    className={`text-lg font-extrabold ${index === activeIndex ? 'text-green' : ''}`}
                                >
                                    {project.title}
                                </span>
                            </button>
                        </React.Fragment>
                    ))}
                </div>
            </div>

            {/* Alto mínimo para que cambiar de sistema no mueva el contenido de abajo. */}
            <div className="min-h-[5.5rem] max-w-xl text-black-100">
                <p className="text-base leading-relaxed">{active.summary}</p>
                <p className="mt-1 text-sm text-green">{active.role}</p>
            </div>
        </div>
    );
}
