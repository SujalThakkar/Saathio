'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export function CTASection() {
    return (
        <section className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="bg-gradient-to-br from-blue-600 to-purple-700 rounded-[3rem] p-12 md:p-24 text-center text-white relative shadow-3xl shadow-blue-200">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none" />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="space-y-8 relative z-10"
                    >
                        <h2 className="text-4xl md:text-7xl font-black leading-tight tracking-tight">
                            Ready to become a<br />Reliable Hero?
                        </h2>
                        <p className="text-xl text-blue-100 font-medium max-w-2xl mx-auto">
                            Register today to join the elite network of volunteers that NGOs trust first.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                            <Link href="/signup">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="px-12 py-5 bg-white text-blue-600 font-black text-xl rounded-2xl shadow-xl transition-all"
                                >
                                    Join for Free
                                </motion.button>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
