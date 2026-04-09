import { prisma } from '@/lib/prisma'
import { formatDateTime } from '@/lib/date'
import { ArrowLeft, Users, Calendar, MapPin, Award, ShieldCheck, Zap, Download, Activity, Clock } from 'lucide-react'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { getSession } from '@/lib/session'
import QRCode from 'qrcode'
import { VerifyButton } from '@/components/dashboard/verify-button'

export default async function NGOEventDetailPage({ params }: { params: { id: string } }) {
    const session = await getSession()
    if (!session || session.role !== 'NGO') redirect('/login')

    const driveId = (await params).id

    const drive = await prisma.drive.findUnique({
        where: { id: driveId },
        include: {
            registrations: {
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                            reliabilityScore: true
                        }
                    }
                },
                orderBy: {
                    createdAt: 'desc'
                }
            },
            _count: {
                select: { registrations: true }
            }
        }
    })

    if (!drive) notFound()

    // Generate QR Data URL for attendance
    const qrDataUrl = await QRCode.toDataURL(drive.qrCode, {
        width: 400,
        margin: 2,
        color: {
            dark: '#0f172a', // slate-900
            light: '#ffffff'
        }
    })

    const attendedCount = drive.registrations.filter(r => r.status === 'ATTENDED').length
    const attendanceRate = drive._count.registrations > 0
        ? Math.round((attendedCount / drive._count.registrations) * 100)
        : 0

    return (
        <div className="space-y-12 animate-in fade-in duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                    <Link
                        href="/dashboard/ngo/events"
                        className="h-12 w-12 flex items-center justify-center rounded-2xl bg-white border border-gray-100 hover:border-blue-200 shadow-sm transition-all text-gray-400 hover:text-blue-600"
                    >
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <Activity className="h-3.5 w-3.5 text-blue-600" />
                            <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Mission Control</span>
                        </div>
                        <h1 className="text-4xl font-black text-gray-900 tracking-tight">{drive.title}</h1>
                        <p className="text-gray-500 font-bold mt-1">Operational ID: <span className="text-gray-900">{drive.id}</span></p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Left Column - Stats & QR */}
                <div className="space-y-10">
                    {/* QR Code Section */}
                    <section className="glass-card p-10 rounded-[3rem] border border-gray-50 text-center shadow-3xl shadow-blue-500/5">
                        <div className="flex items-center justify-center gap-2 mb-8">
                            <Zap className="h-4 w-4 text-blue-600" />
                            <h3 className="text-lg font-black text-gray-900">Attendance Key</h3>
                        </div>

                        <div className="relative mx-auto w-full max-w-[280px] aspect-square rounded-[2rem] overflow-hidden border-8 border-white shadow-2xl">
                            <img src={qrDataUrl} alt="Attendance QR Code" className="w-full h-full" />
                        </div>

                        <p className="mt-8 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] leading-relaxed max-w-[200px] mx-auto">
                            Volunteers scan this at site to verify identity
                        </p>

                        <button className="mt-8 w-full py-4 flex items-center justify-center gap-3 bg-gray-50 hover:bg-gray-100 border border-gray-100 rounded-2xl text-[10px] font-black uppercase tracking-widest text-gray-600 transition-all">
                            <Download size={14} /> Download Poster
                        </button>
                    </section>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-1 gap-6">
                        <div className="p-8 rounded-[2rem] bg-blue-600 text-white shadow-xl shadow-blue-200">
                            <p className="text-[10px] font-black uppercase tracking-widest opacity-70 mb-2">Live Attendance</p>
                            <div className="flex items-baseline gap-2">
                                <h4 className="text-4xl font-black">{attendedCount}</h4>
                                <span className="text-sm font-bold opacity-70">Enlisted</span>
                            </div>
                            <div className="mt-6 w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
                                <div className="h-full bg-white shadow-[0_0_10px_white]" style={{ width: `${attendanceRate}%` }} />
                            </div>
                        </div>

                        <div className="glass-card p-8 rounded-[2.5rem] bg-white border border-gray-100">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Engagement Rate</p>
                                    <h4 className="text-2xl font-black text-gray-900">{attendanceRate}%</h4>
                                </div>
                                <div className="h-12 w-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center border border-purple-100">
                                    <Award size={20} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column - Registered Volunteers */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-black text-gray-900 tracking-tight">Personnel Manifest</h2>
                        <button className="text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-gray-900 transition-colors">Export CSV</button>
                    </div>

                    <div className="glass-card rounded-[2.5rem] border border-gray-50 overflow-hidden shadow-xl shadow-gray-100/50">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-gray-50/50 text-gray-400 text-[9px] font-black uppercase tracking-[0.2em] border-b border-gray-50">
                                    <tr>
                                        <th className="px-8 py-5">Hero Profile</th>
                                        <th className="px-8 py-5">Reliability</th>
                                        <th className="px-8 py-5">Enlistment</th>
                                        <th className="px-8 py-5">Status</th>
                                        <th className="px-8 py-5 text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {drive.registrations.length > 0 ? (
                                        drive.registrations.map((reg) => (
                                            <tr key={reg.id} className="hover:bg-gray-50/50 transition-colors group">
                                                <td className="px-8 py-6">
                                                    <div className="flex items-center gap-4">
                                                        <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center text-blue-600 font-black text-sm">
                                                            {reg.user.name[0]}
                                                        </div>
                                                        <div className="flex flex-col">
                                                            <span className="font-bold text-gray-900 truncate max-w-[120px]">{reg.user.name}</span>
                                                            <span className="text-[10px] font-bold text-gray-400 truncate max-w-[120px]">{reg.user.email}</span>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-8 py-6">
                                                    <div className="flex items-center gap-2">
                                                        <ShieldCheck size={14} className="text-blue-500" />
                                                        <span className="text-sm font-black text-gray-900">{reg.user.reliabilityScore}%</span>
                                                    </div>
                                                </td>
                                                <td className="px-8 py-6">
                                                    <span className="text-[10px] font-black text-gray-400 uppercase">
                                                        {new Date(reg.createdAt).toLocaleDateString()}
                                                    </span>
                                                </td>
                                                <td className="px-8 py-6">
                                                    <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border ${reg.status === 'ATTENDED'
                                                        ? 'bg-green-50 text-green-600 border-green-100'
                                                        : 'bg-blue-50 text-blue-600 border-blue-100'
                                                        }`}>
                                                        {reg.status}
                                                    </span>
                                                </td>
                                                <td className="px-8 py-6 text-right">
                                                    <div className="flex items-center justify-end gap-3">
                                                        <VerifyButton
                                                            registrationId={reg.id}
                                                            initialStatus={reg.status}
                                                        />
                                                        <button className="text-[10px] font-black text-gray-300 hover:text-gray-900 transition-colors uppercase tracking-widest">Feedback</button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={5} className="px-8 py-20 text-center opacity-50">
                                                <Users size={32} className="mx-auto text-gray-200 mb-4" />
                                                <p className="text-xs font-black text-gray-400 uppercase tracking-widest">No heroes enlisted yet</p>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Mission Notes / Log */}
                    <div className="p-10 rounded-[3rem] bg-gray-900 text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-10">
                            <Clock size={80} />
                        </div>
                        <h3 className="text-xl font-black mb-4">Mission Intelligence</h3>
                        <div className="space-y-4">
                            <div className="flex items-center gap-4 text-xs font-bold text-white/60">
                                <MapPin size={16} />
                                <span>Target Sector: {drive.location}</span>
                            </div>
                            <div className="flex items-center gap-4 text-xs font-bold text-white/60">
                                <Calendar size={16} />
                                <span>Operational Date: {formatDateTime(drive.eventDate)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
