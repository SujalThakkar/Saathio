'use client'

import { getReliabilityBadge } from '@/lib/reliability'
import { motion } from 'framer-motion'
import { ShieldCheck, Award, Zap, Star } from 'lucide-react'

interface ReliabilityBadgeProps {
    score: number
    showDescription?: boolean
    size?: 'sm' | 'md' | 'lg'
}

export function ReliabilityBadge({
    score,
    showDescription = false,
    size = 'md',
}: ReliabilityBadgeProps) {
    const badge = getReliabilityBadge(score)

    const sizeClasses = {
        sm: 'h-16 w-16 text-lg p-2 border-2',
        md: 'h-24 w-24 text-2xl p-4 border-[3px]',
        lg: 'h-36 w-36 text-4xl p-6 border-[4px]',
    }

    const iconSizes = {
        sm: 16,
        md: 24,
        lg: 32
    }

    const Icon = score >= 90 ? Award : score >= 75 ? ShieldCheck : score >= 50 ? Zap : Star

    return (
        <div className="inline-flex flex-col items-center gap-6">
            <motion.div
                whileHover={{ scale: 1.05, rotate: 5 }}
                className={`relative flex items-center justify-center rounded-full font-black ${badge.bgColor} ${badge.color} ${sizeClasses[size]} border-white shadow-2xl shadow-gray-200 transition-all cursor-help`}
            >
                <div className="absolute -top-1 -right-1 h-6 w-6 rounded-full bg-white border border-gray-100 flex items-center justify-center shadow-lg">
                    <Icon size={iconSizes[size < 'md' ? 'sm' : 'md']} className={badge.color} />
                </div>
                {score}
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                    <circle
                        cx="50%"
                        cy="50%"
                        r="48%"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeDasharray="100 100"
                        className="opacity-20 translate-x-[2%] translate-y-[2%]"
                    />
                </svg>
            </motion.div>

            <div className="text-center">
                <span className={`font-black uppercase tracking-[0.2em] text-[10px] ${badge.color}`}>
                    {badge.label} Rank
                </span>
                {showDescription && (
                    <p className="text-xs font-bold text-gray-400 mt-2 max-w-[200px] leading-relaxed">
                        {badge.description}
                    </p>
                )}
            </div>
        </div>
    )
}
