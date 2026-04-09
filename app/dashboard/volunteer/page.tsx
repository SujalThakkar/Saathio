import { VolunteerStats } from '@/components/dashboard/volunteer-stats'
import { VolunteerReliability } from '@/components/dashboard/volunteer-reliability'
import { Calendar, Award, TrendingUp, Clock, Zap, MapPin, ArrowRight, ShieldCheck, Heart } from 'lucide-react'
import { prisma } from '@/lib/prisma'
import { formatDateTime } from '@/lib/date'
import Link from 'next/link'
import { getSession } from '@/lib/session'
import { redirect } from 'next/navigation'

export default async function VolunteerDashboard() {
    const session = await getSession()

    if (!session || session.role !== 'VOLUNTEER') {
        redirect('/login')
    }

    const userId = session.userId

    // Fetch user data with real session
    const user = await prisma.user.findUnique({
        where: { id: userId },
        include: {
            registrations: {
                include: {
                    drive: {
                        include: {
                            ngo: true,
                        },
                    },
                },
                orderBy: {
                    createdAt: 'desc',
                },
            },
        },
    })

    if (!user) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] glass-card rounded-[3rem] p-12 text-center">
                <div className="h-20 w-20 rounded-3xl bg-red-50 flex items-center justify-center mb-6">
                    <Heart className="h-10 w-10 text-red-500" />
                </div>
                <h2 className="text-3xl font-black text-gray-900 mb-2">User identity lost</h2>
                <p className="text-gray-500 font-bold mb-8 max-w-sm">We couldn&apos;t retrieve your volunteer profile. Try logging in again.</p>
                <Link href="/login" className="px-8 py-4 bg-gray-900 text-white rounded-2xl font-black text-sm">Return to Login</Link>
            </div>
        )
    }

    // Calculate statistics
    const totalEvents = user.registrations.length
    const attendedEvents = user.registrations.filter(r => r.status === 'ATTENDED').length
    const totalHours = user.registrations
        .filter(r => r.status === 'ATTENDED')
        .reduce((acc, r) => acc + ((r.drive as any).durationHours || 0), 0)

    const upcomingEventsCount = user.registrations.filter(
        r => r.status === 'REGISTERED' && new Date(r.drive.eventDate) > new Date()
    ).length

    // Get upcoming events
    const upcomingRegistrations = user.registrations
        .filter(r => r.status === 'REGISTERED' && new Date(r.drive.eventDate) > new Date())
        .slice(0, 3)

    return (
        <div className="space-y-12 animate-in fade-in duration-700">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <span className="h-2 w-2 rounded-full bg-blue-500" />
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Active Status: Reliable Hero</span>
                    </div>
                    <h1 className="text-4xl font-black text-gray-900 tracking-tight">Your Impact <span className="text-gradient">Journey</span></h1>
                    <p className="text-gray-500 font-bold mt-1">Hello {user.name.split(' ')[0]}! You have {upcomingEventsCount} missions scheduled this week.</p>
                </div>
                <Link
                    href="/"
                    className="flex items-center gap-3 px-8 py-4 bg-gray-900 text-white rounded-2xl font-black text-sm shadow-2xl shadow-gray-200 hover:bg-black transition-all transform hover:-translate-y-1"
                >
                    <Zap size={18} className="text-blue-400" />
                    Discover Missions
                </Link>
            </div>

            {/* Stats Grid */}
            <VolunteerStats
                reliabilityScore={user.reliabilityScore}
                totalEvents={totalEvents}
                attendedEvents={attendedEvents}
                upcomingEventsCount={upcomingEventsCount}
                totalHours={totalHours}
            />

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Reliability Center - Left Col */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-black text-gray-900 tracking-tight">Reliability Breakdown</h2>
                    </div>

                    <VolunteerReliability
                        score={user.reliabilityScore}
                        attendedEvents={attendedEvents}
                        totalEvents={totalEvents}
                    />

                    <div className="flex items-center justify-between pt-6">
                        <h2 className="text-2xl font-black text-gray-900 tracking-tight">Active Missions</h2>
                        <Link href="/dashboard/volunteer/events" className="text-xs font-black text-blue-600 uppercase tracking-widest hover:text-blue-700 transition-colors">
                            Full Mission Log →
                        </Link>
                    </div>

                    <div className="space-y-4">
                        {upcomingRegistrations.length > 0 ? (
                            upcomingRegistrations.map((reg) => (
                                <div
                                    key={reg.id}
                                    className="group glass-card p-6 rounded-[2rem] flex items-center gap-6 hover:shadow-2xl transition-all duration-500 border border-gray-50"
                                >
                                    <div className="h-20 w-20 flex-shrink-0 bg-blue-50/50 rounded-2xl flex items-center justify-center border border-blue-100 group-hover:scale-110 transition-transform duration-500">
                                        <Zap className="h-10 w-10 text-blue-600" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-xl font-black text-gray-900 truncate">{reg.drive.title}</h3>
                                        <div className="flex items-center gap-4 mt-2">
                                            <div className="flex items-center gap-1.5 text-xs font-bold text-gray-400">
                                                <Heart size={14} className="text-red-500" />
                                                <span className="font-medium">{reg.drive.ngo.name}</span>
                                            </div>
                                            <div className="flex items-center gap-1.5 text-xs font-bold text-gray-400">
                                                <MapPin size={14} className="text-purple-500" />
                                                <span className="truncate">{(reg.drive as any).location}</span>
                                            </div>
                                        </div>
                                        <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest mt-4">
                                            Starts: {formatDateTime(reg.drive.eventDate)}
                                        </p>
                                    </div>
                                    <Link
                                        href={`/drive/${reg.drive.id}`}
                                        className="h-12 w-12 flex items-center justify-center rounded-2xl bg-gray-50 text-gray-400 hover:bg-gray-900 hover:text-white transition-all shadow-sm"
                                    >
                                        <ArrowRight size={20} />
                                    </Link>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-16 bg-white rounded-[2.5rem] border-2 border-dashed border-gray-100">
                                <Zap className="h-12 w-12 text-gray-200 mx-auto mb-4" />
                                <h3 className="font-black text-gray-900">No active missions</h3>
                                <p className="text-gray-400 font-bold text-sm mt-1 mb-8">Ready to start your impact journey?</p>
                                <Link
                                    href="/"
                                    className="px-8 py-3 bg-blue-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-700 transition-all"
                                >
                                    Explore Nearby Missions
                                </Link>
                            </div>
                        )}
                    </div>
                </div>

                {/* Side Section - History Log */}
                <div className="space-y-6">
                    <h2 className="text-2xl font-black text-gray-900 tracking-tight">Mission Ledger</h2>
                    <div className="glass-card p-6 rounded-[2.5rem] space-y-8 min-h-[500px]">
                        {user.registrations.slice(0, 6).map((reg, idx) => {
                            const statusColors = {
                                REGISTERED: 'bg-blue-50 text-blue-600 border-blue-100',
                                ATTENDED: 'bg-green-50 text-green-600 border-green-100',
                                NO_SHOW: 'bg-red-50 text-red-600 border-red-100',
                                CANCELLED: 'bg-gray-50 text-gray-500 border-gray-100',
                            }

                            return (
                                <div key={reg.id} className="flex gap-4 relative group">
                                    <div className="flex flex-col items-center gap-2">
                                        <div className="h-10 w-10 rounded-xl bg-white flex items-center justify-center text-gray-400 border border-gray-100 shadow-sm z-10 group-hover:scale-110 transition-transform">
                                            {reg.status === 'ATTENDED' ? <Award size={18} className="text-green-500" /> : <Clock size={18} />}
                                        </div>
                                        {idx !== 5 && idx !== user.registrations.length - 1 && (
                                            <div className="w-0.5 h-full bg-gray-50 absolute top-10" />
                                        )}
                                    </div>
                                    <div className="flex-1 pb-4">
                                        <p className="text-sm font-black text-gray-900 leading-tight">{reg.drive.title}</p>
                                        <div className={`inline-flex px-2 py-0.5 mt-2 rounded-lg border text-[8px] font-black uppercase tracking-widest ${statusColors[reg.status as keyof typeof statusColors]}`}>
                                            {reg.status.replace('_', ' ')}
                                        </div>
                                        <p className="text-[10px] font-black text-gray-300 mt-2 uppercase tracking-tighter">
                                            {new Date(reg.createdAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>
                            )
                        })}

                        <Link href="/dashboard/volunteer/certificates" className="block w-full text-center py-4 bg-gray-50 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-gray-900 transition-colors mt-8">
                            Download Deployment History
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}


