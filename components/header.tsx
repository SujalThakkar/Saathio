'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { User as UserIcon, LogOut, LayoutDashboard } from 'lucide-react'
import { logout } from '@/actions/auth'

interface HeaderProps {
    session?: {
        userId: string
        name: string
        role: string
    } | null
}

export function Header({ session }: HeaderProps) {
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const handleLogout = async () => {
        await logout()
    }

    return (
        <header
            className={`sticky top-0 z-50 w-full transition-all duration-300 ${scrolled
                ? 'bg-white/70 backdrop-blur-xl border-b border-white/20 py-3 shadow-xl shadow-blue-500/5'
                : 'bg-transparent py-5'
                }`}
        >
            <div className="container mx-auto flex items-center justify-between px-6">
                <Link href="/" className="flex items-center gap-3 group">
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 shadow-lg shadow-blue-200 group-hover:shadow-blue-300 transition-all"
                    >
                        <span className="text-xl font-black text-white">S</span>
                    </motion.div>
                    <span className="text-2xl font-black tracking-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent group-hover:opacity-80 transition-opacity">
                        Saathio
                    </span>
                </Link>

                <nav className="hidden md:flex items-center gap-8">
                    {['Discover', 'How it Works', 'Impact'].map((item) => (
                        <Link
                            key={item}
                            href={item === 'Discover' ? '/#discover' : '#'}
                            className="text-sm font-bold text-gray-600 hover:text-blue-600 transition-colors relative group py-1"
                        >
                            {item}
                            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full" />
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center gap-4">
                    {!session ? (
                        <>
                            <Link
                                href="/login"
                                className="hidden sm:block text-sm font-bold text-gray-700 hover:text-blue-600 transition-colors"
                            >
                                Sign In
                            </Link>
                            <Link
                                href="/signup"
                            >
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="rounded-xl bg-gray-900 px-6 py-2.5 text-sm font-black text-white shadow-xl shadow-gray-200 hover:bg-black transition-all"
                                >
                                    Join Now
                                </motion.button>
                            </Link>
                        </>
                    ) : (
                        <div className="flex items-center gap-4">
                            <Link href={session.role === 'NGO' ? '/dashboard/ngo' : '/dashboard/volunteer'}>
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="flex items-center gap-2 rounded-xl border border-gray-100 bg-white px-4 py-2 hover:bg-gray-50 transition-all shadow-sm"
                                >
                                    <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-[10px]">
                                        {session.name?.[0] || 'U'}
                                    </div>
                                    <span className="text-xs font-black text-gray-700 hidden sm:inline">{session.name?.split(' ')[0] || 'User'}</span>
                                </motion.button>
                            </Link>
                            <button
                                onClick={handleLogout}
                                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                                title="Sign Out"
                            >
                                <LogOut size={18} />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    )
}
