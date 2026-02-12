'use client'

import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react'
import { motion } from 'framer-motion'

interface StatCardProps {
    title: string
    value: string | number
    icon: LucideIcon
    trend?: {
        value: number
        isPositive: boolean
    }
    color?: 'blue' | 'green' | 'purple' | 'orange'
}

export function StatCard({ title, value, icon: Icon, trend, color = 'blue' }: StatCardProps) {
    const colorClasses = {
        blue: 'bg-blue-50 text-blue-600 border-blue-100',
        green: 'bg-green-50 text-green-600 border-green-100',
        purple: 'bg-purple-50 text-purple-600 border-purple-100',
        orange: 'bg-orange-50 text-orange-600 border-orange-100',
    }

    const glowClasses = {
        blue: 'group-hover:shadow-blue-500/10',
        green: 'group-hover:shadow-green-500/10',
        purple: 'group-hover:shadow-purple-500/10',
        orange: 'group-hover:shadow-orange-500/10',
    }

    return (
        <motion.div
            whileHover={{ y: -4 }}
            className={`group bg-white rounded-[2rem] border border-gray-100 p-8 transition-all duration-300 hover:border-gray-200 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] ${glowClasses[color]}`}
        >
            <div className="flex items-start justify-between">
                <div className="flex-1">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">{title}</p>
                    <div className="flex items-baseline gap-2">
                        <h3 className="text-4xl font-black text-gray-900 tracking-tight">{value}</h3>
                        {trend && (
                            <div className={`flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10px] font-black ${trend.isPositive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                }`}>
                                {trend.isPositive ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
                                {Math.abs(trend.value)}%
                            </div>
                        )}
                    </div>
                    {trend && (
                        <p className="text-[10px] font-bold text-gray-400 mt-2 uppercase tracking-wider italic opacity-0 group-hover:opacity-100 transition-opacity">
                            Growing vs last month
                        </p>
                    )}
                </div>
                <div className={`h-14 w-14 rounded-2xl border ${colorClasses[color]} flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-500`}>
                    <Icon size={28} />
                </div>
            </div>
        </motion.div>
    )
}
