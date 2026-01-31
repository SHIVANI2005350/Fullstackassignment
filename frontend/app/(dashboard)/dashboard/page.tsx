'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { motion } from 'framer-motion';
import { CheckCircle, Clock, Package } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
    const { user, token, isLoading } = useAuth();
    const [claims, setClaims] = useState<any[]>([]);
    const [loadingClaims, setLoadingClaims] = useState(true);

    useEffect(() => {
        if (!token) return;

        const fetchClaims = async () => {
            try {
                const data = await api.get<any[]>('/claims', token);
                setClaims(data);
            } catch (error) {
                console.error('Failed to fetch claims', error);
            } finally {
                setLoadingClaims(false);
            }
        };

        fetchClaims();
    }, [token]);

    if (isLoading || loadingClaims) return <div className="p-10 text-center">Loading dashboard...</div>;

    if (!user) {
        return (
            <div className="text-center py-20">
                <p>Please log in to view dashboard.</p>
                <Link href="/login" className="text-indigo-600 hover:underline">Go to Login</Link>
            </div>
        )
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-10"
            >
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-6">
                    <div className="h-20 w-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold">
                        {user.name.charAt(0)}
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">Welcome, {user.name}</h1>
                        <p className="text-gray-500">{user.email}</p>
                        <div className="mt-2 flex items-center">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${user.isVerified ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                {user.isVerified ? 'Verified Account' : 'Unverified Account'}
                            </span>
                        </div>
                        {!user.isVerified && (
                            <p className="mt-2 text-xs text-gray-400 italic">Note: Verification happens automatically upon first successful claim or admin action in this demo.</p>
                        )}
                    </div>
                </div>
            </motion.div>

            <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Your Claimed Deals</h2>
            </div>

            {claims.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-2xl border border-gray-100 border-dashed">
                    <Package className="h-12 w-12 mx-auto text-gray-300 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900">No deals claimed yet</h3>
                    <p className="text-gray-500 mb-6">Start exploring to find premium tools.</p>
                    <Link href="/deals" className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
                        Explore Deals
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {claims.map((claim) => (
                        <motion.div
                            key={claim._id}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
                        >
                            {/* Status indicator */}
                            <div className="absolute top-4 right-4">
                                {claim.status === 'approved' ? (
                                    <span className="flex items-center text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                                        <CheckCircle className="h-3 w-3 mr-1" /> Approved
                                    </span>
                                ) : (
                                    <span className="flex items-center text-xs font-bold text-yellow-600 bg-yellow-50 px-2 py-1 rounded-full">
                                        <Clock className="h-3 w-3 mr-1" /> Pending
                                    </span>
                                )}
                            </div>

                            <h3 className="text-lg font-bold text-gray-900 mb-1">{claim.deal.title}</h3>
                            <p className="text-sm text-gray-500 mb-4">{claim.deal.partnerName}</p>

                            <div className="bg-gray-50 p-4 rounded-lg">
                                <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-1">Discount Details</p>
                                <p className="text-indigo-600 font-bold">{claim.deal.discountDetails}</p>
                            </div>

                            <div className="mt-4 pt-4 border-t border-gray-100 text-xs text-gray-400">
                                Claimed on {new Date(claim.claimedAt).toLocaleDateString()}
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
}
