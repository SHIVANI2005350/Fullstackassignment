'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { motion } from 'framer-motion';
import { LogOut, Rocket, User as UserIcon } from 'lucide-react';

export default function Navbar() {
    const { user, logout } = useAuth();

    return (
        <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <Link href="/" className="flex items-center space-x-2">
                        <Rocket className="h-6 w-6 text-indigo-600" />
                        <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                            FounderDeals
                        </span>
                    </Link>

                    <div className="flex items-center space-x-6">
                        <Link href="/deals" className="text-gray-600 hover:text-indigo-600 transition-colors font-medium">
                            Explore Deals
                        </Link>

                        {user ? (
                            <div className="flex items-center space-x-4">
                                <Link href="/dashboard" className="flex items-center text-gray-600 hover:text-indigo-600 transition-colors">
                                    <UserIcon className="h-5 w-5 mr-1" />
                                    <span className="font-medium">{user.name}</span>
                                </Link>
                                <button
                                    onClick={logout}
                                    className="p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-500"
                                >
                                    <LogOut className="h-5 w-5" />
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-3">
                                <Link
                                    href="/login"
                                    className="px-4 py-2 text-gray-600 hover:text-indigo-600 font-medium transition-colors"
                                >
                                    Log in
                                </Link>
                                <Link
                                    href="/register"
                                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-all transform hover:scale-105"
                                >
                                    Sign up
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
