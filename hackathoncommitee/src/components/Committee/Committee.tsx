// src/components/Committee/Committee.tsx

import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import CommitteeMemberCard from './CommitteeMemberCard';
import { committeeData } from './committeeData';
import { Gavel, Users } from 'lucide-react';

const Committee: React.FC = () => {
    const { t } = useLanguage();

    // Separar jueces y organizadores
    const judges = committeeData.filter(m => m.category === 'judges');
    const organizers = committeeData.filter(m => m.category === 'organizers');

    return (
        <section className="py-20 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Principal */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold text-slate-900 mb-4">
                        {t('committee.title') || 'Comité del Hackathon'}
                    </h1>
                    <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                        {t('committee.subtitle') || 'Conoce a los jueces y organizadores del Quantum Hackathon LATAM 2025'}
                    </p>
                </div>

                {/* SECCIÓN DE JUECES */}
                <div className="mb-20">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-3 mb-4">
                            <Gavel className="w-7 h-7 text-purple-600" />
                            <h2 className="text-2xl font-bold text-slate-900">
                                {t('committee.judges') || 'Panel de Jueces'}
                            </h2>
                        </div>
                        <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
                        {judges.map((judge) => (
                            <CommitteeMemberCard key={judge.id} member={judge} />
                        ))}
                    </div>
                </div>

                {/* SEPARADOR VISUAL */}
                <div className="flex items-center justify-center my-14">
                    <div className="h-px bg-slate-300 flex-1 max-w-xs"></div>
                    <div className="mx-6">
                        <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
                    </div>
                    <div className="h-px bg-slate-300 flex-1 max-w-xs"></div>
                </div>

                {/* SECCIÓN DE ORGANIZADORES */}
                <div>
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-3 mb-4">
                            <Users className="w-7 h-7 text-green-600" />
                            <h2 className="text-2xl font-bold text-slate-900">
                                {t('committee.organizers') || 'Equipo Organizador'}
                            </h2>
                        </div>
                        <div className="w-20 h-1 bg-gradient-to-r from-green-600 to-teal-600 mx-auto rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8">
                        {organizers.map((organizer) => (
                            <CommitteeMemberCard key={organizer.id} member={organizer} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Committee;