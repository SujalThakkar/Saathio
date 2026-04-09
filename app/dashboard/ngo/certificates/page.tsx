import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/session'
import { redirect } from 'next/navigation'
import { Award, Zap, ShieldCheck, ArrowRight, Activity, Users, Clock, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { formatDateTime } from '@/lib/date'

export default async function NGOCertificatesPage() {
    const session = await getSession()
    if (!session || session.role !== 'NGO') redirect('/login')

    const ngo = await prisma.nGO.findUnique({
        where: { createdById: session.userId },
        include: {
            drives: {
                include: {
                    registrations: {
                        where: { status: 'ATTENDED' }
                    },
                    _count: {
                        select: { registrations: true }
                    }
                },
                orderBy: { eventDate: 'desc' }
            }
        }
    })

    if (!ngo) redirect('/login')

    const totalIssued = ngo.drives.reduce((acc, drive) => acc + drive.registrations.length, 0)
    const activeDrives = ngo.drives.filter(d => new Date(d.eventDate) > new Date()).length

    return (
        <div className="space-y-12 animate-in fade-in duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="h-4 w-4 text-purple-600" />
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Certification Center</span>
                    </div>
                    <h1 className="text-4xl font-black text-gray-900 tracking-tight">Proof of <span className="text-gradient">Impact</span></h1>
                    <p className="text-gray-500 font-bold mt-1">Manage and audit verification records for your community heroes.</p>
                </div>
                <div className="flex items-center gap-4 bg-gray-50 px-6 py-3 rounded-2xl border border-gray-100">
                    <div className="text-right">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Issued</p>
                        <p className="text-xl font-black text-gray-900">{totalIssued}</p>
                    </div>
                    <div className="h-8 w-px bg-gray-200 mx-2" />
                    <div className="text-right">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Active Ops</p>
                        <p className="text-xl font-black text-gray-900">{activeDrives}</p>
                    </div>
                </div>
            </div>

            {ngo.drives.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {ngo.drives.map((drive) => {
                        const verifiedCount = drive.registrations.length
                        const totalRegs = drive._count.registrations
                        const progress = totalRegs > 0 ? (verifiedCount / totalRegs) * 100 : 0
                        const isPast = new Date(drive.eventDate) < new Date()

                        return (
                            <Link
                                key={drive.id}
                                href={`/dashboard/ngo/events/${drive.id}`}
                                className="group block"
                            >
                                <div className="glass-card p-8 rounded-[3rem] border border-gray-50 bg-white hover:border-purple-100 hover:shadow-3xl transition-all duration-500 relative overflow-hidden">
                                    <div className="relative z-10">
                                        <div className="flex items-start justify-between mb-6">
                                            <div className={`p-3 rounded-2xl ${isPast ? 'bg-gray-50 text-gray-400' : 'bg-purple-50 text-purple-600'}`}>
                                                <Activity size={24} />
                                            </div>
                                            <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-gray-50 text-gray-300 group-hover:text-purple-600 group-hover:bg-purple-50 transition-all">
                                                <ArrowRight size={20} />
                                            </div>
                                        </div>

                                        <h3 className="text-xl font-black text-gray-900 mb-2 truncate group-hover:text-purple-600 transition-colors uppercase tracking-tight">
                                            {drive.title}
                                        </h3>

                                        <div className="flex items-center gap-4 text-xs font-bold text-gray-400 mb-8">
                                            <span className="flex items-center gap-1.5">
                                                <Clock size={14} />
                                                {formatDateTime(drive.eventDate)}
                                            </span>
                                            <span className="flex items-center gap-1.5">
                                                <Users size={14} />
                                                {totalRegs} Enrolled
                                            </span>
                                        </div>

                                        <div className="space-y-3">
                                            <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-widest">
                                                <span className="text-gray-400">Verification Progress</span>
                                                <span className="text-purple-600">{verifiedCount} / {totalRegs}</span>
                                            </div>
                                            <div className="h-2 bg-gray-50 rounded-full overflow-hidden border border-gray-100">
                                                <div
                                                    className="h-full bg-gradient-to-r from-purple-600 to-blue-600 transition-all duration-1000"
                                                    style={{ width: `${progress}%` }}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {isPast && (
                                        <div className="absolute top-0 right-0 py-2 px-10 bg-gray-100 text-gray-400 text-[8px] font-black uppercase tracking-[0.3em] rotate-45 translate-x-1/3 -translate-y-1/2 mt-12">
                                            Completed
                                        </div>
                                    )}
                                </div>
                            </Link>
                        )
                    })}
                </div>
            ) : (
                <div className="py-32 glass-card rounded-[3rem] border border-gray-100 text-center">
                    <div className="h-24 w-24 rounded-full bg-gray-50 flex items-center justify-center mx-auto mb-8 border border-gray-100">
                        <Award size={40} className="text-gray-200" />
                    </div>
                    <h2 className="text-2xl font-black text-gray-900 tracking-tight">No Deployment Records</h2>
                    <p className="text-gray-400 font-bold mt-4 max-w-sm mx-auto">Launch your first mission to start issuing impact certificates.</p>
                </div>
            )}
        </div>
    )
}
