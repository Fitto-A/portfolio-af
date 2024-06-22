import GedefLogin from '../assets/gedef/gedef-login-mobile.png';
import GedefHome from '../assets/gedef/gedef-home.png';
import GedefTest from '@/assets/gedef/gedef-login-test2.jpg';
import Avatar from '@/assets/Avatar.jpg';

export const HomeProjects = [
    {
        image1: GedefLogin,
        image2: GedefTest,
        title: 'GEDEF',
        subtitle: 'Aplicación de Gestión de flota',
        description:
            'Armado de flota y registro de pesca de buques pesqueros. Gestión de distintos reportes dinámicos. Entre otras funcionalidades.',
        technologies: ['React', 'C#', 'SQL', 'Reporting Services', 'Material UI'],
    },
    {
        image1: GedefLogin,
        image2: GedefTest,
        title: 'Venta Mayorista',
        subtitle: 'Gestor de pedidos mayoristas Marechiare',
        description:
            'Gestión de armado de flota de buques pesqueros. Registro de pesca. Envío de distintos reportes personalizados por email. ',
        technologies: ['React', 'Next js', 'Tailwind'],
    },
];

export const AboutData = {
    avatar: Avatar,
    description: `Tengo más de 3 años de experiencia en desarrollo de webs, sistemas y aplicaciones. He abordado proyectos de forma freelance, con objetivos puntuales y donde se logró a través de un feedback con el cliente, llegar a un resultado esperado. 

    Desde el año 2022, estoy trabajando en el área de sistemas de una empresa pesquera. Donde principalmente, formé parte del desarrollo de 2 sistemas que se utilizan hoy en día para distintas gestiones dentro de la empresa. Y un tercer sistema que está siendo desarrollado.
    `,
};
