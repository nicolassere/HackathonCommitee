// src/components/Committee/committeeData.ts

export interface CommitteeMember {
    id: string;
    name: string;
    role: string;
    institution: string;
    description: string;
    image: string;
    category: 'judges' | 'organizers';
    email?: string;
    linkedin?: string;
    website?: string;
}

export const committeeData: CommitteeMember[] = [
    {
        id: 'judge-1',
        name: 'Dr. Rafael Sotelo',
        role: 'Juez Principal - Computación Cuántica',
        institution: 'Universidad de Montevideo',
        description: 'Experto en algoritmos cuánticos y aplicaciones en optimización climática.',
        image: '../../img/committee/judege1.jpg',
        category: 'judges',
        linkedin: 'https://linkedin.com'
    },
    {
        id: 'judge-2',
        name: 'Dra. [Nombre Apellido]',
        role: 'Juez - Ciencias del Clima',
        institution: 'MIT Climate Lab',
        description: 'Especialista en modelado climático y sostenibilidad ambiental.',
        image: '/Img/committee/judge2.jpg',
        category: 'judges'
    },
    {
        id: 'judge-3',
        name: 'Prof. [Nombre Apellido]',
        role: 'Juez - Innovación Tecnológica',
        institution: 'Stanford University',
        description: 'Investigador en tecnologías emergentes y su impacto social.',
        image: '/Img/committee/judge3.jpg',
        category: 'judges'
    },
    {
        id: 'judge-4',
        name: '[Nombre Apellido]',
        role: 'Juez - Industria',
        institution: 'IBM Quantum',
        description: 'Líder en implementación de soluciones cuánticas empresariales.',
        image: '/Img/committee/judge4.jpg',
        category: 'judges'
    },
    {
        id: 'judge-5',
        name: 'Dr. [Nombre Apellido]',
        role: 'Juez - Políticas Climáticas',
        institution: 'UN Climate Change',
        description: 'Asesor en políticas de cambio climático y desarrollo sostenible.',
        image: '/Img/committee/judge5.jpg',
        category: 'judges'
    },

    // ========== ORGANIZADORES ==========
    {
        id: 'org-1',
        name: 'Dra. Laura Gatti',
        role: 'Director General',
        institution: 'Universidad de Montevideo',
        description: 'Líder del comité organizador y coordinador general del evento.',
        image: '/Img/committee/org1.jpeg',
        category: 'organizers',
        email: 'director@hackathon.com'
    },
    {
        id: 'org-2',
        name: 'Dr. Rafael Sotelo',
        role: 'Coordinador Técnico',
        institution: 'Universidad de Montevideo',
        description: 'Responsable de la infraestructura técnica y plataformas cuánticas.',
        image: '/Img/committee/org2.jpg',
        category: 'organizers'
    },
    {
        id: 'org-3',
        name: '[Nombre Apellido]',
        role: 'Directora de Comunicaciones',
        institution: 'Universidad de Montevideo',
        description: 'Gestión de comunicaciones, prensa y redes sociales.',
        image: '/Img/committee/org3.jpg',
        category: 'organizers'
    },
    {
        id: 'org-4',
        name: '[Nombre Apellido]',
        role: 'Coordinador de Logística',
        institution: 'Universidad de Montevideo',
        description: 'Organización logística, espacios y recursos del evento.',
        image: '/Img/committee/org4.jpg',
        category: 'organizers'
    },
    {
        id: 'org-5',
        name: '[Nombre Apellido]',
        role: 'Responsable de Partnerships',
        institution: 'Quantum 2025',
        description: 'Gestión de alianzas estratégicas y patrocinios.',
        image: '/Img/committee/org5.jpg',
        category: 'organizers'
    },
    {
        id: 'org-6',
        name: '[Nombre Apellido]',
        role: 'Coordinador de Mentores',
        institution: 'QWorld',
        description: 'Selección y coordinación del equipo de mentores.',
        image: '/Img/committee/org6.jpg',
        category: 'organizers'
    }
];