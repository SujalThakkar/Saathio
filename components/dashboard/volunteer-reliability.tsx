'use client'

import { motion } from 'framer-motion'
import { ReliabilityBadge } from '@/components/reliability-badge'

interface VolunteerReliabilityProps {
    score: number
    attendedEvents: number
    totalEvents: number
}

export function VolunteerReliability({ score, attendedEvents, totalEvents }: VolunteerReliabilityProps) {
    const attendanceRate = totalEvents > 0 ? Math.round((attendedEvents / totalEvents) * 100) : 0

    return (
        <div className="glass-card p-10 rounded-[3rem] border border-gray-50 bg-gradient-to-br from-white to-blue-50/20">
            <div className="flex flex-col md:flex-row items-center gap-10">
                <motion.div
                    initial={{ rotate: -10, scale: 0.9 }}
                    whileInView={{ rotate: 0, scale: 1 }}
                    className="relative"
                >
                    <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-2xl animate-pulse" />
                    <ReliabilityBadge score={score} size="lg" showDescription />
                </motion.div>

                <div className="flex-1 w-full space-y-8">
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Attendance Consistency</span>
                            <span className="text-sm font-black text-gray-900">
                                {attendanceRate}%
                            </span>
                        </div>
                        <div className="h-3 bg-gray-100 rounded-full overflow-hidden border border-gray-50 shadow-inner">
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: `${attendanceRate}%` }}
                                transition={{ duration: 1, ease: "easeOut" }}
                                className="h-full bg-gradient-to-r from-blue-500 to-purple-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 rounded-2xl bg-white border border-gray-50 shadow-sm">
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Impact Level</p>
                            <p className="text-sm font-black text-gray-900">Community Guardian</p>
                        </div>
                        <div className="p-4 rounded-2xl bg-white border border-gray-50 shadow-sm">
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Rank</p>
                            <p className="text-sm font-black text-blue-600">Top 5% Nearby</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
