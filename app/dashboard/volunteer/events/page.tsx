import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/session'
import { redirect } from 'next/navigation'
import { formatDateTime } from '@/lib/date'
import Link from 'next/link'
import { Zap, MapPin, Calendar, Clock, Award, ShieldCheck, ArrowRight, Heart, Filter, Search, Camera } from 'lucide-react'

export default async function VolunteerEventsPage() {
    const session = await getSession()
    if (!session || session.role !== 'VOLUNTEER') redirect('/login')

    const user = await prisma.user.findUnique({
        where: { id: session.userId },
        include: {
            registrations: {
                include: {
                    drive: {
                        include: {
                            ngo: true
                        }
                    }
                },
                orderBy: {
                    createdAt: 'desc'
                }
            }
        }
    })

    if (!user) redirect('/login')

    const upcoming = user.registrations.filter(r => r.status === 'REGISTERED' && new Date(r.drive.eventDate) > new Date())
    const completed = user.registrations.filter(r => r.status === 'ATTENDED')
    const others = user.registrations.filter(r => r.status !== 'REGISTERED' && r.status !== 'ATTENDED')

    return (
        <div className="space-y-12 animate-in fade-in duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <Zap className="h-4 w-4 text-blue-600" />
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Mission Repository</span>
                    </div>
                    <h1 className="text-4xl font-black text-gray-900 tracking-tight">Your <span className="text-gradient">Projects</span></h1>
                    <p className="text-gray-500 font-bold mt-1">Found {user.registrations.length} missions in your service history.</p>
                </div>
                <div className="flex items-center gap-4">
                    <Link
                        href="/dashboard/volunteer/scan"
                        className="flex items-center gap-3 px-8 py-4 bg-blue-600 text-white rounded-2xl font-black text-sm shadow-2xl shadow-blue-200 hover:bg-blue-700 transition-all transform hover:-translate-y-1"
                    >
                        <Camera size={18} />
                        Verify Attendance
                    </Link>
                </div>
            </div>

            {/* Content Tabs / Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Active Missions */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-black text-gray-900 tracking-tight">Enlisted Ops</h2>
                        <span className="px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-widest border border-blue-100">
                            {upcoming.length} Pending
                        </span>
                    </div>

                    <div className="space-y-6">
                        {upcoming.length > 0 ? (
                            upcoming.map((reg) => (
                                <div key={reg.id} className="group glass-card p-8 rounded-[3rem] border border-gray-50 bg-gradient-to-br from-white to-blue-50/10 hover:shadow-3xl transition-all duration-500">
                                    <div className="flex flex-col md:flex-row md:items-center gap-8">
                                        <div className="h-24 w-24 flex-shrink-0 bg-white rounded-[2rem] flex items-center justify-center border border-gray-100 shadow-xl shadow-gray-100 group-hover:scale-105 transition-transform duration-500 relative">
                                            <div className="absolute inset-0 bg-blue-500/5 rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity" />
                                            <Zap className="h-10 w-10 text-blue-600" />
                                        </div>

                                        <div className="flex-1 space-y-4">
                                            <div>
                                                <h3 className="text-2xl font-black text-gray-900 leading-tight">{reg.drive.title}</h3>
                                                <div className="flex flex-wrap items-center gap-4 mt-2">
                                                    <div className="flex items-center gap-1.5 text-xs font-bold text-gray-400">
                                                        <Heart size={14} className="text-red-500" />
                                                        <span>{reg.drive.ngo.name}</span>
                                                    </div>
                                                    <div className="flex items-center gap-1.5 text-xs font-bold text-gray-400">
                                                        <MapPin size={14} className="text-purple-500" />
                                                        <span>{reg.drive.location}</span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                    <Calendar size={14} className="text-blue-500" />
                                                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Starts {formatDateTime(reg.drive.eventDate)}</span>
                                                </div>
                                                <Link href={`/drive/${reg.drive.id}`} className="text-[10px] font-black text-blue-600 uppercase tracking-widest hover:text-blue-800 flex items-center gap-2">
                                                    Briefing Center <ArrowRight size={14} />
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="py-20 text-center glass-card rounded-[3rem] border-2 border-dashed border-gray-100">
                                <Zap className="mx-auto h-12 w-12 text-gray-200 mb-4" />
                                <h3 className="text-xl font-black text-gray-900">No active enlistments</h3>
                                <p className="text-gray-400 font-bold mt-2 text-sm mb-8">Ready to join your next community mission?</p>
                                <Link href="/" className="px-10 py-4 bg-gray-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl">Discover Projects</Link>
                            </div>
                        )}
                    </div>

                    {/* Recently Completed */}
                    {completed.length > 0 && (
                        <div className="pt-12 space-y-8">
                            <h2 className="text-2xl font-black text-gray-900 tracking-tight">Proof of Impact</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {completed.map((reg) => (
                                    <div key={reg.id} className="p-6 rounded-[2.5rem] bg-gray-50 border border-gray-100 flex items-center gap-4 group">
                                        <div className="h-14 w-14 rounded-2xl bg-white flex items-center justify-center text-green-500 border border-green-50 group-hover:scale-110 transition-transform">
                                            <Award size={24} />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-black text-gray-900 leading-tight truncate max-w-[150px]">{reg.drive.title}</h4>
                                            <p className="text-[10px] font-bold text-gray-400 uppercase mt-1">Identity Verified</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Vertical Timeline / Legend */}
                <div className="space-y-8">
                    <h2 className="text-2xl font-black text-gray-900 tracking-tight">Service Ledger</h2>
                    <div className="glass-card p-10 rounded-[3rem] border border-gray-50 min-h-[500px] flex flex-col justify-between">
                        <div className="space-y-10">
                            {user.registrations.slice(0, 5).map((reg, idx) => {
                                const statusColors = {
                                    REGISTERED: 'text-blue-500',
                                    ATTENDED: 'text-green-500',
                                    NO_SHOW: 'text-red-500',
                                    CANCELLED: 'text-gray-400'
                                }

                                return (
                                    <div key={reg.id} className="flex gap-6 relative group">
                                        <div className="flex flex-col items-center gap-2">
                                            <div className={`h-10 w-10 flex-shrink-0 rounded-xl bg-white border border-gray-100 flex items-center justify-center shadow-sm z-10 group-hover:scale-110 transition-transform ${statusColors[reg.status as keyof typeof statusColors]}`}>
                                                {reg.status === 'ATTENDED' ? <Award size={18} /> : <Clock size={18} />}
                                            </div>
                                            {idx !== 4 && idx !== user.registrations.length - 1 && (
                                                <div className="w-0.5 h-full bg-gray-50 absolute top-10" />
                                            )}
                                        </div>
                                        <div>
                                            <p className="text-sm font-black text-gray-900 leading-tight">{reg.drive.title}</p>
                                            <p className="text-[10px] font-bold text-gray-400 uppercase mt-1 tracking-wider">{new Date(reg.drive.eventDate).toLocaleDateString()}</p>
                                            <span className={`text-[8px] font-black uppercase tracking-widest mt-2 block ${statusColors[reg.status as keyof typeof statusColors]}`}>{reg.status}</span>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>

                        <Link href="/dashboard/volunteer/certificates" className="block w-full py-5 bg-gray-50 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-gray-900 transition-colors text-center mt-12">
                            View Deployment Archive
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
