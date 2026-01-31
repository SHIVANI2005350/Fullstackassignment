'use client';

import { motion } from 'framer-motion';
import { Lock, Unlock, ArrowRight, ExternalLink } from 'lucide-react';
import Link from 'next/link';

interface Deal {
    _id: string;
    title: string;
    description: string;
    discountDetails: string;
    partnerName: string;
    category: string;
    isLocked: boolean;
}

interface DealCardProps {
    deal: Deal;
    isVerified?: boolean;
}

export default function DealCard({ deal, isVerified }: DealCardProps) {
    const isAccessible = !deal.isLocked || isVerified;

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            whileHover={{ y: -5 }}
            className={`relative rounded-2xl p-6 border transition-all h-full flex flex-col ${isAccessible
                    ? 'bg-white border-gray-100 shadow-sm hover:shadow-xl'
                    : 'bg-gray-50 border-gray-200 opacity-90'
                }`}
        >
            <div className="flex justify-between items-start mb-4">
                <div className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide">
                    {deal.category}
                </div>
                {deal.isLocked && (
                    <div className={`p-2 rounded-full ${isVerified ? 'bg-green-100 text-green-600' : 'bg-gray-200 text-gray-500'}`}>
                        {isVerified ? <Unlock size={16} /> : <Lock size={16} />}
                    </div>
                )}
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-2 truncate" title={deal.title}>{deal.title}</h3>
            <p className="text-sm font-medium text-gray-500 mb-1">{deal.partnerName}</p>

            <div className="mt-2 mb-4">
                <span className="text-2xl font-bold text-indigo-600 break-words">{deal.discountDetails}</span>
            </div>

            <p className="text-gray-600 text-sm mb-6 flex-grow line-clamp-3">{deal.description}</p>

            <div className="mt-auto pt-4 border-t border-gray-100">
                <Link
                    href={`/deals/${deal._id}`}
                    className={`group flex items-center justify-center w-full py-2.5 rounded-lg text-sm font-medium transition-all ${isAccessible
                            ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md hover:shadow-lg'
                            : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                        }`}
                >
                    {isAccessible ? 'View Deal' : 'Locked Deal'}
                    {isAccessible && <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />}
                </Link>
            </div>
        </motion.div>
    );
}
