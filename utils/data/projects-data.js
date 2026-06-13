export const projectsData = [
    {
        id: 1,
        name: {
            en: 'Accounting System',
            es: 'Sistema Contable'
        },
        description: {
            en: 'Accounting platform with modules for clients, inventory, assets, and financial reports. Includes journal entries, user management with role-based access control, and data import/export. Developed in direct collaboration with the client under Agile Scrum methodology.',
            es: 'Plataforma contable con módulos para clientes, inventario, activos y reportes financieros. Incluye asientos contables, gestión de usuarios con control de acceso basado en roles e importación/exportación de datos. Desarrollado en colaboración directa con el cliente bajo metodología Agile Scrum.'
        },
        tools: ['Java', 'Spring Boot', 'React', 'MySQL', 'REST API', 'RBAC'],
        role: {
            en: 'Full Stack Developer',
            es: 'Desarrollador Full Stack'
        },
        code: 'https://github.com/Charlie-art-b/Accounting-system',
        demo: '',
        image: '/image/accounting_dashboard.jpg',
        features: {
            en: [
                'Client & inventory management modules',
                'Journal entries and automated financial reports',
                'Role-Based Access Control (RBAC) security model',
                'Direct client collaboration under Agile Scrum framework'
            ],
            es: [
                'Módulos de gestión de clientes e inventario',
                'Asientos contables y reportes financieros automatizados',
                'Modelo de seguridad con control de acceso basado en roles (RBAC)',
                'Colaboración directa con el cliente bajo metodología Agile Scrum'
            ]
        }
    },
    {
        id: 2,
        name: {
            en: 'Travel Agency System',
            es: 'Sistema de Agencia de Viajes (TeresaRide)'
        },
        description: {
            en: 'This project is a travel agency platform that allows users to book transportation services such as cars and vans, manage reservations, and rate their experience. The system includes both a client interface and an admin dashboard for managing operations.',
            es: 'Este proyecto es una plataforma de agencia de viajes que permite a los usuarios reservar servicios de transporte (autos y vans), gestionar reservas y calificar su experiencia. El sistema incluye tanto una interfaz para el cliente como un panel de administración para gestionar las operaciones.'
        },
        tools: ['React', 'Node.js', 'MySQL', 'Jenkins', 'PayPal Sandbox', 'Google Pay Sandbox', 'Tailwind CSS'],
        role: {
            en: 'Full Stack Developer',
            es: 'Desarrollador Full Stack'
        },
        code: 'https://github.com/TeresaRide',
        demo: 'https://teresa-ride-frontend.onrender.com/',
        image: '/image/travel_dashboard.jpg',
        features: {
            en: [
                'Vehicle reservation system (cars, vans, transportation services)',
                'Simulated payment integration (PayPal & Google Pay - Sandbox)',
                'Admin dashboard for managing trips and bookings',
                'Customer interface for reservations and service interaction',
                'Notification system for booking updates',
                'Rating and review system after service completion',
                'CI/CD automation pipelines via Jenkins'
            ],
            es: [
                'Sistema de reserva de vehículos (autos, vans, servicios de transporte)',
                'Integración de pagos simulados (PayPal y Google Pay - Sandbox)',
                'Panel de administración para la gestión de viajes y reservas',
                'Interfaz de cliente para reservas e interacción con el servicio',
                'Sistema de notificaciones para actualizaciones de reservas',
                'Sistema de calificación y reseñas tras finalizar el servicio',
                'Automatización de pipelines CI/CD mediante Jenkins'
            ]
        }
    },
    {
        id: 3,
        name: {
            en: 'Event-Driven Distributed System',
            es: 'Sistema Distribuido Orientado a Eventos'
        },
        description: {
            en: 'Distributed system with microservices in .NET, Python, and Node.js. Orchestrator to automate billing workflows, REST APIs for asynchronous communication, SQL Server for data management, and automatic PDF generation. Monitoring and event visualization with Power BI.',
            es: 'Sistema distribuido con microservicios en .NET, Python y Node.js. Orquestador para automatizar flujos de facturación, APIs REST para comunicación asíncrona, SQL Server para gestión de datos y generación automática de PDFs. Monitoreo y visualización de eventos con Power BI.'
        },
        tools: ['.NET', 'Python', 'Node.js', 'SQL Server', 'Power BI', 'REST API', 'Microservices', 'Event-Driven'],
        role: {
            en: 'Backend Developer',
            es: 'Desarrollador Backend'
        },
        code: 'https://github.com/Charlie-art-b/Event-Driven-Distributed-System/tree/main',
        demo: '',
        image: '/image/event_driven_system.png',
        features: {
            en: [
                'Distributed microservices architecture (.NET, Python, Node.js)',
                'Workflow orchestrator to automate billing systems',
                'REST APIs for asynchronous event-driven communications',
                'SQL Server integration & automatic PDF receipt generator',
                'Power BI dashboards for visual event tracking & monitoring'
            ],
            es: [
                'Arquitectura distribuida de microservicios (.NET, Python, Node.js)',
                'Orquestador de flujos para automatizar el sistema de facturación',
                'APIs REST para comunicaciones asíncronas orientadas a eventos',
                'Integración con SQL Server y generador automático de comprobantes en PDF',
                'Paneles de Power BI para el seguimiento visual y monitoreo de eventos'
            ]
        }
    }
];
