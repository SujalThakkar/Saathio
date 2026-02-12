'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Github, Twitter, Linkedin, Heart } from 'lucide-react'

export function Footer() {
    return (
        <footer className="bg-white border-t border-gray-100 relative overflow-hidden">
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-50/50 rounded-full blur-3xl -z-10" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-50/50 rounded-full blur-3xl -z-10" />

            <div className="container mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Section */}
                    <div className="space-y-6">
                        <Link href="/" className="flex items-center gap-2 group">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 shadow-lg">
                                <span className="text-lg font-black text-white">S</span>
                            </div>
                            <div className="flex items-center space-x-2 mb-6">
                                <span className="text-2xl font-black tracking-tighter text-gray-900">
                                    Saathio
                                </span>
                            </div>
                        </Link>
                        <p className="text-gray-500 font-medium leading-relaxed max-w-xs">
                            Modernizing community service through reliability, trust, and hyperlocal impact tracking.
                        </p>
                        <div className="flex gap-4">
                            {[Twitter, Github, Linkedin].map((Icon, i) => (
                                <motion.a
                                    key={i}
                                    href="#"
                                    whileHover={{ y: -3, scale: 1.1 }}
                                    className="h-10 w-10 flex items-center justify-center rounded-xl border border-gray-100 text-gray-400 hover:text-blue-600 hover:border-blue-100 transition-all bg-white shadow-sm"
                                >
                                    <Icon size={18} />
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="text-gray-900 font-black mb-6 uppercase tracking-wider text-xs">For Volunteers</h4>
                        <ul className="space-y-4">
                            {['Explore Drives', 'My Dashboard', 'Reliability Score', 'Earn Certificates'].map((item) => (
                                <li key={item}>
                                    <Link href="#" className="text-gray-500 hover:text-blue-600 font-bold text-sm transition-colors">{item}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-gray-900 font-black mb-6 uppercase tracking-wider text-xs">For Organizations</h4>
                        <ul className="space-y-4">
                            {['Post a Drive', 'Manage Volunteers', 'QR Tracking', 'Impact Analytics'].map((item) => (
                                <li key={item}>
                                    <Link href="#" className="text-gray-500 hover:text-purple-600 font-bold text-sm transition-colors">{item}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-gray-900 font-black mb-6 uppercase tracking-wider text-xs">Company</h4>
                        <ul className="space-y-4">
                            {['Our Vision', 'Privacy Policy', 'Terms of Service', 'Contact Support'].map((item) => (
                                <li key={item}>
                                    <Link href="#" className="text-gray-500 hover:text-gray-900 font-bold text-sm transition-colors">{item}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-gray-50 flex flex-col md:flex-row items-center justify-between gap-6">
                    <p className="text-sm font-bold text-gray-400">
                        © 2026 Saathio. All rights reserved.
                    </p>
                    <div className="flex items-center gap-2 text-sm font-bold text-gray-500 bg-gray-50 px-4 py-2 rounded-full">
                        Built with <Heart className="h-4 w-4 text-red-500 fill-red-500 animate-pulse" /> for stronger communities
                    </div>
                </div>
            </div>
        </footer>
    )
}
