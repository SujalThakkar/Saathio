'use client'

import { Bell, Search, ChevronDown, Sparkles, MapPin, LogOut } from 'lucide-react'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { logout } from '@/actions/auth'

interface TopbarProps {
    user: {
        name: string
        email: string
        role: string
        reliabilityScore?: number
    }
}

export function DashboardTopbar({ user }: TopbarProps) {
    const [showNotifications, setShowNotifications] = useState(false)
    const [showUserMenu, setShowUserMenu] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 0)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const handleLogout = async () => {
        await logout()
    }

    const notifications = [
        { id: 1, title: 'Identity Confirmed', message: `Welcome to Saathio, ${user.name.split(' ')[0]}!`, type: 'info' },
        { id: 2, title: 'System Online', message: 'Real-time impact tracking is active.', type: 'success' },
    ]

    return (
        <header
            className={`sticky top-0 z-30 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-xl border-b border-gray-100 py-3' : 'bg-transparent py-5'
                }`}
        >
            <div className="flex items-center justify-between px-8">
                {/* Visual Greeting */}
                <div className="hidden lg:flex items-center gap-4">
                    <div className="h-10 w-10 flex items-center justify-center rounded-2xl bg-white shadow-xl shadow-blue-500/5 border border-gray-50">
                        <Sparkles className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                        <h2 className="text-sm font-black text-gray-900 leading-none">Welcome back, {user.name.split(' ')[0]}</h2>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Impact Session Active</p>
                    </div>
                </div>

                {/* Right Section */}
                <div className="flex items-center gap-4 ml-auto">
                    {/* Status Badge */}
                    <div className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-green-50/50 border border-green-100">
                        <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-[10px] font-black text-green-700 uppercase tracking-widest">Live Syncing</span>
                    </div>

                    {/* Notifications */}
                    <div className="relative">
                        <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setShowNotifications(!showNotifications)}
                            className="relative h-11 w-11 flex items-center justify-center rounded-2xl bg-white border border-gray-100 hover:border-blue-200 transition-colors shadow-sm"
                        >
                            <Bell className="h-5 w-5 text-gray-700" />
                            <span className="absolute top-2.5 right-2.5 h-2 w-2 bg-blue-500 rounded-full ring-2 ring-white" />
                        </motion.button>

                        <AnimatePresence>
                            {showNotifications && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                    className="absolute right-0 mt-4 w-80 bg-white rounded-3xl shadow-3xl border border-gray-50 overflow-hidden"
                                >
                                    <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                                        <h3 className="font-black text-gray-900">Alert Center</h3>
                                        <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Clear All</span>
                                    </div>
                                    <div className="p-2">
                                        {notifications.map((n) => (
                                            <div key={n.id} className="p-4 rounded-2xl hover:bg-gray-50 transition-colors group cursor-pointer">
                                                <p className="font-black text-[12px] text-gray-900 group-hover:text-blue-600">{n.title}</p>
                                                <p className="text-[10px] font-bold text-gray-400 mt-0.5">{n.message}</p>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="p-4 text-center bg-gray-50/50">
                                        <button className="text-[10px] font-black text-gray-500 hover:text-gray-900 transition-colors uppercase tracking-widest">
                                            Vew All Notifications
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* User Profile */}
                    <div className="relative">
                        <motion.button
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setShowUserMenu(!showUserMenu)}
                            className="flex items-center gap-3 pl-1.5 pr-3 py-1.5 rounded-2xl bg-white border border-gray-100 hover:border-purple-200 transition-colors shadow-sm"
                        >
                            <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white font-black text-xs shadow-lg">
                                {user.name.charAt(0)}
                            </div>
                            <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
                        </motion.button>

                        <AnimatePresence>
                            {showUserMenu && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                    className="absolute right-0 mt-4 w-64 bg-white rounded-3xl shadow-3xl border border-gray-50 overflow-hidden p-2"
                                >
                                    <div className="p-4 border-b border-gray-50">
                                        <p className="font-black text-gray-900 leading-none truncate">{user.name}</p>
                                        <p className="text-[10px] font-bold text-gray-400 mt-2 truncate">{user.email}</p>
                                        {user.reliabilityScore !== undefined && (
                                            <div className="mt-4 p-3 rounded-2xl bg-blue-50/50 border border-blue-100 flex items-center justify-between">
                                                <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Score</span>
                                                <span className="text-sm font-black text-blue-700">{user.reliabilityScore}%</span>
                                            </div>
                                        )}
                                    </div>
                                    <div className="p-1">
                                        <Link
                                            href={user.role === 'Volunteer' ? "/dashboard/volunteer/profile" : "/dashboard/ngo"}
                                            className="flex items-center gap-3 px-4 py-3 text-xs font-black uppercase tracking-widest text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-2xl transition-all"
                                        >
                                            Management
                                        </Link>
                                        <div className="h-px bg-gray-50 my-1 mx-2" />
                                        <button
                                            onClick={handleLogout}
                                            className="w-full flex items-center gap-3 px-4 py-3 text-xs font-black uppercase tracking-widest text-red-500 hover:bg-red-50 rounded-2xl transition-all"
                                        >
                                            <LogOut size={14} />
                                            Sign Out
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </header>
    )
}
