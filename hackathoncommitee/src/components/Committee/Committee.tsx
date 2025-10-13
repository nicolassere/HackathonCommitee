// src/components/Committee/Committee.tsx

import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import CommitteeMemberCard from './CommitteeMemberCard';
import { committeeData } from './committeeData';
import { Gavel, Users, Heart } from 'lucide-react';

const Committee: React.FC = () => {
    const { t } = useLanguage();

    // Separar jueces y organizadores
    const judges = committeeData.filter(m => m.category === 'judges');
    const organizers = committeeData.filter(m => m.category === 'organizers');

    // Separar organizadores por subgrupos
    const executiveCommittee = organizers.filter(m =>
        m.role === 'committee.role.generalChair' || m.role === 'committee.role.coChair' || m.role === 'committee.role.treasurer'
    );
    const logistics = organizers.filter(m => m.role === 'committee.role.logistics');
    const press = organizers.filter(m => m.role === 'committee.role.press');
    const volunteerCoordinator = organizers.filter(m => m.role === 'committee.role.volunteerCoordinator');

    return (
        <section className="py-20 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Principal */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-bold text-slate-900 mb-4">
                        {t('committee.title')}
                    </h1>
                    <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                        {t('committee.subtitle')}
                    </p>
                </div>

                {/* SECCIÓN DE JUECES */}
                <div className="mb-20">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-3 mb-4">
                            <Gavel className="w-7 h-7 text-purple-600" />
                            <h2 className="text-2xl font-bold text-slate-900">
                                {t('committee.judges')}
                            </h2>
                        </div>
                        <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto rounded-full"></div>
                    </div>

                    {/* Foto grande centrada */}
                    <div className="flex justify-center mb-8">
                        <div className="relative max-w-4xl w-full rounded-2xl overflow-hidden shadow-2xl">
                            <img
                                src="./quantum_hackaton/img/judges/judges-group.JPG"
                                alt="Panel de Jueces"
                                className="w-full h-auto object-cover"
                                loading="lazy"
                            />
                        </div>
                    </div>

                    {/* Lista de nombres de jueces */}
                    <div className="max-w-4xl mx-auto">
                        <div className="bg-white/60 backdrop-blur-sm rounded-xl p-8 shadow-lg border border-slate-200">
                            <div className="space-y-6">
                                {/* Fila 1 */}
                                <div className="flex justify-center gap-4 flex-wrap">
                                    <p className="text-slate-700 font-medium">Alejandro Casco Fernandez</p>
                                    <span className="text-slate-400">•</span>
                                    <p className="text-slate-700 font-medium">Rafael Sotelo</p>
                                    <span className="text-slate-400">•</span>
                                    <p className="text-slate-700 font-medium">Dardo Goyeneche</p>
                                </div>

                                {/* Fila 2 */}
                                <div className="flex justify-center gap-4 flex-wrap">
                                    <p className="text-slate-700 font-medium">Kenny Heritter</p>
                                    <span className="text-slate-400">•</span>
                                    <p className="text-slate-700 font-medium">Robert Loredo</p>
                                    <span className="text-slate-400">•</span>
                                    <p className="text-slate-700 font-medium">Matt Zanner</p>
                                    <span className="text-slate-400">•</span>
                                    <p className="text-slate-700 font-medium">Fernando Gomes de Oliveira</p>
                                    <span className="text-slate-400">•</span>
                                    <p className="text-slate-700 font-medium">Gustavo Juárez</p>
                                </div>

                                {/* Fila 3 */}
                                <div className="flex justify-center gap-4 flex-wrap">
                                    <p className="text-slate-700 font-medium">Audrey Himmer</p>
                                    <span className="text-slate-400">•</span>
                                    <p className="text-slate-700 font-medium">Laura Gatti</p>
                                    <span className="text-slate-400">•</span>
                                    <p className="text-slate-700 font-medium">Serina Kaye</p>
                                    <span className="text-slate-400">•</span>
                                    <p className="text-slate-700 font-medium">Salvador E. Venegas-Andraca</p>
                                    <span className="text-slate-400">•</span>
                                    <p className="text-slate-700 font-medium">Jose Garcia-Alonso</p>
                                </div>
                            </div>
                        </div>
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
                                {t('committee.organizers')}
                            </h2>
                        </div>
                        <div className="w-20 h-1 bg-gradient-to-r from-green-600 to-teal-600 mx-auto rounded-full"></div>
                    </div>

                    {/* Executive Committee */}
                    <div className="mb-12">
                        <h3 className="text-xl font-semibold text-slate-800 text-center mb-6">{t('committee.executiveCommittee')}</h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
                            {executiveCommittee.map((member) => (
                                <CommitteeMemberCard key={member.id} member={member} />
                            ))}
                        </div>
                    </div>

                    {/* Logistics */}
                    <div className="mb-12">
                        <h3 className="text-xl font-semibold text-slate-800 text-center mb-6">{t('committee.logistics')}</h3>
                        <div className="flex justify-center">
                            {logistics.map((member) => (
                                <CommitteeMemberCard key={member.id} member={member} />
                            ))}
                        </div>
                    </div>

                    {/* Press */}
                    <div className="mb-12">
                        <h3 className="text-xl font-semibold text-slate-800 text-center mb-6">{t('committee.press')}</h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
                            {press.map((member) => (
                                <CommitteeMemberCard key={member.id} member={member} />
                            ))}
                        </div>
                    </div>

                    {/* Volunteer Coordinator */}
                    {volunteerCoordinator.length > 0 && (
                        <div className="mb-12">
                            <h3 className="text-xl font-semibold text-slate-800 text-center mb-6">{t('committee.volunteerCoordinator')}</h3>
                            <div className="flex justify-center">
                                {volunteerCoordinator.map((member) => (
                                    <CommitteeMemberCard key={member.id} member={member} />
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* SEPARADOR VISUAL */}
                <div className="flex items-center justify-center my-14">
                    <div className="h-px bg-slate-300 flex-1 max-w-xs"></div>
                    <div className="mx-6">
                        <div className="w-2 h-2 bg-slate-400 rounded-full"></div>
                    </div>
                    <div className="h-px bg-slate-300 flex-1 max-w-xs"></div>
                </div>

                {/* SECCIÓN DE VOLUNTARIOS */}
                <div>
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-3 mb-4">
                            <Heart className="w-7 h-7 text-rose-500" />
                            <h2 className="text-2xl font-bold text-slate-900">
                                {t('committee.volunteers')}
                            </h2>
                        </div>
                        <div className="w-20 h-1 bg-gradient-to-r from-rose-500 to-pink-500 mx-auto rounded-full"></div>
                    </div>

                    {/* Foto grande centrada */}
                    <div className="flex justify-center mb-8">
                        <div className="relative max-w-4xl w-full rounded-2xl overflow-hidden shadow-2xl">
                            <img
                                src="./quantum_hackaton/img/volunteers/volunteers-group.JPG"
                                alt="Voluntarios del Hackathon"
                                className="w-full h-auto object-cover"
                                loading="lazy"
                            />
                        </div>
                    </div>

                    {/* Lista de nombres de voluntarios */}
                    <div className="max-w-4xl mx-auto">
                        <div className="bg-white/60 backdrop-blur-sm rounded-xl p-8 shadow-lg border border-slate-200">
                            <div className="space-y-6">
                                {/* Fila 1 */}
                                <div className="flex justify-center gap-4 flex-wrap">
                                    <p className="text-slate-700 font-medium">Ignacio Viscailuz</p>
                                    <span className="text-slate-400">•</span>
                                    <p className="text-slate-700 font-medium">Virginia Cota</p>
                                    <span className="text-slate-400">•</span>
                                    <p className="text-slate-700 font-medium">Valentina Penén</p>
                                    <span className="text-slate-400">•</span>
                                    <p className="text-slate-700 font-medium">Paolo Portugal</p>
                                    <span className="text-slate-400">•</span>
                                    <p className="text-slate-700 font-medium">Joaquín Rodríguez</p>
                                </div>

                                {/* Fila 2 */}
                                <div className="flex justify-center gap-4 flex-wrap">
                                    <p className="text-slate-700 font-medium">Martina Burgues</p>
                                    <span className="text-slate-400">•</span>
                                    <p className="text-slate-700 font-medium">Carolina Torres</p>
                                    <span className="text-slate-400">•</span>
                                    <p className="text-slate-700 font-medium">Blas Melissari</p>
                                    <span className="text-slate-400">•</span>
                                    <p className="text-slate-700 font-medium">Martín Blanco</p>
                                    <span className="text-slate-400">•</span>
                                    <p className="text-slate-700 font-medium">Ángel Vilar</p>
                                </div>

                                {/* Fila 3 */}
                                <div className="flex justify-center gap-4 flex-wrap">
                                    <p className="text-slate-700 font-medium">Lucas González</p>
                                    <span className="text-slate-400">•</span>
                                    <p className="text-slate-700 font-medium">Rosario Stoppiello</p>
                                    <span className="text-slate-400">•</span>
                                    <p className="text-slate-700 font-medium">Luca Benenati</p>
                                    <span className="text-slate-400">•</span>
                                    <p className="text-slate-700 font-medium">Ekaterina Chechina</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Committee;