'use client'

import { motion } from 'framer-motion'
import { Sparkles, ArrowRight, LayoutDashboard } from 'lucide-react'
import Link from 'next/link'

interface HomeHeroProps {
    session?: {
        userId: string
        role: string
    } | null
}

export function HomeHero({ session }: HomeHeroProps) {
    return (
        <section className="relative pt-12 pb-24 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none -z-10">
                <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-purple-200/30 rounded-full blur-[120px] animate-pulse" />
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-200/20 rounded-full blur-[120px] animate-pulse" />
            </div>

            <div className="container mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-black uppercase tracking-widest mb-10 shadow-sm"
                >
                    <Sparkles className="h-3.5 w-3.5" />
                    Empowering 10,000+ Local Heroes
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-5xl md:text-8xl font-black tracking-tight text-gray-900 leading-[0.9] mb-8"
                >
                    Make Volunteering<br />
                    <span className="text-gradient drop-shadow-sm">Reliable & Predictable</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="mt-6 text-xl md:text-2xl font-medium text-gray-500 max-w-2xl mx-auto leading-relaxed"
                >
                    The first hyperlocal platform where every commitment builds trust. Join NGO drives and earn proof of your impact.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6"
                >
                    {session ? (
                        <Link href={session.role === 'NGO' ? '/dashboard/ngo' : '/dashboard/volunteer'}>
                            <motion.button
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                className="group px-10 py-5 bg-gray-900 rounded-2xl text-white font-black text-lg flex items-center gap-3 shadow-2xl shadow-gray-300 transition-all hover:bg-black"
                            >
                                <LayoutDashboard className="h-5 w-5 text-blue-400" />
                                Go to Dashboard
                                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            </motion.button>
                        </Link>
                    ) : (
                        <Link href="/signup">
                            <motion.button
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                className="group px-10 py-5 bg-gray-900 rounded-2xl text-white font-black text-lg flex items-center gap-3 shadow-2xl shadow-gray-300 transition-all hover:bg-black"
                            >
                                Start Volunteering
                                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            </motion.button>
                        </Link>
                    )}
                    <Link href="#discover">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.98 }}
                            className="px-10 py-5 bg-white border-2 border-gray-100 rounded-2xl text-gray-900 font-black text-lg hover:border-blue-200 transition-all"
                        >
                            Explore Drives
                        </motion.button>
                    </Link>
                </motion.div>
            </div>
        </section>
    )
}
