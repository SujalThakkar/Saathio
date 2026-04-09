'use client'

import { useState } from 'react'
import { Calendar, MapPin, Users, Clock, ArrowLeft, Save, Sparkles, ShieldCheck, Zap } from 'lucide-react'
import Link from 'next/link'
import { createDrive } from '@/actions/drive'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'

export default function CreateEventPage() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setLoading(true)
        setError(null)

        const formData = new FormData(e.currentTarget)
        const res = await createDrive(formData)

        if (res.success) {
            router.push('/dashboard/ngo/events')
        } else {
            setError(res.error || 'Failed to deploy mission.')
            setLoading(false)
        }
    }

    return (
        <div className="max-w-5xl mx-auto py-12 px-6">
            <div className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                    <Link
                        href="/dashboard/ngo/events"
                        className="h-12 w-12 flex items-center justify-center rounded-2xl bg-white border border-gray-100 hover:border-blue-200 shadow-sm transition-all text-gray-400 hover:text-blue-600"
                    >
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <Sparkles className="h-3.5 w-3.5 text-blue-600" />
                            <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Mission Deployment</span>
                        </div>
                        <h1 className="text-4xl font-black text-gray-900 tracking-tight">Deploy New <span className="text-gradient">Drive</span></h1>
                        <p className="text-gray-500 font-bold mt-1">Initialize your community mission in under 60 seconds.</p>
                    </div>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
                {error && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="p-6 bg-red-50 border border-red-100 text-red-700 rounded-[2rem] flex items-center gap-4 font-bold text-sm"
                    >
                        <div className="h-10 w-10 flex-shrink-0 bg-red-100 rounded-xl flex items-center justify-center">
                            <ShieldCheck size={20} />
                        </div>
                        {error}
                    </motion.div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* Primary Details */}
                    <div className="lg:col-span-2 space-y-10">
                        <section className="glass-card p-10 rounded-[3rem] border border-gray-50 space-y-8">
                            <h3 className="text-xl font-black text-gray-900 flex items-center gap-3">
                                <div className="h-10 w-10 rounded-xl bg-blue-50 flex items-center justify-center">
                                    <Zap size={20} className="text-blue-600" />
                                </div>
                                Mission Intelligence
                            </h3>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">
                                        Mission Codename
                                    </label>
                                    <input
                                        name="title"
                                        type="text"
                                        required
                                        placeholder="e.g. Operation Beach Cleanup"
                                        className="w-full px-6 py-4 rounded-2xl bg-gray-50/50 border border-gray-100 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 outline-none transition-all font-bold text-gray-900 placeholder:text-gray-300"
                                    />
                                </div>

                                <div>
                                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">
                                        Mission Briefing
                                    </label>
                                    <textarea
                                        name="description"
                                        required
                                        rows={5}
                                        placeholder="Describe the mission objectives and hero requirements..."
                                        className="w-full px-6 py-4 rounded-2xl bg-gray-50/50 border border-gray-100 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 outline-none transition-all font-bold text-gray-900 placeholder:text-gray-300 resize-none"
                                    />
                                </div>
                            </div>
                        </section>

                        <section className="glass-card p-10 rounded-[3rem] border border-gray-50 space-y-8">
                            <h3 className="text-xl font-black text-gray-900 flex items-center gap-3">
                                <div className="h-10 w-10 rounded-xl bg-purple-50 flex items-center justify-center">
                                    <MapPin size={20} className="text-purple-600" />
                                </div>
                                Deployment Logistics
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div>
                                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">
                                        Target Sector (Venue)
                                    </label>
                                    <input
                                        name="location"
                                        type="text"
                                        required
                                        placeholder="Specific entry/landmark"
                                        className="w-full px-6 py-4 rounded-2xl border border-gray-100 bg-gray-50/50 hover:bg-white focus:bg-white focus:ring-4 focus:ring-purple-500/10 focus:border-purple-600 outline-none transition-all font-bold"
                                    />
                                </div>

                                <div>
                                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">
                                        Deployment Schedule
                                    </label>
                                    <input
                                        name="eventDate"
                                        type="datetime-local"
                                        required
                                        className="w-full px-6 py-4 rounded-2xl border border-gray-100 bg-gray-50/50 hover:bg-white focus:bg-white focus:ring-4 focus:ring-purple-500/10 focus:border-purple-600 outline-none transition-all font-bold"
                                    />
                                </div>
                            </div>
                        </section>
                    </div>

                    {/* Secondary Config */}
                    <div className="space-y-10 text-center lg:text-left">
                        <section className="glass-card p-10 rounded-[3rem] border border-gray-50 space-y-8">
                            <h3 className="text-xl font-black text-gray-900 flex items-center justify-center lg:justify-start gap-3">
                                <div className="h-10 w-10 rounded-xl bg-pink-50 flex items-center justify-center">
                                    <Users size={20} className="text-pink-600" />
                                </div>
                                Force Size
                            </h3>

                            <div className="space-y-8">
                                <div>
                                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">
                                        Hero Capacity
                                    </label>
                                    <div className="flex items-center gap-4">
                                        <input
                                            name="volunteersNeeded"
                                            type="number"
                                            min="1"
                                            required
                                            defaultValue="25"
                                            className="w-full px-6 py-4 rounded-2xl border border-gray-100 bg-gray-50/50 text-center font-black text-2xl focus:ring-4 focus:ring-pink-500/10 focus:border-pink-600 outline-none transition-all"
                                        />
                                    </div>
                                    <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest mt-4">Slots available for volunteers</p>
                                </div>

                                <div className="pt-8 border-t border-gray-50">
                                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">
                                        Mission Duration (Hrs)
                                    </label>
                                    <input
                                        name="durationHours"
                                        type="number"
                                        step="0.5"
                                        min="0"
                                        required
                                        defaultValue="2"
                                        className="w-full px-6 py-4 rounded-2xl border border-gray-100 bg-gray-50/50 text-center font-black text-2xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 outline-none transition-all"
                                    />
                                    <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest mt-4">Time commitment for heroes</p>
                                </div>

                                <div className="pt-8 border-t border-gray-50">
                                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">
                                        Cancellation Fuse (Hrs)
                                    </label>
                                    <input
                                        name="cancellationDeadlineHrs"
                                        type="number"
                                        min="1"
                                        defaultValue="24"
                                        className="w-full px-6 py-4 rounded-2xl border border-gray-100 bg-gray-50/50 text-center font-black text-2xl focus:ring-4 focus:ring-gray-500/10 focus:border-gray-900 outline-none transition-all"
                                    />
                                    <p className="text-[10px] font-black text-gray-300 uppercase tracking-widest mt-4">Penalty applied after this.</p>
                                </div>
                            </div>
                        </section>

                        <div className="glass-card p-8 rounded-[2.5rem] bg-gradient-to-br from-blue-600 to-purple-700 text-white text-center shadow-3xl shadow-blue-200">
                            <h4 className="font-black text-lg mb-2">Automated Ops</h4>
                            <p className="text-xs font-bold text-blue-100 leading-relaxed">System will auto-generate a secure QR code for attendance verification on publish.</p>
                            <div className="h-1 text-white/20 bg-white/10 rounded-full mt-6 overflow-hidden">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: '100%' }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                    className="h-full bg-white/60"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Submit Logic */}
                <div className="pt-10 flex flex-col md:flex-row items-center justify-center gap-6">
                    <Link
                        href="/dashboard/ngo/events"
                        className="text-xs font-black text-gray-400 uppercase tracking-widest hover:text-gray-900 transition-colors"
                    >
                        Abort Mission
                    </Link>
                    <button
                        type="submit"
                        disabled={loading}
                        className="px-12 py-5 bg-gray-900 hover:bg-black text-white rounded-[2rem] font-black text-lg shadow-3xl shadow-gray-200 transition-all transform hover:-translate-y-1 disabled:opacity-50 flex items-center gap-4"
                    >
                        {loading ? 'Initializing...' : (
                            <>
                                <Save className="h-5 w-5 text-blue-400" />
                                Deploy Live Mission
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    )
}
