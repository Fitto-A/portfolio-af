import GedefLogin from '@/assets/gedef/gedef-login-mobile.png';
import GedefHome from '@/assets/gedef/gedef-home.png';
import ArmadoDeRoles from '@/assets/gedef/galeria/Armado de roles - GEDEF.jpg';
import ArmadoDeTripulacion from '@/assets/gedef/galeria/Armado de tripulación - GEDEF.jpg';
import DetallesMarea from '@/assets/gedef/galeria/Detalles de marea finalizada - GEDEF.jpg';
import EditarFrancos from '@/assets/gedef/galeria/Editar francos - GEDEF.jpg';
import PartesPesca from '@/assets/gedef/galeria/Partes de pesca de marea - GEDEF.jpg';
import KPI from '@/assets/gedef/galeria/Reportes interfaz - GEDEF.jpg';
import KPI2 from '@/assets/gedef/galeria/Reportes interfaz 2 - GEDEF.jpg';

// GEDEF
import GedefShutter from '@/assets/gedef/gedef-login-test2.jpg';
import GedefPortada from '@/assets/gedef/Gedef-Homepage.jpg';
import GedefMobile from '@/assets/gedef/gedef-mobile-01.png';
import GedefShutterMobile from '@/assets/gedef/gedefMobile.jpg';
import Welcome from '@/assets/gedef/welcome.webp';
import GestionMareas from '@/assets/gedef/gestion-mareas.jpg';
import DetailsMarea from '@/assets/gedef/details.jpg';
import Contexto from '@/assets/gedef/Contexto-y-problema-resuelto.jpg';
import GedefArmadoMyD from '@/assets/gedef/Armado-mobile-y-desktop.png';
import GedefHomeMobile from '@/assets/gedef/galeria/Gedef-homepage-mobile.png';
import GedefArmadoMobile from '@/assets/gedef/galeria/Gedef-armado-mobile.png';
import GedefPartePesca from '@/assets/gedef/galeria/Gedef-parte-pesca.jpg';

// SIRIUS
import SiriusPortada from '@/assets/sirius/portada-sirius.jpg';

//WEB GRUPO
import WebGrupoVerazHero from '@/assets/webGrupoVeraz/Hero.png';
import WebGrupoPesca from '@/assets/webGrupoVeraz/Pesca.png';

export const ProjectsData = [
    {
        id: 0,
        images: [],
        shutter: WebGrupoVerazHero,
        shutter2: WebGrupoPesca,
        title: 'Web Grupo Veraz',
        subtitle: '',
        intro: '',
        link: 'https://grupoveraz.com.ar',
        description: `Rediseño y desarrollo del sitio web corporativo del Grupo Veraz, un grupo integrado de la industria pesquera y naval.

        El proyecto se centró en la creación de una plataforma visual moderna capaz de comunicar las operaciones, la historia y el ecosistema industrial de la empresa a lo largo de toda la cadena de valor de la pesca.
        `,
        overview: `
        Rediseño y desarrollo completo del sitio web institucional del Grupo Veraz, un grupo empresarial integrado en la industria pesquera y naval Argentina. El objetivo del proyecto fue construir una plataforma moderna capaz de comunicar la magnitud del ecosistema productivo de la empresa, incluyendo sus operaciones de captura, elaboración, industria naval y distribución.
        `,
        overview2: `
        El sitio fue diseñado con un enfoque visual fuerte, utilizando imágenes impactantes y de gran calidad, transiciones modernas y una estructura narrativa que recorre la historia, la actividad y la proyección futura del grupo. La experiencia busca transmitir el universo operativo de la empresa y su presencia en toda la cadena de valor de la industria pesquera.
        `,
        keyContributions: [
            'Website architecture and UX design',
            'Visual layout and interaction design',
            'Frontend development',
            'Content structure and storytelling',
        ],
        technologies: ['React', 'Next js', 'Tailwind', 'Gsap'],
        overviewVideo: {
            url: '/videos/WebDashboardVideo.mp4',
        },
        overviewVideo2: {
            url: '/videos/WebAboutVideo.mp4',
        },
    },

    {
        id: 1,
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
        shutter2: Welcome,
        title: 'GEDEF',
        subtitle: 'Aplicación de Gestión de flota',
        video: {
            url: '/videos/VideoGedef.mp4',
            title: 'Armado de flota',
            description: `Es el proceso inicial dentro del GEDEF. Aquí se prepara la tripulación y otros datos que conforman la marea. Una vez activa, y de forma automática, se informan estos datos por correo. Desde la sección de Reportes se puede descargar la documentación necesaria para que el buque pueda comenzar el viaje.`,
        },
        details: [
            {
                title: 'Contexto y Problema Resuelto:',
                content: `
                GEDEF es una aplicación desarrollada para optimizar la gestión de buques de pesca dentro de una empresa del sector. Antes de su implementación, la administración de las mareas (viajes de pesca) se realizaba mediante planillas de Excel e incluso registros en papel, lo que generaba problemas como:

                • Dispersión de la información y dificultades en la búsqueda de datos.
                • Errores en la carga y gestión de tripulaciones.
                • Falta de visualización en tiempo real de la actividad de los buques.
                
                GEDEF resolvió estos inconvenientes al centralizar toda la información en una base de datos unificada y permitir que tanto los buques como el personal en tierra accedan y gestionen los datos en tiempo real.

                `,
                image: GedefArmadoMyD,
            },
            {
                title: 'Mi Rol en el Proyecto:',
                content: `
                • Desarrollo completo del frontend con React y diseño UX/UI responsive para escritorio y dispositivos móviles.

                • Implementación del backend en .NET y SQL Server, incluyendo la estructura de la base de datos.
                
                • Participación en la planificación del proyecto y trabajo en equipo en la implementación y testeo.
                
                • Colaboración en la generación de reportes con SSRS.               
                `,
                image: Welcome,
            },
            {
                title: 'Tecnologías Utilizadas',
                technologies: ['React', '.Net', 'SQL', 'Reporting Services', 'TanStack Query', 'Material UI'],
                content: `
                • Frontend: React con Material UI para la interfaz de usuario y una experiencia fluida en dispositivos de escritorio y móviles.
                
                • Backend: .NET y SQL Server, garantizando una estructura robusta para la gestión de datos.
                
                • Reportes: Integración con SSRS para la generación de reportes automáticos y envío de informes.


`,
                image: GestionMareas,
            },
            {
                title: 'Desafíos y Aprendizajes',
                content: `
                Este proyecto representó mi primera experiencia en el desarrollo de una aplicación de gran escala, involucrando distintos sectores de la empresa. Algunos de los principales desafíos fueron:

                • Manejo de cambios en los requisitos: A medida que avanzaba el desarrollo, se identificaron nuevas necesidades que requirieron replantear y rediseñar ciertas funcionalidades.
                
                • Optimización de la arquitectura: Diseño de una estructura escalable para futuras ampliaciones del sistema.
                
                • Manejo de casos excepcionales: Consideraciones específicas como incidentes a bordo o cambios en la tripulación, lo que requirió adaptar la lógica de negocio.

`,
                image: DetailsMarea,
            },
        ],

        brief: 'Aplicación para gestionar el armado y producción de buques pesqueros. Desde el armado previo a la zarpada, datos de la tripulación y el barco, hasta el parte de producción diaria en tiempo real.',
        intro: `Sistema de gestión de buques pesqueros. En él se llevan a cabo distintas tareas, como el armado de la tripulación y el parte de producción del barco. A su vez, con estos datos, se generan distintos reportes diarios. 

        En este proyecto, estuve a cargo del desarrollo, tanto del front como del backend. Además, formé parte de la planificación, el armado de la base de datos y el armado de distintos reportes.
        `,
        description: `Con este proyecto, iniciado en el año 2022,  pude mejorar mis habilidades con React y adentrarme más en el mundo del backend con .Net y SQL. Se buscó una aplicación responsive y con interfaces intuitivas.

        GEDEF es una aplicación desarrollada para optimizar la gestión de buques de pesca dentro de una empresa del sector.`,
        //         Como resultado, el sistema abarca: el armado de la flota (tripulantes embarcados y sus roles dentro del barco), los partes de pesca (registro de pesca diario), el acta de descarga (registro de la pesca descargada en puerto), una sección de rrhh (permite distintas gestiones de cada uno de los tripulantes, como los viáticos, el sueldo y los francos) y una sección de reportes (gráficos y tablas con datos de pesca por buque).

        // description: `Armado de flota y registro de pesca de buques pesqueros. Gestión de distintos reportes dinámicos. Entre otras funcionalidades. Armado de flota y registro de pesca de buques pesqueros.

        // Gestión de distintos reportes dinámicos. Entre otras funcionalidades. Armado de flota y registro de pesca de buques pesqueros. Gestión de distintos reportes dinámicos. Entre otras funcionalidades.`,
        description2: `Además de esto, el GEDEF cuenta con una sección de reportes hecha con Reporting Services de SQL. La cual, facilita la impresión de los distintos contratos y anexos necesarios para embarcar, (todos los datos generados automáticamente a la hora de armar una marea). También cuenta con reportes más detallados, para consultar los datos de pesca y poder comparar entre barcos, y según las fechas seleccionadas. `,
        technologiesIntro: `El proyecto fue desarrollado con React, React Context, Material Ui y TanStack Query para el Frontend. Aunque este último, solo en algunas secciones del proyecto, las cuales fueron agregadas en versiones posteriores. 

        Para el Backend se utilizó .Net, Entity Framework, SQL y Mailkit.
        `,
        technologies: ['React', '.Net', 'SQL', 'Reporting Services', 'TanStack Query', 'Material UI'],
        acquiredKnowledge: false,
        responsiveProject: true,
    },
    {
        id: 2,
        images: [],
        shutter: SiriusPortada,
        title: 'Sirius',
        subtitle: 'Sistema de gestión de horas',
        brief: 'Aplicación para gestionar el armado y producción de buques pesqueros. Desde el armado previo a la zarpada, datos de la tripulación y el barco, hasta el parte de producción diaria en tiempo real.',
        intro: `Sistema de gestión de buques pesqueros. En él se llevan a cabo distintas tareas, como el armado de la tripulación y el parte de producción del barco. A su vez, con estos datos, se generan distintos reportes diarios. 

        En este proyecto, estuve a cargo del desarrollo, tanto del front como del backend. Además, formé parte de la planificación, el armado de la base de datos y el armado de distintos reportes.
        `,
        description: '',
        technologies: ['React', 'Next js', 'Tailwind', 'Shadcn', 'Node js', 'SQL'],
    },
    {
        id: 5,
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
