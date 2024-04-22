import GedefLogin from '@/assets/gedef/gedef-login-mobile.png';
import GedefHome from '@/assets/gedef/gedef-home.png';
import ArmadoDeRoles from '@/assets/gedef/galeria/Armado de roles - GEDEF.jpg';
import ArmadoDeTripulacion from '@/assets/gedef/galeria/Armado de tripulación - GEDEF.jpg';
import DetallesMarea from '@/assets/gedef/galeria/Detalles de marea finalizada - GEDEF.jpg';
import EditarFrancos from '@/assets/gedef/galeria/Editar francos - GEDEF.jpg';
import FormPP from '@/assets/gedef/galeria/Formulario parte de pesca - GEDEF.jpg';
import PartesPesca from '@/assets/gedef/galeria/Partes de pesca de marea - GEDEF.jpg';
import KPI from '@/assets/gedef/galeria/Reportes interfaz - GEDEF.jpg';
import KPI2 from '@/assets/gedef/galeria/Reportes interfaz 2 - GEDEF.jpg';

export const ProjectsData = [
    {
        id: 1,
        images: [ArmadoDeRoles, ArmadoDeTripulacion, DetallesMarea, EditarFrancos, FormPP, PartesPesca, KPI, KPI2],
        shutter: GedefLogin,
        shutter2: GedefHome,
        title: 'GEDEF',
        subtitle: 'Aplicación de Gestión de flota',
        description: `Armado de flota y registro de pesca de buques pesqueros. Gestión de distintos reportes dinámicos. Entre otras funcionalidades. Armado de flota y registro de pesca de buques pesqueros.
        
        Gestión de distintos reportes dinámicos. Entre otras funcionalidades. Armado de flota y registro de pesca de buques pesqueros. Gestión de distintos reportes dinámicos. Entre otras funcionalidades.`,
        technologiesIntro:
            'Armado de flota y registro de pesca de buques pesqueros. Gestión de distintos reportes dinámicos. Entre otras funcionalidades. ',
        technologies: ['React', 'C#', 'SQL', 'Reporting Services', 'TanStack Query', 'Material UI'],
        description2: 'description 2? ',
        acquiredKnowledge: '',
    },
    {
        id: 2,
        images: [GedefLogin, GedefHome, GedefLogin],
        shutter: GedefLogin,
        title: 'Venta Mayorista',
        subtitle: 'Gestor de pedidos mayoristas Marechiare',
        description:
            'Gestión de armado de flota de buques pesqueros. Registro de pesca. Envío de distintos reportes personalizados por email. ',
        technologies: ['React', 'Next js', 'Tailwind'],
    },
    {
        id: 3,
        images: [GedefLogin, GedefHome, GedefLogin],
        title: 'Educa Previsional',
        subtitle: 'Plataforma de cursos online',
        description:
            'Es un proyecto en conjunto con (link de portfolio de Alan), donde desarrollamos una web de cursos online para un estudio de abogados. El usuario puede crearse una cuenta en la página, comprar cursos a través de mercado pago y ver los cursos desde la web.',
        technologies: ['React', 'C#', 'SQL', 'Reporting Services', 'Material UI'],
    },
    {
        id: 4,
        images: [GedefLogin, GedefHome, GedefLogin],
        title: 'Carro de compras',
        subtitle: 'Gestor de pedidos mayoristas Marechiare',
        description:
            'Gestión de armado de flota de buques pesqueros. Registro de pesca. Envío de distintos reportes personalizados por email. ',
        technologies: ['React', 'C#', 'SQL', 'Reporting Services', 'Material UI'],
    },
];
