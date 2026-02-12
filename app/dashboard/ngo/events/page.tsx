import { prisma } from '@/lib/prisma'
import { formatDateTime } from '@/lib/date'
import Link from 'next/link'
import { Plus, Eye, Edit2, Trash2, MapPin, Users, Calendar as CalendarIcon, Sparkles, ArrowRight, Activity } from 'lucide-react'
import { getSession } from '@/lib/session'
import { redirect } from 'next/navigation'

export default async function NGOEventsPage() {
    const session = await getSession()
    if (!session || session.role !== 'NGO') redirect('/login')

    const ngoUser = await prisma.user.findUnique({
        where: { id: session.userId },
        include: {
            ngoCreated: {
                include: {
                    drives: {
                        include: {
                            _count: {
                                select: { registrations: true }
                            }
                        },
                        orderBy: {
                            eventDate: 'desc'
                        }
                    }
                }
            }
        }
    })

    if (!ngoUser || !ngoUser.ngoCreated) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] glass-card rounded-[3rem] p-12 text-center">
                <div className="h-20 w-20 rounded-3xl bg-red-50 flex items-center justify-center mb-6">
                    <Activity className="h-10 w-10 text-red-500" />
                </div>
                <h2 className="text-3xl font-black text-gray-900 mb-2">Operations Center Offline</h2>
                <p className="text-gray-500 font-bold mb-8 max-w-sm">We couldn't retrieve your mission history. Please contact support.</p>
            </div>
        )
    }

    const drives = ngoUser.ngoCreated.drives

    return (
        <div className="space-y-12 animate-in fade-in duration-700">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="h-4 w-4 text-blue-600" />
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Mission Repository</span>
                    </div>
                    <h1 className="text-4xl font-black text-gray-900 tracking-tight">Manage <span className="text-gradient">Drives</span></h1>
                    <p className="text-gray-500 font-bold mt-1">Found {drives.length} community missions under your command.</p>
                </div>
                <Link
                    href="/dashboard/ngo/events/create"
                    className="flex items-center gap-3 px-8 py-4 bg-gray-900 text-white rounded-2xl font-black text-sm shadow-2xl shadow-gray-200 hover:bg-black transition-all transform hover:-translate-y-1"
                >
                    <Plus size={18} />
                    New Drive
                </Link>
            </div>

            {/* Missions List */}
            <div className="glass-card rounded-[2.5rem] border border-gray-50 overflow-hidden shadow-3xl shadow-gray-100/50">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50/30 border-b border-gray-50 text-gray-400 text-[10px] font-black uppercase tracking-widest">
                            <tr>
                                <th className="px-10 py-6">Mission & Sector</th>
                                <th className="px-10 py-6">Timeline</th>
                                <th className="px-10 py-6">Force Enrollment</th>
                                <th className="px-10 py-6">Status</th>
                                <th className="px-10 py-6 text-right">Ops</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {drives.length > 0 ? (
                                drives.map((drive) => {
                                    const isPast = new Date(drive.eventDate) < new Date()
                                    const statusLabel = isPast ? 'Concluded' : 'Active'
                                    const statusStyles = isPast
                                        ? 'bg-gray-50 text-gray-400 border-gray-100'
                                        : 'bg-green-50 text-green-600 border-green-100'

                                    return (
                                        <tr key={drive.id} className="hover:bg-gray-50/50 transition-all group">
                                            <td className="px-10 py-8">
                                                <div className="flex flex-col">
                                                    <span className="text-lg font-black text-gray-900 group-hover:text-blue-600 transition-colors tracking-tight">{drive.title}</span>
                                                    <span className="text-[10px] text-gray-400 flex items-center gap-1.5 mt-2 font-black uppercase tracking-wider">
                                                        <MapPin size={12} className="text-gray-300" /> {drive.location}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-10 py-8">
                                                <div className="flex flex-col text-sm font-bold text-gray-600">
                                                    <div className="flex items-center gap-2">
                                                        <CalendarIcon size={14} className="text-blue-500" />
                                                        {formatDateTime(drive.eventDate)}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-10 py-8">
                                                <div className="flex flex-col min-w-[160px]">
                                                    <div className="flex items-center justify-between mb-2">
                                                        <span className="text-[10px] font-black text-gray-900 uppercase">
                                                            {drive._count.registrations} <span className="text-gray-300">/ {drive.volunteersNeeded}</span>
                                                        </span>
                                                        <span className="text-[10px] font-black text-blue-600">
                                                            {Math.round((drive._count.registrations / drive.volunteersNeeded) * 100)}%
                                                        </span>
                                                    </div>
                                                    <div className="w-full h-1.5 bg-gray-50 border border-gray-100 rounded-full overflow-hidden">
                                                        <div
                                                            className="h-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-1000 shadow-sm"
                                                            style={{ width: `${Math.min((drive._count.registrations / drive.volunteersNeeded) * 100, 100)}%` }}
                                                        />
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-10 py-8">
                                                <span className={`px-4 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-[0.15em] border ${statusStyles}`}>
                                                    {statusLabel}
                                                </span>
                                            </td>
                                            <td className="px-10 py-8 text-right">
                                                <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                                                    <Link
                                                        href={`/dashboard/ngo/events/${drive.id}`}
                                                        className="h-10 w-10 flex items-center justify-center rounded-xl bg-white border border-gray-100 text-gray-400 hover:text-blue-600 hover:border-blue-100 hover:bg-blue-50 transition-all shadow-sm"
                                                        title="Control Center"
                                                    >
                                                        <Eye size={18} />
                                                    </Link>
                                                    <button className="h-10 w-10 flex items-center justify-center rounded-xl bg-white border border-gray-100 text-gray-400 hover:text-purple-600 hover:border-purple-100 hover:bg-purple-50 transition-all shadow-sm" title="Edit Parameters">
                                                        <Edit2 size={18} />
                                                    </button>
                                                    <button className="h-10 w-10 flex items-center justify-center rounded-xl bg-white border border-gray-100 text-gray-400 hover:text-red-500 hover:border-red-100 hover:bg-red-50 transition-all shadow-sm" title="Abort Mission">
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                })
                            ) : (
                                <tr>
                                    <td colSpan={5} className="px-10 py-32 text-center">
                                        <div className="flex flex-col items-center">
                                            <div className="h-24 w-24 rounded-[2rem] bg-gray-50 flex items-center justify-center mb-8 border-2 border-dashed border-gray-100">
                                                <CalendarIcon className="h-10 w-10 text-gray-200" />
                                            </div>
                                            <h3 className="text-2xl font-black text-gray-900 tracking-tight">No Missions Deployed</h3>
                                            <p className="text-gray-400 font-bold mt-2 max-w-sm mx-auto">Initialize your first hyperlocal drive to start recruiting community heroes.</p>
                                            <Link
                                                href="/dashboard/ngo/events/create"
                                                className="mt-10 px-10 py-4 bg-gray-900 text-white rounded-2xl font-black text-sm shadow-2xl transition-all hover:bg-black"
                                            >
                                                Deploy First Mission
                                            </Link>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
