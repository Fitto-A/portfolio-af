import GedefTest from '@/assets/gedef/gedef-login-test2.jpg';
import GedefDashboard from '@/assets/gedef/mobile/Dashboard.png';
import SiriusDashboard from '@/assets/sirius/Dashboard1.png';
import Avatar from '@/assets/Avatar.jpg';

export const HomeProjects = [
    {
        key: 'gedef',
        image1: GedefDashboard,
        image2: GedefTest,
        technologies: ['React', 'C#', 'SQL', 'Reporting Services', 'Material UI'],
        technologiesAbbreviated: ['React', 'C#', 'SQL', 'SSRS', 'Material UI'],
    },
    {
        key: 'sirius',
        image1: SiriusDashboard,
        image2: GedefTest,
        technologies: ['React', 'Next js', 'Tailwind', 'Node js', 'SQL', 'SSRS'],
        technologiesAbbreviated: ['React', 'Next js', 'Node js', 'Tailwind', 'SQL', 'SSRS'],
    },
];

export const AboutData = {
    avatar: Avatar,
};

export const getHomeProjectsWithTranslations = (staticProjects, translations) =>
    staticProjects.map((project) => ({
        ...project,
        ...translations[project.key],
    }));
