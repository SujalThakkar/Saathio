import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/session'
import { redirect } from 'next/navigation'
import { formatDateTime } from '@/lib/date'
import Link from 'next/link'
import { Award, Download, ShieldCheck, Zap, Info, ArrowLeft, Heart, Share2, Medal } from 'lucide-react'

export default async function VolunteerCertificatesPage() {
    const session = await getSession()
    if (!session || session.role !== 'VOLUNTEER') redirect('/login')

    const user = await prisma.user.findUnique({
        where: { id: session.userId },
        include: {
            registrations: {
                where: {
                    status: 'ATTENDED'
                },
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

    const certificates = user.registrations

    return (
        <div className="space-y-12 animate-in fade-in duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <Medal className="h-4 w-4 text-purple-600" />
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Hall of Victory</span>
                    </div>
                    <h1 className="text-4xl font-black text-gray-900 tracking-tight">Proof of <span className="text-gradient">Impact</span></h1>
                    <p className="text-gray-500 font-bold mt-1">Found {certificates.length} verified operations in your record.</p>
                </div>
                <div className="flex items-center gap-4">
                    <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em]">Trust Verified by Saathio Ops</p>
                </div>
            </div>

            {certificates.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {certificates.map((cert) => (
                        <div key={cert.id} className="group relative">
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10 rounded-[3rem] blur-2xl group-hover:blur-3xl transition-all -z-10" />

                            <div className="glass-card p-10 rounded-[3rem] border border-gray-50 bg-white hover:shadow-3xl transition-all duration-500 flex flex-col items-center text-center">
                                <div className="h-24 w-24 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 p-1 mb-8 shadow-xl">
                                    <div className="h-full w-full rounded-full bg-white flex items-center justify-center">
                                        <Award size={40} className="text-blue-600" />
                                    </div>
                                </div>

                                <span className="text-[8px] font-black text-blue-600 uppercase tracking-[0.3em] mb-4">Official Certificate</span>
                                <h3 className="text-xl font-black text-gray-900 leading-tight mb-2">{cert.drive.title}</h3>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-6">{cert.drive.ngo.name}</p>

                                <div className="w-full pt-8 border-t border-gray-50 flex flex-col gap-4">
                                    <div className="flex items-center justify-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                        <ShieldCheck size={14} className="text-green-500" />
                                        Verified: {new Date(cert.createdAt).toLocaleDateString()}
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <button className="flex-1 py-4 bg-gray-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-gray-200 hover:bg-black transition-all">
                                            View Deed
                                        </button>
                                        <button className="h-12 w-12 flex items-center justify-center rounded-2xl bg-gray-50 text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-all">
                                            <Download size={18} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-32 glass-card rounded-[3rem] border border-gray-100 text-center">
                    <div className="h-24 w-24 rounded-full bg-gray-50 flex items-center justify-center mb-10 border border-gray-100 text-gray-200">
                        <MedalComponent size={40} />
                    </div>
                    <h2 className="text-3xl font-black text-gray-900 tracking-tight">No Accolades Yet</h2>
                    <p className="text-gray-400 font-bold mt-4 max-w-sm mx-auto">Complete your first mission and get it verified by the NGO to earn your Proof of Impact.</p>
                    <Link
                        href="/dashboard/volunteer/events"
                        className="mt-12 px-12 py-5 bg-blue-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-2xl shadow-blue-200 hover:bg-blue-700 transition-all"
                    >
                        Scan Project Site
                    </Link>
                </div>
            )}

            {/* Impact Summary Section */}
            {certificates.length > 0 && (
                <div className="p-12 rounded-[4rem] bg-gray-900 text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12 mt-20">
                    <div className="absolute top-0 right-0 p-12 opacity-10 blur-3xl bg-blue-500 rounded-full w-96 h-96 -translate-y-1/2 translate-x-1/2" />
                    <div className="relative z-10 space-y-4">
                        <Medal className="h-12 w-12 text-yellow-500" />
                        <h2 className="text-4xl font-black tracking-tight">Impact <span className="text-blue-400">Mastery</span></h2>
                        <p className="text-gray-400 font-bold max-w-sm">Your consistent service is building a reliable foundation for our community. Keep going, Hero!</p>
                    </div>
                    <div className="relative z-10 flex gap-12">
                        <div className="text-center">
                            <p className="text-4xl font-black mb-1">{certificates.length}</p>
                            <p className="text-[10px] font-black uppercase tracking-widest text-blue-400">Victories</p>
                        </div>
                        <div className="text-center">
                            <p className="text-4xl font-black mb-1">+{certificates.length * 10}</p>
                            <p className="text-[10px] font-black uppercase tracking-widest text-blue-400">Trust Points</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

function MedalComponent({ size }: { size: number }) {
    return <Award size={size} />
}
