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
    // Executive Committee
    {
        id: 'org-1',
        name: 'Rafael Sotelo',
        role: 'General Chair',
        institution: 'Universidad de Montevideo',
        description: 'Presidente general del comité organizador.',
        image: '/Img/committee/org1.jpg',
        category: 'organizers'
    },
    {
        id: 'org-2',
        name: 'Laura Gatti',
        role: 'Co-Chair',
        institution: 'Universidad de Montevideo',
        description: 'Co-presidenta del comité organizador.',
        image: '/Img/committee/org2.jpg',
        category: 'organizers'
    },
    {
        id: 'org-3',
        name: 'Lucia Sibils',
        role: 'Treasurer',
        institution: 'Universidad de Montevideo',
        description: 'Tesorera del evento.',
        image: '/Img/committee/org3.jpg',
        category: 'organizers'
    },
    // Logistics
    {
        id: 'org-4',
        name: 'María José Inthamoussu',
        role: 'Logistics',
        institution: 'Universidad de Montevideo',
        description: 'Coordinadora de logística del evento.',
        image: '/Img/committee/org4.jpg',
        category: 'organizers'
    },
    // Press
    {
        id: 'org-5',
        name: 'Silvia Illescas',
        role: 'Press',
        institution: 'Universidad de Montevideo',
        description: 'Responsable de prensa y comunicaciones.',
        image: '/Img/committee/org5.jpg',
        category: 'organizers'
    },
    {
        id: 'org-6',
        name: 'María Victoria Flangui',
        role: 'Press',
        institution: 'Universidad de Montevideo',
        description: 'Responsable de prensa y comunicaciones.',
        image: '/Img/committee/org6.jpg',
        category: 'organizers'
    },
    {
        id: 'org-7',
        name: 'María Ana González',
        role: 'Press',
        institution: 'Universidad de Montevideo',
        description: 'Responsable de prensa y comunicaciones.',
        image: '/Img/committee/org7.jpg',
        category: 'organizers'
    },
    // Collaborators
    {
        id: 'org-8',
        name: 'Gabriela Moor',
        role: 'Collaborator - Davie',
        institution: 'Universidad de Montevideo',
        description: 'Colaboradora del evento.',
        image: '/Img/committee/org8.jpg',
        category: 'organizers'
    }
];