import GedefTest from '@/assets/gedef/gedef-login-test2.jpg';
import GedefDashboard from '@/assets/gedef/Gedef-Homepage.jpg';
import SiriusDashboard from '@/assets/sirius/Dashboard1.png';
import SiriusPlantMap from '@/assets/sirius/Mapa-planta.png';
import GedefReports from '@/assets/gedef/galeria/Reportes interfaz - GEDEF.jpg';
import Avatar from '@/assets/Avatar.jpg';

export const HomeProjects = [
    {
        key: 'gedef',
        images: [GedefDashboard, GedefReports],
        technologies: ['React', 'C#', 'SQL', 'Reporting Services', 'Material UI'],
        technologiesAbbreviated: ['React', 'C#', 'SQL', 'SSRS', 'Material UI'],
    },
    {
        key: 'sirius',
        images: [SiriusDashboard, SiriusPlantMap],
        technologies: ['React', 'Next js', 'Tailwind', 'Node js', 'SQL', 'SSRS'],
        technologiesAbbreviated: ['React', 'Next js', 'Node js', 'Tailwind', 'SQL', 'SSRS'],
    },
];

export const HeroStack = ['React', 'Next.js', '.NET', 'Node.js', 'SQL Server'];

export const ContactData = {
    email: 'fittipaldi.ag@gmail.com',
    linkedin: 'https://www.linkedin.com/in/agustin-fittipaldi/',
    github: 'https://github.com/Fitto-A',
};

// Para activar el botón: copiar el PDF a public/cv/ y poner acá su ruta, por ejemplo '/cv/cv-es.pdf'.
export const CvFiles = {
    es: null,
    en: null,
};

export const AboutData = {
    avatar: Avatar,
};

export const getHomeProjectsWithTranslations = (staticProjects, translations) =>
    staticProjects.map((project) => ({
        ...project,
        ...translations[project.key],
    }));
