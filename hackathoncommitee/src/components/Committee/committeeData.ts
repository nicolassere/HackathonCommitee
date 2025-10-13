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
        role: 'committee.role.judge',
        institution: 'Universidad de Montevideo',
        description: 'Juez del Quantum Hackathon LATAM 2025.',
        image: '/Img/committee/judge1.jpg',
        category: 'judges'
    },
    {
        id: 'judge-2',
        name: 'Kenny Heritter',
        role: 'committee.role.judge',
        institution: 'Quantum Computing Expert',
        description: 'Juez del Quantum Hackathon LATAM 2025.',
        image: '/Img/committee/judge2.jpg',
        category: 'judges'
    },
    {
        id: 'judge-3',
        name: 'Robert Loredo',
        role: 'committee.role.judge',
        institution: 'Quantum Computing Expert',
        description: 'Juez del Quantum Hackathon LATAM 2025.',
        image: '/Img/committee/judge3.jpg',
        category: 'judges'
    },
    {
        id: 'judge-4',
        name: 'Serina Kaye',
        role: 'committee.role.judge',
        institution: 'Quantum Computing Expert',
        description: 'Juez del Quantum Hackathon LATAM 2025.',
        image: '/Img/committee/judge4.jpg',
        category: 'judges'
    },
    {
        id: 'judge-5',
        name: 'Matt Zanner',
        role: 'committee.role.judge',
        institution: 'Quantum Computing Expert',
        description: 'Juez del Quantum Hackathon LATAM 2025.',
        image: '/Img/committee/judge5.jpg',
        category: 'judges'
    },
    {
        id: 'judge-6',
        name: 'Salvador E. Venegas-Andraca',
        role: 'committee.role.judge',
        institution: 'Quantum Computing Expert',
        description: 'Juez del Quantum Hackathon LATAM 2025.',
        image: '/Img/committee/judge6.jpg',
        category: 'judges'
    },
    {
        id: 'judge-7',
        name: 'Audrey Himmer',
        role: 'committee.role.judge',
        institution: 'Quantum Computing Expert',
        description: 'Juez del Quantum Hackathon LATAM 2025.',
        image: '/Img/committee/judge7.jpg',
        category: 'judges'
    },
    {
        id: 'judge-8',
        name: 'Fernando Gomes de Oliveira',
        role: 'committee.role.judge',
        institution: 'Quantum Computing Expert',
        description: 'Juez del Quantum Hackathon LATAM 2025.',
        image: '/Img/committee/judge8.jpg',
        category: 'judges'
    },
    {
        id: 'judge-9',
        name: 'Jose Garcia-Alonso',
        role: 'committee.role.judge',
        institution: 'Quantum Computing Expert',
        description: 'Juez del Quantum Hackathon LATAM 2025.',
        image: '/Img/committee/judge9.jpg',
        category: 'judges'
    },
    {
        id: 'judge-10',
        name: 'Alejandro Casco Fernandez',
        role: 'committee.role.judge',
        institution: 'Quantum Computing Expert',
        description: 'Juez del Quantum Hackathon LATAM 2025.',
        image: '/Img/committee/judge10.jpg',
        category: 'judges'
    },
    {
        id: 'judge-11',
        name: 'Dardo Goyeneche',
        role: 'committee.role.judge',
        institution: 'Quantum Computing Expert',
        description: 'Juez del Quantum Hackathon LATAM 2025.',
        image: '/Img/committee/judge11.jpg',
        category: 'judges'
    },
    {
        id: 'judge-12',
        name: 'Gustavo Juárez',
        role: 'committee.role.judge',
        institution: 'Quantum Computing Expert',
        description: 'Juez del Quantum Hackathon LATAM 2025.',
        image: '/Img/committee/judge12.jpg',
        category: 'judges'
    },

    // ========== ORGANIZADORES ==========
    // Executive Committee
    {
        id: 'org-1',
        name: 'Rafael Sotelo',
        role: 'committee.role.generalChair',
        institution: 'Universidad de Montevideo',
        description: 'Presidente general del comité organizador.',
        image: './quantum_hackaton/img/organizers/RafaelSotelo.jpg',
        category: 'organizers'
    },
    {
        id: 'org-2',
        name: 'Laura Gatti',
        role: 'committee.role.coChair',
        institution: 'Universidad de Montevideo',
        description: 'Co-presidenta del comité organizador.',
        image: './quantum_hackaton/img/organizers/LauraGatti.jpeg',
        category: 'organizers'
    },
    {
        id: 'org-3',
        name: 'Lucia Sibils',
        role: 'committee.role.treasurer',
        institution: 'Universidad de Montevideo',
        description: 'Tesorera del evento.',
        image: './quantum_hackaton/img/organizers/LuciaSibils.jpg',
        category: 'organizers'
    },
    // Logistics
    {
        id: 'org-4',
        name: 'María José Inthamoussu',
        role: 'committee.role.logistics',
        institution: 'Universidad de Montevideo',
        description: 'Coordinadora de logística del evento.',
        image: './quantum_hackaton/img/organizers/MajoInthamoussu.jpeg',
        category: 'organizers'
    },
    // Press
    {
        id: 'org-5',
        name: 'Silvia Illescas',
        role: 'committee.role.press',
        institution: 'Universidad de Montevideo',
        description: 'Responsable de prensa y comunicaciones.',
        image: './quantum_hackaton/img/organizers/SilviaIllescas.jpeg',
        category: 'organizers'
    },
    {
        id: 'org-6',
        name: 'María Victoria Flangui',
        role: 'committee.role.press',
        institution: 'Universidad de Montevideo',
        description: 'Responsable de prensa y comunicaciones.',
        image: './quantum_hackaton/img/organizers/MariaVictoriaFlangui.jpeg',
        category: 'organizers'
    },
    {
        id: 'org-7',
        name: 'María Ana González',
        role: 'committee.role.press',
        institution: 'Universidad de Montevideo',
        description: 'Responsable de prensa y comunicaciones.',
        image: './quantum_hackaton/img/organizers/MariaAnaGonzalez.jpeg',
        category: 'organizers'
    },
    // Volunteer Coordinator
    {
        id: 'org-8',
        name: 'Gabriela Moor - Davie',
        role: 'committee.role.volunteerCoordinator',
        institution: 'Universidad de Montevideo',
        description: 'Coordinadora de voluntarios del evento.',
        image: './quantum_hackaton/img/organizers/GabrielaMoor.jpeg',
        category: 'organizers'
    }
];