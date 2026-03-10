import GedefLogin from '../assets/gedef/gedef-login-mobile.png';
import GedefHome from '../assets/gedef/gedef-home.png';
import GedefTest from '@/assets/gedef/gedef-login-test2.jpg';
//  GEDEF
import GedefDashboard from '@/assets/gedef/mobile/Dashboard.png';
// SIRIUS
import SiriusDashboard from '@/assets/sirius/Dashboard1.png';
import Avatar from '@/assets/Avatar.jpg';

export const HomeHeroDescription = {
    title: 'Agustin Fittipaldi',
    subtitle: 'Software Developer',
    description: `Con +5 años de experiencia en desarrollo web, diseño y construyo plataformas completas:
            planificación, arquitectura y experiencia de usuario. Mi objetivo es crear sistemas robustos,
                        escalables y orientados a brindar soluciones claras y eficientes.
    `,
};

export const HomeProjects = [
    {
        image1: GedefDashboard,
        image2: GedefTest,
        title: 'GEDEF',
        subtitle: 'Aplicación de Gestión de flota',
        description: `
Sistema interno de gestión de flota utilizado para registrar buques, gestionar operaciones pesqueras y generar informes dinámicos.

Desarrollado principalmente por mí utilizando .NET Web API, SQL Server y React para una interfaz web moderna.`,
        technologies: ['React', 'C#', 'SQL', 'Reporting Services', 'Material UI'],
        technologiesAbbreviated: ['React', 'C#', 'SQL', 'SSRS', 'Material UI'],
        role: 'Lead Developer',
    },
    {
        image1: SiriusDashboard,
        image2: GedefTest,
        title: 'SIRIUS',
        subtitle: 'Sistema de seguimiento de operarios y producción',
        description: `Plataforma interna utilizada para realizar un seguimiento de las fichadas de los empleados, la asignación de sectores y tareas, y los pesos de producción en múltiples sectores de la planta.

Incluye escaneo de códigos QR, integraciones de básculas, visualización de mapas de calor de la distribución de operarios y generación automática de informes.`,
        technologies: ['React', 'Next js', 'Tailwind', 'Node js', 'SQL', 'SSRS'],
        technologiesAbbreviated: ['React', 'Next js', 'Node js', 'Tailwind', 'SQL', 'SSRS'],
        role: 'Frontend Lead / Full Stack Contributor',
    },
];

export const AboutData = {
    avatar: Avatar,
    description: `Tengo +5 años de experiencia en desarrollo de webs, sistemas y aplicaciones. He abordado proyectos de forma freelance, con objetivos puntuales y donde se logró a través de un feedback con el cliente, llegar a un resultado esperado. 

    Desde el año 2022, estoy trabajando en el área de sistemas de una empresa pesquera. Donde principalmente, formé parte del desarrollo de 2 sistemas que se utilizan hoy en día para distintas gestiones dentro de la empresa. Y un tercer sistema que está siendo desarrollado.
    `,
};
