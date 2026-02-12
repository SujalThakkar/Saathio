'use client'

import { motion } from 'framer-motion'
import { MapPin, Zap, ShieldCheck, Award } from 'lucide-react'

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
}

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
}

export function FeatureGrid() {
    return (
        <section className="py-24 bg-gray-50/50 border-y border-gray-100">
            <div className="container mx-auto px-6">
                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
                >
                    {[
                        {
                            icon: MapPin,
                            title: 'Hyperlocal',
                            desc: 'Find drives within 10km of your exact location.',
                            color: 'bg-blue-100 text-blue-600',
                            glow: 'shadow-blue-200'
                        },
                        {
                            icon: Zap,
                            title: '1-Tap Join',
                            desc: 'No complex forms. Register for any event in 3 seconds.',
                            color: 'bg-purple-100 text-purple-600',
                            glow: 'shadow-purple-200'
                        },
                        {
                            icon: ShieldCheck,
                            title: 'Trust Score',
                            desc: 'Build your reliability score through consistent attendance.',
                            color: 'bg-indigo-100 text-indigo-600',
                            glow: 'shadow-indigo-200'
                        },
                        {
                            icon: Award,
                            title: 'Verified',
                            desc: 'Scan QR at event sites to get instant proof of service.',
                            color: 'bg-pink-100 text-pink-600',
                            glow: 'shadow-pink-200'
                        }
                    ].map((item_data, i) => (
                        <motion.div
                            key={i}
                            variants={item}
                            className="glass-card p-8 rounded-[2rem] hover:-translate-y-2 transition-transform duration-500"
                        >
                            <div className={`h-14 w-14 rounded-2xl ${item_data.color} flex items-center justify-center mb-6 shadow-lg ${item_data.glow}`}>
                                <item_data.icon size={28} />
                            </div>
                            <h3 className="text-xl font-black text-gray-900 mb-2">{item_data.title}</h3>
                            <p className="text-gray-500 font-bold text-sm leading-relaxed">{item_data.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
