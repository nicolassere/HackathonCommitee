// src/components/Committee/CommitteeMemberCard.tsx

import React from 'react';
import { CommitteeMember } from './committeeData';
import { useLanguage } from '../../contexts/LanguageContext';

interface CommitteeMemberCardProps {
    member: CommitteeMember;
}

const CommitteeMemberCard: React.FC<CommitteeMemberCardProps> = ({ member }) => {
    const { t } = useLanguage();

    return (
        <div className="flex flex-col items-center text-center group">
            {/* Imagen */}
            <div className="mb-3 relative overflow-hidden rounded-full">
                <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 rounded-full object-cover transition-transform duration-300 group-hover:scale-110"
                    onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = '/Img/default-avatar.jpg';
                    }}
                />
                {/* Overlay opcional en hover */}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-opacity duration-300 rounded-full"></div>
            </div>

            {/* Nombre */}
            <h3 className="text-base font-semibold text-slate-900 mb-1">
                {member.name}
            </h3>

            {/* Rol */}
            <p className="text-sm text-slate-600">
                {t(member.role)}
            </p>
        </div>
    );
};

export default CommitteeMemberCard;