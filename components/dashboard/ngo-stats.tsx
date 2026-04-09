'use client'

import { StatCard } from './stat-card'
import { Users, Activity, ShieldCheck, TrendingUp } from 'lucide-react'

interface NGOStatsProps {
    totalVolunteers: number
    activeEvents: number
    totalAttendance: number
    totalEvents: number
    totalImpactHours: number
}

export function NGOStats({
    totalVolunteers,
    activeEvents,
    totalAttendance,
    totalEvents,
    totalImpactHours
}: NGOStatsProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <StatCard
                title="Engaged Heroes"
                value={totalVolunteers}
                icon={Users}
                color="blue"
                trend={{ value: 12, isPositive: true }}
            />
            <StatCard
                title="Live Missions"
                value={activeEvents}
                icon={Activity}
                color="purple"
            />
            <StatCard
                title="Proof of Impact"
                value={totalAttendance}
                icon={ShieldCheck}
                color="green"
                trend={{ value: 8, isPositive: true }}
            />
            <StatCard
                title="Impact Hours"
                value={totalImpactHours}
                icon={TrendingUp}
                color="orange"
            />
        </div>
    )
}
