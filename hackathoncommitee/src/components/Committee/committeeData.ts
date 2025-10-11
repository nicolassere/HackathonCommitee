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
        name: 'Laura Gatti',
        role: 'Judge',
        institution: 'Universidad de Montevideo',
        description: 'Juez del Quantum Hackathon LATAM 2025.',
        image: '/Img/committee/judge1.jpg',
        category: 'judges'
    },
    {
        id: 'judge-2',
        name: 'Kenny Heritter',
        role: 'Judge',
        institution: 'Quantum Computing Expert',
        description: 'Juez del Quantum Hackathon LATAM 2025.',
        image: '/Img/committee/judge2.jpg',
        category: 'judges'
    },
    {
        id: 'judge-3',
        name: 'Robert Loredo',
        role: 'Judge',
        institution: 'Quantum Computing Expert',
        description: 'Juez del Quantum Hackathon LATAM 2025.',
        image: '/Img/committee/judge3.jpg',
        category: 'judges'
    },
    {
        id: 'judge-4',
        name: 'Serina Kaye',
        role: 'Judge',
        institution: 'Quantum Computing Expert',
        description: 'Juez del Quantum Hackathon LATAM 2025.',
        image: '/Img/committee/judge4.jpg',
        category: 'judges'
    },
    {
        id: 'judge-5',
        name: 'Matt Zanner',
        role: 'Judge',
        institution: 'Quantum Computing Expert',
        description: 'Juez del Quantum Hackathon LATAM 2025.',
        image: '/Img/committee/judge5.jpg',
        category: 'judges'
    },
    {
        id: 'judge-6',
        name: 'Salvador E. Venegas-Andraca',
        role: 'Judge',
        institution: 'Quantum Computing Expert',
        description: 'Juez del Quantum Hackathon LATAM 2025.',
        image: '/Img/committee/judge6.jpg',
        category: 'judges'
    },
    {
        id: 'judge-7',
        name: 'Audrey Himmer',
        role: 'Judge',
        institution: 'Quantum Computing Expert',
        description: 'Juez del Quantum Hackathon LATAM 2025.',
        image: '/Img/committee/judge7.jpg',
        category: 'judges'
    },
    {
        id: 'judge-8',
        name: 'Fernando Gomes de Oliveira',
        role: 'Judge',
        institution: 'Quantum Computing Expert',
        description: 'Juez del Quantum Hackathon LATAM 2025.',
        image: '/Img/committee/judge8.jpg',
        category: 'judges'
    },
    {
        id: 'judge-9',
        name: 'Jose Garcia-Alonso',
        role: 'Judge',
        institution: 'Quantum Computing Expert',
        description: 'Juez del Quantum Hackathon LATAM 2025.',
        image: '/Img/committee/judge9.jpg',
        category: 'judges'
    },
    {
        id: 'judge-10',
        name: 'Alejandro Casco Fernandez',
        role: 'Judge',
        institution: 'Quantum Computing Expert',
        description: 'Juez del Quantum Hackathon LATAM 2025.',
        image: '/Img/committee/judge10.jpg',
        category: 'judges'
    },
    {
        id: 'judge-11',
        name: 'Dardo Goyeneche',
        role: 'Judge',
        institution: 'Quantum Computing Expert',
        description: 'Juez del Quantum Hackathon LATAM 2025.',
        image: '/Img/committee/judge11.jpg',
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
        image: './quantum_hackaton/img/organizers/RafaelSotelo.jpg',
        category: 'organizers'
    },
    {
        id: 'org-2',
        name: 'Laura Gatti',
        role: 'Co-Chair',
        institution: 'Universidad de Montevideo',
        description: 'Co-presidenta del comité organizador.',
        image: './quantum_hackaton/img/organizers/LauraGatti.jpeg',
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
        image: './quantum_hackaton/img/organizers/SilviaIllescas.jpeg',
        category: 'organizers'
    },
    {
        id: 'org-6',
        name: 'María Victoria Flangui',
        role: 'Press',
        institution: 'Universidad de Montevideo',
        description: 'Responsable de prensa y comunicaciones.',
        image: './quantum_hackaton/img/organizers/MariaVictoriaFlangui.jpeg',
        category: 'organizers'
    },
    {
        id: 'org-7',
        name: 'María Ana González',
        role: 'Press',
        institution: 'Universidad de Montevideo',
        description: 'Responsable de prensa y comunicaciones.',
        image: './quantum_hackaton/img/organizers/MariaAnaGonzalez.jpeg',
        category: 'organizers'
    },
    // Collaborators
    {
        id: 'org-8',
        name: 'Gabriela Moor',
        role: 'Collaborator - Davie',
        institution: 'Universidad de Montevideo',
        description: 'Colaboradora del evento.',
        image: './quantum_hackaton/img/organizers/GabrielaMoor.jpeg',
        category: 'organizers'
    }
];