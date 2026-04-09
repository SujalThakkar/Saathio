import { NGOStats } from '@/components/dashboard/ngo-stats'
import { Users, Calendar, TrendingUp, Plus, ArrowRight, Activity, MapPin } from 'lucide-react'
import { prisma } from '@/lib/prisma'
import { formatDateTime } from '@/lib/date'
import Link from 'next/link'
import { getSession } from '@/lib/session'
import { redirect } from 'next/navigation'

export default async function NGODashboard() {
    const session = await getSession()

    if (!session || session.role !== 'NGO') {
        redirect('/login')
    }

    const ngoUserId = session.userId

    // Fetch NGO data with real session ID
    const ngoUser = await prisma.user.findUnique({
        where: { id: ngoUserId },
        include: {
            ngoCreated: {
                include: {
                    drives: {
                        include: {
                            _count: {
                                select: {
                                    registrations: true,
                                },
                            },
                            registrations: true,
                        },
                        orderBy: {
                            eventDate: 'desc',
                        },
                    },
                },
            },
        },
    })

    if (!ngoUser || !ngoUser.ngoCreated) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] glass-card rounded-[3rem] p-12 text-center">
                <div className="h-20 w-20 rounded-3xl bg-red-50 flex items-center justify-center mb-6">
                    <Activity className="h-10 w-10 text-red-500" />
                </div>
                <h2 className="text-3xl font-black text-gray-900 mb-2">Organization data missing</h2>
                <p className="text-gray-500 font-bold mb-8 max-w-sm">We couldn&apos;t find your NGO profile. Please contact support or complete your registration.</p>
                <Link href="/help" className="px-8 py-4 bg-gray-900 text-white rounded-2xl font-black text-sm">Contact Support</Link>
            </div>
        )
    }

    const ngo = ngoUser.ngoCreated

    // Calculate statistics
    const totalEvents = ngo.drives.length
    const activeEvents = ngo.drives.filter(d => new Date(d.eventDate) > new Date()).length
    const totalVolunteers = new Set(
        ngo.drives.flatMap(d => d.registrations.map(r => r.userId))
    ).size
    const totalAttendance = ngo.drives.reduce(
        (sum, d) => sum + d.registrations.filter(r => r.status === 'ATTENDED').length,
        0
    )
    const totalImpactHours = ngo.drives.reduce(
        (sum, d) => sum + (d.registrations.filter(r => r.status === 'ATTENDED').length * ((d as any).durationHours || 0)),
        0
    )

    // Get upcoming events
    const upcomingEvents = ngo.drives
        .filter(d => new Date(d.eventDate) > new Date())
        .slice(0, 3)

    // Get recent registrations
    const recentRegistrations = ngo.drives
        .flatMap(d =>
            d.registrations.map(r => ({
                ...r,
                driveName: d.title,
            }))
        )
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 5)

    return (
        <div className="space-y-12 animate-in fade-in duration-700">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <span className="h-2 w-2 rounded-full bg-green-500" />
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Live Operations</span>
                    </div>
                    <h1 className="text-4xl font-black text-gray-900 tracking-tight">Main Command <span className="text-gradient">Center</span></h1>
                    <p className="text-gray-500 font-bold mt-1">Hello {ngo.name}! You have {activeEvents} live drives today.</p>
                </div>
                <Link
                    href="/dashboard/ngo/events/create"
                    className="px-8 py-4 bg-gray-900 text-white rounded-2xl font-black text-sm shadow-2xl shadow-gray-200 hover:bg-black transition-all transform hover:-translate-y-1"
                >
                    <Plus size={18} className="inline mr-2" />
                    New Drive
                </Link>
            </div>

            {/* Stats Grid */}
            <NGOStats
                totalVolunteers={totalVolunteers}
                activeEvents={activeEvents}
                totalAttendance={totalAttendance}
                totalEvents={totalEvents}
                totalImpactHours={totalImpactHours}
            />

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Upcoming Events - Left Col */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-black text-gray-900 tracking-tight">Active Missions</h2>
                        <Link href="/dashboard/ngo/events" className="text-xs font-black text-blue-600 uppercase tracking-widest hover:text-blue-700 transition-colors">
                            View Logistics Repository →
                        </Link>
                    </div>

                    <div className="space-y-4">
                        {upcomingEvents.length > 0 ? (
                            upcomingEvents.map((drive) => (
                                <div
                                    key={drive.id}
                                    className="group glass-card p-6 rounded-[2rem] flex items-center gap-6 hover:shadow-2xl transition-all duration-500 border border-gray-50"
                                >
                                    <div className="h-20 w-20 flex-shrink-0 bg-blue-50/50 rounded-2xl flex items-center justify-center border border-blue-100 group-hover:scale-110 transition-transform duration-500">
                                        <Calendar className="h-10 w-10 text-blue-600" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-xl font-black text-gray-900 truncate">{drive.title}</h3>
                                        <div className="flex items-center gap-4 mt-2">
                                            <div className="flex items-center gap-1.5 text-xs font-bold text-gray-400">
                                                <Users size={14} className="text-blue-500" />
                                                {drive._count.registrations} <span className="font-medium">/ {drive.volunteersNeeded} Hero Slots</span>
                                            </div>
                                            <div className="flex items-center gap-1.5 text-xs font-bold text-gray-400">
                                                <MapPin size={14} className="text-purple-500" />
                                                <span className="truncate">{drive.location}</span>
                                            </div>
                                        </div>
                                        <div className="mt-4 w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-gradient-to-r from-blue-500 to-purple-600"
                                                style={{ width: `${Math.min((drive._count.registrations / drive.volunteersNeeded) * 100, 100)}%` }}
                                            />
                                        </div>
                                    </div>
                                    <Link
                                        href={`/dashboard/ngo/events/${drive.id}`}
                                        className="h-12 w-12 flex items-center justify-center rounded-2xl bg-gray-50 text-gray-400 hover:bg-gray-900 hover:text-white transition-all shadow-sm"
                                    >
                                        <ArrowRight size={20} />
                                    </Link>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-16 bg-white rounded-[2.5rem] border-2 border-dashed border-gray-100">
                                <Activity className="h-12 w-12 text-gray-200 mx-auto mb-4" />
                                <h3 className="font-black text-gray-900">No active missions found</h3>
                                <p className="text-gray-400 font-bold text-sm mt-1 mb-8">Ready to mobilize your community heroes?</p>
                                <Link
                                    href="/dashboard/ngo/events/create"
                                    className="px-8 py-3 bg-blue-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-blue-700 transition-all"
                                >
                                    Deploy New Drive
                                </Link>
                            </div>
                        )}
                    </div>
                </div>

                {/* Side Section - Recent Activity */}
                <div className="space-y-6">
                    <h2 className="text-2xl font-black text-gray-900 tracking-tight">Recent Signals</h2>
                    <div className="glass-card p-6 rounded-[2.5rem] space-y-8 min-h-[400px]">
                        {recentRegistrations.length > 0 ? (
                            recentRegistrations.map((registration, idx) => (
                                <div key={registration.id} className="flex gap-4 relative group">
                                    <div className="flex flex-col items-center gap-2">
                                        <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center text-blue-600 border border-blue-100 shadow-sm z-10 group-hover:scale-110 transition-transform">
                                            <Users size={18} />
                                        </div>
                                        {idx !== recentRegistrations.length - 1 && (
                                            <div className="w-0.5 h-full bg-gray-100 absolute top-10" />
                                        )}
                                    </div>
                                    <div className="flex-1 pb-4">
                                        <p className="text-sm font-black text-gray-900 leading-tight">New Hero Enlisted</p>
                                        <p className="text-xs font-bold text-gray-400 mt-1 truncate">{registration.driveName}</p>
                                        <p className="text-[10px] font-black text-blue-500 uppercase tracking-tighter mt-2">
                                            {new Date(registration.createdAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="flex flex-col items-center justify-center h-48 opacity-50">
                                <Activity size={32} className="text-gray-300 mb-2" />
                                <p className="text-xs font-bold text-gray-400">Waiting for signals...</p>
                            </div>
                        )}

                        <button className="w-full py-4 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-gray-900 transition-colors border-t border-gray-50 pt-8">
                            Download Ops Report
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
