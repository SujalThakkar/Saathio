'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Home, ArrowLeft, Ghost } from 'lucide-react'

export default function NotFound() {
    return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center select-none overflow-hidden relative">
            {/* Background Decorations */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[10%] left-[5%] w-64 h-64 bg-blue-50 rounded-full blur-3xl opacity-50" />
                <div className="absolute bottom-[10%] right-[5%] w-96 h-96 bg-purple-50 rounded-full blur-3xl opacity-50" />
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="relative z-10"
            >
                {/* 404 Visual */}
                <div className="relative mb-8">
                    <motion.h1
                        initial={{ y: 20 }}
                        animate={{ y: 0 }}
                        className="text-[12rem] font-black leading-none bg-gradient-to-br from-blue-600 to-purple-600 bg-clip-text text-transparent opacity-10"
                    >
                        404
                    </motion.h1>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <motion.div
                            animate={{
                                y: [0, -20, 0],
                                rotate: [0, 5, -5, 0]
                            }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        >
                            <Ghost className="w-32 h-32 text-blue-600" />
                        </motion.div>
                    </div>
                </div>

                {/* Text Content */}
                <div className="max-w-md mx-auto space-y-4">
                    <h2 className="text-4xl font-black text-gray-900 tracking-tight">
                        Oops! Lost in the Matrix?
                    </h2>
                    <p className="text-lg text-gray-500 font-medium leading-relaxed">
                        The page you're looking for has vanished into thin air. Maybe it went on a volunteer mission without telling us!
                    </p>
                </div>

                {/* Action Buttons */}
                <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link href="/">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="flex items-center gap-2 px-8 py-4 bg-gray-900 text-white rounded-2xl font-black text-sm shadow-xl shadow-gray-200 transition-all hover:bg-gray-800"
                        >
                            <Home className="w-4 h-4" />
                            Return Home
                        </motion.button>
                    </Link>

                    <button
                        onClick={() => window.history.back()}
                        className="flex items-center gap-2 px-8 py-4 bg-white text-gray-900 border-2 border-gray-100 rounded-2xl font-black text-sm transition-all hover:bg-gray-50"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Go Back
                    </button>
                </div>
            </motion.div>

            {/* Floating Elements */}
            {[...Array(6)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute hidden lg:block"
                    initial={{
                        x: Math.random() * 100 - 50,
                        y: Math.random() * 100 - 50,
                        opacity: 0
                    }}
                    animate={{
                        x: [0, Math.random() * 40 - 20, 0],
                        y: [0, Math.random() * 40 - 20, 0],
                        opacity: [0.1, 0.3, 0.1]
                    }}
                    transition={{
                        duration: 5 + Math.random() * 5,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    style={{
                        top: `${Math.random() * 80 + 10}%`,
                        left: `${Math.random() * 80 + 10}%`,
                    }}
                >
                    <div className={`w-${i % 2 === 0 ? '4' : '2'} h-${i % 2 === 0 ? '4' : '2'} rounded-full bg-blue-400/20`} />
                </motion.div>
            ))}
        </div>
    )
}
