import { prisma } from '@/lib/prisma'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { formatDateTime } from '@/lib/date'
import { MapPin, Calendar, Users, ShieldCheck, ArrowLeft, Share2, Info, Heart, Zap, Clock, Award } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getSession } from '@/lib/session'
import { joinDrive } from '@/actions/drive'

export default async function DriveDetailPage({ params }: { params: { id: string } }) {
    const session = await getSession()
    const driveId = (await params).id

    const drive = await prisma.drive.findUnique({
        where: { id: driveId },
        include: {
            ngo: true,
            _count: {
                select: {
                    registrations: true,
                },
            },
        },
    })

    if (!drive) {
        notFound()
    }

    // Check if user is already registered
    const isRegistered = session ? await prisma.registration.findFirst({
        where: {
            driveId,
            userId: session.userId,
        }
    }) : false

    return (
        <div className="min-h-screen flex flex-col bg-white">
            <Header session={session} />

            <main className="flex-1">
                {/* Hero Section */}
                <div className="relative h-[400px] overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-800" />
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
                    <div className="container mx-auto px-6 h-full flex flex-col justify-end pb-12 relative z-10">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-8 font-black text-xs uppercase tracking-[0.2em] transition-colors"
                        >
                            <ArrowLeft size={16} />
                            Back to Discovery
                        </Link>
                        <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight max-w-4xl">{drive.title}</h1>
                        <div className="flex flex-wrap items-center gap-6 mt-6">
                            <div className="flex items-center gap-2 text-white/90">
                                <MapPin size={20} className="text-blue-300" />
                                <span className="text-sm font-bold uppercase tracking-wider">{(drive as any).location}</span>
                            </div>
                            <div className="flex items-center gap-2 text-white/90">
                                <Calendar size={20} className="text-purple-300" />
                                <span className="text-sm font-bold uppercase tracking-wider">{formatDateTime(drive.eventDate)}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content Grid */}
                <div className="container mx-auto px-6 py-16">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                        {/* Main Info */}
                        <div className="lg:col-span-2 space-y-12">
                            <section>
                                <h2 className="text-2xl font-black text-gray-900 tracking-tight mb-6 flex items-center gap-3">
                                    <Info className="text-blue-600" />
                                    About this Mission
                                </h2>
                                <p className="text-xl text-gray-600 leading-relaxed font-medium">
                                    {drive.description}
                                </p>
                            </section>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="glass-card p-8 rounded-[2.5rem] bg-blue-50/30 border border-blue-50">
                                    <h3 className="text-lg font-black text-gray-900 mb-4 flex items-center gap-2">
                                        <ShieldCheck className="text-blue-600" />
                                        Rewards
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-center gap-3 text-sm font-bold text-gray-600">
                                            <Zap size={16} className="text-yellow-500" />
                                            +10 Reliability Points
                                        </li>
                                        <li className="flex items-center gap-3 text-sm font-bold text-gray-600">
                                            <Award size={16} className="text-purple-500" />
                                            Verified Service Certificate
                                        </li>
                                    </ul>
                                </div>

                                <div className="glass-card p-8 rounded-[2.5rem] bg-purple-50/30 border border-purple-50">
                                    <h3 className="text-lg font-black text-gray-900 mb-4 flex items-center gap-2">
                                        <Info className="text-purple-600" />
                                        Logistics
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex items-center gap-3 text-sm font-bold text-gray-600">
                                            <Clock size={16} className="text-gray-400" />
                                            Cancel before 24h of start
                                        </li>
                                        <li className="flex items-center gap-3 text-sm font-bold text-gray-600">
                                            <Users size={16} className="text-gray-400" />
                                            {drive._count.registrations} / {drive.volunteersNeeded} Enrolled
                                        </li>
                                    </ul>
                                </div>
                            </div>

                            <section>
                                <h2 className="text-2xl font-black text-gray-900 tracking-tight mb-8">Host Organization</h2>
                                <div className="flex items-center gap-6 p-8 rounded-[3rem] bg-gray-50 border border-gray-100">
                                    <div className="h-20 w-20 rounded-3xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white text-3xl font-black shadow-xl">
                                        {drive.ngo.name[0]}
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-black text-gray-900">{drive.ngo.name}</h3>
                                        <p className="text-gray-500 font-bold text-sm mt-1">{drive.ngo.description}</p>
                                        {drive.ngo.verified && (
                                            <div className="flex items-center gap-1.5 mt-3 text-blue-600">
                                                <ShieldCheck size={16} className="fill-blue-50" />
                                                <span className="text-[10px] font-black uppercase tracking-widest">Verified NGO Partner</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </section>
                        </div>

                        {/* Action Sidebar */}
                        <div className="space-y-8">
                            <div className="glass-card p-10 rounded-[3rem] sticky top-32 shadow-3xl border border-gray-50">
                                <div className="mb-8">
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Requirement</p>
                                    <h4 className="text-3xl font-black text-gray-900">Open to All</h4>
                                    <p className="text-gray-500 font-bold text-sm mt-2">No special skills required for this mission.</p>
                                </div>

                                <div className="space-y-4 mb-8">
                                    <div className="flex items-center justify-between text-sm font-black uppercase tracking-widest text-gray-400">
                                        <span>Capacity</span>
                                        <span>{Math.round((drive._count.registrations / drive.volunteersNeeded) * 100)}% Full</span>
                                    </div>
                                    <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-blue-600 to-purple-600 shadow-[0_0_10px_rgba(59,130,246,0.3)]"
                                            style={{ width: `${Math.min((drive._count.registrations / drive.volunteersNeeded) * 100, 100)}%` }}
                                        />
                                    </div>
                                </div>

                                {session ? (
                                    isRegistered ? (
                                        <div className="p-6 rounded-2xl bg-green-50 border border-green-100 text-center">
                                            <div className="h-12 w-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4 border border-green-100 shadow-sm">
                                                <ShieldCheck className="text-green-600" />
                                            </div>
                                            <p className="text-sm font-black text-green-700 uppercase tracking-widest">Enlistment Confirmed</p>
                                            <p className="text-xs font-bold text-green-600/70 mt-1">Check your dashboard for logistics.</p>
                                            <Link
                                                href="/dashboard/volunteer/events"
                                                className="mt-6 inline-block text-xs font-black text-blue-600 hover:text-blue-800 transition-colors uppercase tracking-widest"
                                            >
                                                View in Dashboard →
                                            </Link>
                                        </div>
                                    ) : (
                                        <form action={joinDrive.bind(null, driveId) as any}>
                                            <button
                                                type="submit"
                                                className="w-full py-5 bg-gray-900 hover:bg-black text-white rounded-2xl font-black text-lg shadow-2xl transition-all transform hover:-translate-y-1 mb-4 flex items-center justify-center gap-3"
                                            >
                                                Enlist Now
                                                <Zap size={20} className="text-blue-400 fill-blue-400" />
                                            </button>
                                            <p className="text-[10px] text-center text-gray-400 font-bold uppercase tracking-widest">
                                                Joining builds your reliability score
                                            </p>
                                        </form>
                                    )
                                ) : (
                                    <div className="space-y-4">
                                        <Link href="/login">
                                            <button
                                                className="w-full py-5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black text-lg shadow-2xl transition-all transform hover:-translate-y-1 flex items-center justify-center gap-3"
                                            >
                                                Sign in to Enlist
                                                <Zap size={20} className="text-blue-100" />
                                            </button>
                                        </Link>
                                        <p className="text-[10px] text-center text-gray-400 font-bold uppercase tracking-widest leading-relaxed">
                                            An account is required to track your reliability score and impact history.
                                        </p>
                                    </div>
                                )}

                                <div className="mt-10 pt-10 border-t border-gray-50 flex items-center justify-center gap-6">
                                    <button className="flex flex-col items-center gap-2 group">
                                        <div className="h-10 w-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-all">
                                            <Share2 size={18} />
                                        </div>
                                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest group-hover:text-blue-600">Share</span>
                                    </button>
                                    <button className="flex flex-col items-center gap-2 group">
                                        <div className="h-10 w-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-pink-50 group-hover:text-pink-600 transition-all">
                                            <Heart size={18} />
                                        </div>
                                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest group-hover:text-pink-600">Save</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    )
}
