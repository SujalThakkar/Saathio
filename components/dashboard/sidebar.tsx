'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import {
    LayoutDashboard,
    Calendar,
    Users,
    Award,
    BarChart3,
    Settings,
    FileText,
    Bell,
    User,
    LogOut,
    Menu,
    X,
    Heart,
    Zap
} from 'lucide-react'
import { useState } from 'react'
import { logout } from '@/actions/auth'
import { useRouter } from 'next/navigation'

interface SidebarProps {
    role: 'VOLUNTEER' | 'NGO' | 'ADMIN'
}

export function DashboardSidebar({ role }: SidebarProps) {
    const pathname = usePathname()
    const router = useRouter()
    const [isMobileOpen, setIsMobileOpen] = useState(false)

    const volunteerLinks = [
        { href: '/dashboard/volunteer', label: 'Overview', icon: LayoutDashboard },
        { href: '/dashboard/volunteer/events', label: 'My Projects', icon: Zap },
        { href: '/', label: 'Discover Missions', icon: Calendar },
        { href: '/dashboard/volunteer/certificates', label: 'Proof of Impact', icon: Award },
        { href: '/dashboard/volunteer/profile', label: 'Identity', icon: User },
    ]

    const ngoLinks = [
        { href: '/dashboard/ngo', label: 'Command Center', icon: LayoutDashboard },
        { href: '/dashboard/ngo/events', label: 'Drives', icon: Calendar },
        { href: '/dashboard/ngo/volunteers', label: 'Talent Pool', icon: Users },
        { href: '/dashboard/ngo/analytics', label: 'Analytics', icon: BarChart3 },
        { href: '/dashboard/ngo/certificates', label: 'Certification', icon: FileText },
    ]

    const adminLinks = [
        { href: '/admin', label: 'System Health', icon: LayoutDashboard },
        { href: '/admin/ngos', label: 'Vetting', icon: Users },
        { href: '/admin/reports', label: 'Audit Logs', icon: BarChart3 },
    ]

    const links = role === 'VOLUNTEER' ? volunteerLinks : role === 'NGO' ? ngoLinks : adminLinks
    const settingsHref = role === 'VOLUNTEER' ? '/dashboard/volunteer/settings' : role === 'NGO' ? '/dashboard/ngo/settings' : '/admin/settings'

    const handleLogout = async () => {
        await logout()
        router.push('/login')
    }

    return (
        <>
            <button
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className="lg:hidden fixed top-5 left-6 z-50 p-2.5 rounded-xl bg-white/80 backdrop-blur-md border border-gray-100 shadow-xl"
            >
                {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            {isMobileOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="lg:hidden fixed inset-0 bg-gray-900/20 backdrop-blur-sm z-40"
                    onClick={() => setIsMobileOpen(false)}
                />
            )}

            <aside
                className={`
          fixed lg:sticky top-0 left-0 z-40 h-screen w-72 bg-white border-r border-gray-100
          transition-all duration-300 ease-in-out shadow-2xl shadow-blue-500/[0.02]
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
            >
                <div className="flex flex-col h-full bg-gradient-to-b from-white via-white to-blue-50/10">
                    {/* Logo Section */}
                    <div className="p-8">
                        <Link href="/" className="flex items-center gap-3 group">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 shadow-lg shadow-blue-200 group-hover:scale-105 transition-transform">
                                <span className="text-xl font-black text-white">S</span>
                            </div>
                            <div>
                                <span className="text-xl font-black tracking-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent leading-none">
                                    Saathio
                                </span>
                                <div className="flex items-center gap-1.5 mt-1">
                                    <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{role}</p>
                                </div>
                            </div>
                        </Link>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 px-4 py-2 space-y-2 overflow-y-auto">
                        <div className="px-4 mb-4">
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Main Hub</p>
                        </div>
                        {links.map((link, idx) => {
                            const Icon = link.icon
                            const isActive = pathname === link.href

                            return (
                                <motion.div
                                    key={link.href}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: idx * 0.05 }}
                                >
                                    <Link
                                        href={link.href}
                                        onClick={() => setIsMobileOpen(false)}
                                        className={`
                                            group flex items-center gap-4 px-4 py-3.5 rounded-2xl font-bold text-sm transition-all
                                            ${isActive
                                                ? 'bg-gray-900 text-white shadow-xl shadow-gray-200 translate-x-1'
                                                : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                                            }
                                        `}
                                    >
                                        <Icon className={`h-5 w-5 transition-transform group-hover:scale-110 ${isActive ? 'text-blue-400' : ''}`} />
                                        {link.label}
                                    </Link>
                                </motion.div>
                            )
                        })}
                    </nav>

                    {/* Footer / Account */}
                    <div className="p-6 border-t border-gray-50 space-y-2">
                        <Link
                            href={settingsHref}
                            className={`
                                flex items-center gap-4 px-4 py-3 rounded-2xl font-bold text-sm transition-all
                                ${pathname === settingsHref
                                    ? 'bg-gray-900 text-white shadow-xl shadow-gray-200'
                                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'}
                            `}
                        >
                            <Settings className="h-5 w-5" />
                            Settings
                        </Link>

                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl font-bold text-sm text-red-500 hover:bg-red-50 transition-all group"
                        >
                            <LogOut className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            Sign Out
                        </button>

                        <div className="mt-6 p-4 rounded-3xl bg-gradient-to-br from-blue-600 to-purple-600 text-white relative overflow-hidden group cursor-pointer">
                            <div className="absolute top-0 right-0 p-2 opacity-20 transform translate-x-2 -translate-y-2">
                                <Heart className="h-12 w-12" />
                            </div>
                            <p className="text-xs font-black uppercase tracking-widest opacity-80 mb-1">Impact Goal</p>
                            <p className="text-sm font-black mb-3">Help 5 Drives</p>
                            <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: '60%' }}
                                    className="h-full bg-white shadow-[0_0_10px_white]"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    )
}
