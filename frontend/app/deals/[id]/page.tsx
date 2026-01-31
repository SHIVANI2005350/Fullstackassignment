'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Lock, CheckCircle, AlertTriangle } from 'lucide-react';
import Link from 'next/link';

export default function DealDetailsPage() {
    const { id } = useParams(); // useParams returns string | undefined
    const router = useRouter();
    const { user, token } = useAuth();
    const [deal, setDeal] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [claiming, setClaiming] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Determine if id is available
    const dealId = Array.isArray(id) ? id[0] : id;

    useEffect(() => {
        if (!dealId) return;

        const fetchDeal = async () => {
            try {
                const data = await api.get<any>(`/deals/${dealId}`);
                setDeal(data);
            } catch (error) {
                console.error('Failed to fetch deal', error);
            } finally {
                setLoading(false);
            }
        };

        fetchDeal();
    }, [dealId]);

    const handleClaim = async () => {
        if (!user) {
            router.push('/login');
            return;
        }

        setClaiming(true);
        setError('');

        try {
            await api.post('/claims', { dealId: deal._id }, token as string);
            setSuccess('Deal claimed successfully! Check your dashboard.');
        } catch (err: any) {
            setError(err.message || 'Failed to claim deal');
        } finally {
            setClaiming(false);
        }
    };

    if (loading) return <div className="p-10 text-center">Loading...</div>;
    if (!deal) return <div className="p-10 text-center">Deal not found</div>;

    const isLocked = deal.isLocked && (!user || !user.isVerified);

    return (
        <div className="max-w-4xl mx-auto px-4 py-10">
            <Link href="/deals" className="inline-flex items-center text-gray-500 hover:text-indigo-600 mb-8 transition-colors">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Deals
            </Link>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100"
            >
                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 p-8 md:p-12 text-center">
                    <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">{deal.title}</h1>
                    <p className="text-xl text-indigo-600 font-semibold">{deal.discountDetails}</p>
                </div>

                <div className="p-8 md:p-12">
                    <div className="flex items-center justify-between mb-8">
                        <span className="bg-gray-100 text-gray-800 px-4 py-1.5 rounded-full text-sm font-medium">
                            {deal.category}
                        </span>
                        <span className="text-gray-500 font-medium">
                            Partner: {deal.partnerName}
                        </span>
                    </div>

                    <div className="prose prose-indigo max-w-none mb-10">
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Description</h3>
                        <p className="text-gray-600 leading-relaxed">{deal.description}</p>
                    </div>

                    {error && (
                        <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl flex items-center">
                            <AlertTriangle className="h-5 w-5 mr-2" />
                            {error}
                        </div>
                    )}

                    {success ? (
                        <div className="mb-6 p-4 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
                            <CheckCircle className="h-6 w-6 mr-2" />
                            {success}
                        </div>
                    ) : (
                        <div className="border-t border-gray-100 pt-8">
                            {isLocked ? (
                                <div className="text-center p-6 bg-gray-50 rounded-2xl border border-gray-200">
                                    <Lock className="h-10 w-10 text-gray-400 mx-auto mb-3" />
                                    <h3 className="text-lg font-bold text-gray-900 mb-2">This Deal is Locked</h3>
                                    <p className="text-gray-600 mb-4">
                                        You need to be a verified user to access this exclusive offer.
                                    </p>
                                    {!user && (
                                        <Link href="/login" className="text-indigo-600 font-semibold hover:underline">
                                            Log in to verify eligibility
                                        </Link>
                                    )}
                                </div>
                            ) : (
                                <button
                                    onClick={handleClaim}
                                    disabled={claiming}
                                    className="w-full py-4 text-center rounded-xl bg-indigo-600 text-white font-bold text-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {claiming ? 'Processing...' : 'Claim This Deal'}
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </motion.div>
        </div>
    );
}
