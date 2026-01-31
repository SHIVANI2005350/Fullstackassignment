'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';
import DealCard from '@/components/shared/DealCard';
import { useAuth } from '@/context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Loader2 } from 'lucide-react';

export default function DealsPage() {
    const [deals, setDeals] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('All');
    const [showLockedOnly, setShowLockedOnly] = useState(false);

    useEffect(() => {
        const fetchDeals = async () => {
            try {
                const data = await api.get<any[]>('/deals');
                setDeals(data);
            } catch (error) {
                console.error('Failed to fetch deals', error);
            } finally {
                setLoading(false);
            }
        };

        fetchDeals();
    }, []);

    const categories = ['All', ...Array.from(new Set(deals.map(d => d.category)))];

    const filteredDeals = deals.filter(deal => {
        const matchesSearch = deal.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            deal.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = filterCategory === 'All' || deal.category === filterCategory;
        const matchesLocked = showLockedOnly ? deal.isLocked : true;

        return matchesSearch && matchesCategory && matchesLocked;
    });

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-10 text-center"
            >
                <h1 className="text-4xl font-bold text-gray-900 mb-4">Curated SaaS Deals</h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                    Exclusive discounts on the best tools for your startup.
                </p>
            </motion.div>

            {/* Filters */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-8 sticky top-20 z-40"
            >
                <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                        <input
                            type="text"
                            placeholder="Search deals..."
                            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setFilterCategory(cat)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${filterCategory === cat
                                        ? 'bg-indigo-600 text-white'
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* Grid */}
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence>
                    {filteredDeals.map(deal => (
                        <DealCard key={deal._id} deal={deal} isVerified={user?.isVerified} />
                    ))}
                </AnimatePresence>
            </motion.div>

            {filteredDeals.length === 0 && (
                <div className="text-center py-20 text-gray-500">
                    <Filter className="h-12 w-12 mx-auto mb-4 opacity-20" />
                    <p className="text-lg">No deals found matching your criteria.</p>
                </div>
            )}
        </div>
    );
}
