import GedefLogin from '@/assets/gedef/gedef-login-mobile.png';
import GedefHome from '@/assets/gedef/gedef-home.png';
import EditarFrancos from '@/assets/gedef/galeria/Editar francos - GEDEF.jpg';
import PartesPesca from '@/assets/gedef/galeria/Partes de pesca de marea - GEDEF.jpg';
import KPI from '@/assets/gedef/galeria/Reportes interfaz - GEDEF.jpg';
import KPI2 from '@/assets/gedef/galeria/Reportes interfaz 2 - GEDEF.jpg';

import GedefPortada from '@/assets/gedef/Gedef-Homepage.jpg';
import Welcome from '@/assets/gedef/welcome.webp';
import GestionMareas from '@/assets/gedef/gestion-mareas.jpg';
import DetailsMarea from '@/assets/gedef/details.jpg';
import GedefArmadoMyD from '@/assets/gedef/Armado-mobile-y-desktop.png';
import GedefHomeMobile from '@/assets/gedef/galeria/Gedef-homepage-mobile.png';
import GedefArmadoMobile from '@/assets/gedef/galeria/Gedef-armado-mobile.png';
import GedefPartePesca from '@/assets/gedef/galeria/Gedef-parte-pesca.jpg';

import SiriusDashboard from '@/assets/sirius/Dashboard.png';
import SiriusPortada from '@/assets/sirius/portada-sirius.jpg';

import WebGrupoVerazHero from '@/assets/webGrupoVeraz/Hero.png';
import WebGrupoPesca from '@/assets/webGrupoVeraz/Pesca.png';

const detailImages = [GedefArmadoMyD, Welcome, GestionMareas, DetailsMarea];

export const ProjectsData = [
    {
        id: 0,
        key: 'webGrupoVeraz',
        images: [],
        shutter: WebGrupoVerazHero,
        shutter2: WebGrupoPesca,
        link: 'https://grupoveraz.com.ar',
        technologies: ['React', 'Next js', 'Tailwind', 'Gsap'],
        overviewVideo: { url: '/videos/WebDashboardVideo.mp4' },
        overviewVideo2: { url: '/videos/WebAboutVideo.mp4' },
    },
    {
        id: 1,
        key: 'gedef',
        images: [
            GedefHomeMobile,
            EditarFrancos,
            KPI2,
            GedefPartePesca,
            PartesPesca,
            KPI,
            GedefArmadoMobile,
            GedefHomeMobile,
            GedefPartePesca,
        ],
        shutter: GedefPortada,
        shutter2: DetailsMarea,
        video: { url: '/videos/VideoGedef.mp4' },
        detailImages,
        technologies: ['React', '.Net', 'SQL', 'Reporting Services', 'TanStack Query', 'Material UI'],
        acquiredKnowledge: false,
        responsiveProject: true,
        overviewVideo: { url: '/videos/VideoGedef.mp4', responsive: true },
    },
    {
        id: 2,
        key: 'sirius',
        images: [],
        shutter: SiriusDashboard,
        technologies: ['React', 'Next js', 'Tailwind', 'Shadcn', 'Node js', 'SQL'],
    },
    {
        id: 5,
        key: 'ventaMayorista',
        images: [GedefLogin, GedefHome, GedefLogin],
        shutter: GedefLogin,
        technologies: ['React', 'Next js', 'Tailwind'],
    },
    {
        id: 3,
        key: 'educaPrevisional',
        images: [GedefLogin, GedefHome, GedefLogin],
        technologies: ['React', 'C#', 'SQL', 'Reporting Services', 'Material UI'],
    },
    {
        id: 4,
        key: 'carroDeCompras',
        images: [GedefLogin, GedefHome, GedefLogin],
        technologies: ['React', 'C#', 'SQL', 'Reporting Services', 'Material UI'],
    },
];

// Une datos estáticos y traducciones por `key`. `video` se mezcla campo a campo y
// `details[i]` recibe `detailImages[i]` por posición.
export const getProjectsWithTranslations = (staticProjects, translations) =>
    staticProjects.map((project) => {
        const t = translations[project.key] || {};
        const merged = { ...project, ...t };

        if (t.video && project.video) {
            merged.video = { ...project.video, ...t.video };
        }

        if (t.details && project.detailImages) {
            merged.details = t.details.map((detail, i) => ({
                ...detail,
                image: project.detailImages[i],
            }));
        }

        return merged;
    });
