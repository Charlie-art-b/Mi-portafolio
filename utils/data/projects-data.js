export const projectsData = [
    {
        id: 1,
        name: {
            en: 'Inventory Management System (Web + Mobile)',
            es: 'Sistema de Inventario (Web + Móvil)'
        },
        description: {
            en: 'End-to-end inventory platform built for an industrial company (Corrugados Altavista) to replace manual warehouse tracking with reliable, real-time, traceable data. Includes a REST API, a web app, and a Flutter mobile app for on-site operations. Deployed to production and used by warehouse, mechanics, and machine-shop teams.',
            es: 'Plataforma integral de inventario desarrollada para una empresa industrial (Corrugados Altavista) para reemplazar controles manuales por información confiable, trazable y en tiempo real. Incluye una API REST, una aplicación web y una app móvil en Flutter para operación en sitio. Desplegada en producción y utilizada por bodega, mecánica y torno.'
        },
        tools: ['Java', 'Spring Boot', 'MySQL', 'Vue 3', 'TypeScript', 'Flutter', 'Docker', 'Keycloak', 'Nginx', 'GitHub Actions'],
        role: {
            en: 'Full Stack Developer',
            es: 'Desarrollador Full Stack'
        },
        code: '',
        demo: 'https://bodega.caltavista.com',
        image: '/image/bodega_dashboard.png',
        features: {
            en: [
                'REST API (Spring Boot, MySQL) with atomic transactions, full movement traceability, and role-based access (SSO with Keycloak)',
                'Web app (Vue 3 + TypeScript) with article CRUD, QR generation, OCR for part numbers, and filtered PDF reports',
                'Flutter mobile app for QR scanning, stock in/out registration, and portable label printing (Brady M511)',
                'Dashboard with monthly consumption charts, low-stock alerts, and KPIs; supplier price-history analysis',
                'CI/CD with GitHub Actions to Linux servers, containerized with Docker behind Nginx reverse proxy'
            ],
            es: [
                'API REST (Spring Boot, MySQL) con transacciones atómicas, trazabilidad de movimientos y control de acceso por roles (SSO con Keycloak)',
                'App web (Vue 3 + TypeScript) con CRUD de artículos, generación de QR, OCR de números de parte y reportes PDF filtrados',
                'App móvil en Flutter para escaneo QR, registro de entradas/salidas e impresión de etiquetas portátil (Brady M511)',
                'Dashboard con consumo mensual, alertas de stock bajo y KPIs; análisis de historial de precios por proveedor',
                'CI/CD con GitHub Actions hacia servidores Linux, contenedorizado con Docker detrás de Nginx como proxy inverso'
            ]
        }
    },
    {
        id: 2,
        name: {
            en: 'Help Desk System (Mesa de Ayuda)',
            es: 'Sistema de Mesa de Ayuda'
        },
        description: {
            en: 'Full-stack help desk platform built for Corrugados Altavista to centralize support requests, assignment, and follow-up across the organization. Provides ticket lifecycle management, role-based access, notifications, and operational KPIs in a production environment.',
            es: 'Plataforma full-stack de mesa de ayuda desarrollada para Corrugados Altavista para centralizar solicitudes de soporte, asignación y seguimiento en la organización. Gestiona el ciclo de vida de tickets, acceso por roles, notificaciones y KPIs operativos en un entorno de producción.'
        },
        tools: ['Java', 'Spring Boot', 'MariaDB', 'Vue 3', 'Pinia', 'Keycloak', 'JasperReports', 'REST API'],
        role: {
            en: 'Full Stack Developer',
            es: 'Desarrollador Full Stack'
        },
        code: '',
        demo: 'https://mesa-ayuda.caltavista.com/',
        image: '/image/mesa_ayuda_dashboard.png',
        features: {
            en: [
                'Ticket lifecycle management with assignments, follow-ups, attachments, and status tracking',
                'Role-based access control and authentication with Keycloak (OAuth2/OIDC)',
                'Operational dashboard with KPIs, category metrics, and reporting (JasperReports/PDF)',
                'Notification and audit logging for traceability of support operations',
                'Vue 3 + Pinia frontend consuming a secure Spring Boot REST API (MariaDB)'
            ],
            es: [
                'Gestión del ciclo de vida de tickets con asignaciones, seguimientos, adjuntos y control de estados',
                'Control de acceso por roles y autenticación con Keycloak (OAuth2/OIDC)',
                'Dashboard operativo con KPIs, métricas por categoría y reportes (JasperReports/PDF)',
                'Notificaciones y bitácora de auditoría para trazabilidad de las operaciones de soporte',
                'Frontend en Vue 3 + Pinia consumiendo una API REST segura en Spring Boot (MariaDB)'
            ]
        }
    },
    {
        id: 3,
        name: {
            en: 'AI Reservations Agent (MCP + RAG)',
            es: 'Agente de Reservaciones con IA (MCP + RAG)'
        },
        description: {
            en: 'AI agent that goes beyond FAQ: it answers business questions and executes real actions (check availability, create/cancel reservations, escalate to a human) by orchestrating an LLM with tools exposed through an MCP server. Built with a real evaluation harness, not just a demo.',
            es: 'Agente de IA que va más allá de un FAQ: responde preguntas del negocio y ejecuta acciones reales (consultar disponibilidad, crear/cancelar reservas, escalar a un humano) orquestando un LLM con herramientas expuestas mediante un servidor MCP. Construido con un harness de evaluación real, no solo una demo.'
        },
        tools: ['Python', 'Gemini API', 'MCP', 'FastAPI', 'PostgreSQL', 'ChromaDB', 'RAG', 'Docker'],
        role: {
            en: 'AI Engineer',
            es: 'Ingeniero de IA'
        },
        code: '',
        demo: 'https://lnkd.in/p/gpwSxT9e',
        image: '/png/placeholder.png',
        features: {
            en: [
                'Tool-using agent over MCP (Model Context Protocol) to query knowledge and perform real business actions',
                'RAG pipeline (chunking, embeddings, semantic search with ChromaDB) with 100% recall@3 on paraphrased queries',
                'Custom evaluation harness (retrieval, tool selection, end-to-end verified against DB): tool selection improved 77% → 100%',
                'Safeguards (two-step cancellation, human escalation) and observability: tokens, ~$0.0003/conversation cost, latency'
            ],
            es: [
                'Agente con uso de herramientas vía MCP (Model Context Protocol) para consultar conocimiento y ejecutar acciones reales',
                'Pipeline RAG (chunking, embeddings, búsqueda semántica con ChromaDB) con recall@3 del 100% en consultas parafraseadas',
                'Harness de evaluación propio (recuperación, selección de tools, end-to-end verificado en BD): selección de tools mejoró de 77% a 100%',
                'Salvaguardas (cancelación en dos pasos, escalamiento a humano) y observabilidad: tokens, costo ~$0.0003/conversación, latencia'
            ]
        }
    },
    {
        id: 4,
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
    },
    {
        id: 5,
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
        id: 6,
        name: {
            en: 'Travel Agency System',
            es: 'Sistema de Agencia de Viajes (TeresaRide)'
        },
        description: {
            en: 'Travel agency platform that allows users to book transportation services, manage reservations, and rate their experience. Includes a client interface and an admin dashboard for managing operations.',
            es: 'Plataforma de agencia de viajes que permite a los usuarios reservar servicios de transporte, gestionar reservas y calificar su experiencia. Incluye una interfaz para el cliente y un panel de administración para gestionar las operaciones.'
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
                'Notification system for booking updates',
                'Rating and review system after service completion',
                'CI/CD automation pipelines via Jenkins'
            ],
            es: [
                'Sistema de reserva de vehículos (autos, vans, servicios de transporte)',
                'Integración de pagos simulados (PayPal y Google Pay - Sandbox)',
                'Panel de administración para la gestión de viajes y reservas',
                'Sistema de notificaciones para actualizaciones de reservas',
                'Sistema de calificación y reseñas tras finalizar el servicio',
                'Automatización de pipelines CI/CD mediante Jenkins'
            ]
        }
    }
];
