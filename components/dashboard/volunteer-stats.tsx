'use client'

import { StatCard } from './stat-card'
import { Calendar, Award, Clock, ShieldCheck } from 'lucide-react'

interface VolunteerStatsProps {
    reliabilityScore: number
    totalEvents: number
    attendedEvents: number
    upcomingEventsCount: number
    totalHours: number
}

export function VolunteerStats({
    reliabilityScore,
    totalEvents,
    attendedEvents,
    upcomingEventsCount,
    totalHours
}: VolunteerStatsProps) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <StatCard
                title="Trust Index"
                value={`${reliabilityScore}%`}
                icon={ShieldCheck}
                color="blue"
                trend={{ value: 5, isPositive: true }}
            />
            <StatCard
                title="Total Quests"
                value={totalEvents}
                icon={Calendar}
                color="purple"
            />
            <StatCard
                title="Victories"
                value={attendedEvents}
                icon={Award}
                color="green"
            />
            <StatCard
                title="Total Hours"
                value={totalHours}
                icon={Clock}
                color="orange"
            />
        </div>
    )
}
