'use client'

import { useState } from 'react'
import { Users, Mail, Phone, Calendar, Search, Filter, ShieldCheck, MoreVertical, Zap, Award, ArrowUpRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface Volunteer {
    id: string
    name: string
    email: string
    score: number
    events: number
    status: string
}

interface VolunteerListProps {
    initialVolunteers: Volunteer[]
}

export function VolunteerList({ initialVolunteers }: VolunteerListProps) {
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedVolunteer, setSelectedVolunteer] = useState<Volunteer | null>(null)

    const filteredVolunteers = initialVolunteers.filter(v =>
        v.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        v.email.toLowerCase().includes(searchTerm.toLowerCase())
    )

    return (
        <div className="space-y-12">
            <div className="flex gap-4">
                <div className="relative group flex-1 max-w-md">
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-300 group-focus-within:text-blue-600 transition-colors" />
                    <input
                        type="text"
                        placeholder="Search heroes by name or email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-16 pr-8 py-5 rounded-[2.5rem] bg-white border border-gray-100 focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 outline-none font-bold transition-all shadow-sm shadow-gray-100/50"
                    />
                </div>
                <button className="h-16 w-16 flex items-center justify-center rounded-3xl bg-white border border-gray-100 hover:border-blue-200 text-gray-400 hover:text-blue-600 shadow-sm transition-all hover:shadow-md">
                    <Filter size={24} />
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence mode="popLayout">
                    {filteredVolunteers.length > 0 ? (
                        filteredVolunteers.map((volunteer, idx) => (
                            <motion.div
                                key={volunteer.id}
                                layout
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ delay: idx * 0.05 }}
                                className="bg-white rounded-[3.5rem] border border-gray-50 p-10 shadow-3xl shadow-blue-500/[0.02] hover:shadow-blue-500/10 transition-all group relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-10 transition-opacity">
                                    <ShieldCheck size={120} />
                                </div>

                                <div className="flex items-start justify-between relative z-10">
                                    <div className="h-20 w-20 rounded-[2rem] bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white font-black text-3xl shadow-xl shadow-blue-200/50 group-hover:scale-110 transition-transform duration-500">
                                        {volunteer.name.charAt(0)}
                                    </div>
                                    <button className="h-12 w-12 flex items-center justify-center rounded-2xl hover:bg-gray-50 text-gray-300 hover:text-gray-900 transition-colors">
                                        <MoreVertical size={24} />
                                    </button>
                                </div>

                                <div className="mt-10 relative z-10">
                                    <h3 className="text-2xl font-black text-gray-900 group-hover:text-blue-600 transition-colors tracking-tight leading-tight">
                                        {volunteer.name}
                                    </h3>
                                    <div className="flex items-center gap-2 text-xs font-bold text-gray-400 mt-3">
                                        <Mail size={14} className="text-gray-300" /> {volunteer.email}
                                    </div>
                                </div>

                                <div className="mt-12 grid grid-cols-2 gap-6 relative z-10">
                                    <div className="p-6 bg-blue-50/30 rounded-[2.5rem] border border-blue-50/50">
                                        <p className="text-[10px] text-blue-400 uppercase font-black tracking-widest mb-2">Trust Index</p>
                                        <div className="flex items-center gap-2">
                                            <ShieldCheck className={`h-5 w-5 ${volunteer.score >= 90 ? 'text-blue-600' : 'text-amber-500'}`} />
                                            <span className="font-black text-gray-900 text-xl">{volunteer.score}%</span>
                                        </div>
                                    </div>
                                    <div className="p-6 bg-purple-50/30 rounded-[2.5rem] border border-purple-50/50">
                                        <p className="text-[10px] text-purple-400 uppercase font-black tracking-widest mb-2">Ops History</p>
                                        <div className="flex items-center gap-2">
                                            <Zap className="h-5 w-5 text-purple-600" />
                                            <span className="font-black text-gray-900 text-xl">{volunteer.events}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-10 flex gap-4 relative z-10">
                                    <button
                                        onClick={() => setSelectedVolunteer(volunteer)}
                                        className="flex-1 py-5 rounded-2xl bg-gray-900 text-white font-black text-[11px] uppercase tracking-[0.2em] hover:bg-black transition-all shadow-2xl shadow-gray-200 flex items-center justify-center gap-2"
                                    >
                                        Hero Intel <ArrowUpRight size={16} className="text-blue-400" />
                                    </button>
                                    <button className="px-8 py-5 rounded-2xl border border-gray-100 text-gray-400 font-black text-[11px] uppercase tracking-[0.15em] hover:text-gray-900 hover:border-gray-900 transition-all">
                                        Comms
                                    </button>
                                </div>
                            </motion.div>
                        ))
                    ) : (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="col-span-full text-center py-40 glass-card rounded-[4rem] border border-gray-100"
                        >
                            <Users className="h-24 w-24 text-gray-100 mx-auto mb-8 animate-pulse" />
                            <h3 className="text-3xl font-black text-gray-900">No Heroes Detected</h3>
                            <p className="text-gray-400 font-bold mt-3 text-lg">Adjust your search parameters to find personnel.</p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Profile Modal */}
            <AnimatePresence>
                {selectedVolunteer && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-gray-900/60 backdrop-blur-xl">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="w-full max-w-2xl bg-white rounded-[4rem] overflow-hidden shadow-4xl relative"
                        >
                            <button
                                onClick={() => setSelectedVolunteer(null)}
                                className="absolute top-10 right-10 h-12 w-12 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:text-gray-900 transition-colors z-20"
                            >
                                <Users size={20} className="rotate-45" />
                            </button>

                            <div className="h-48 bg-gradient-to-br from-blue-600 to-purple-700 relative">
                                <div className="absolute -bottom-16 left-12 h-32 w-32 rounded-[2.5rem] bg-white p-2 shadow-2xl">
                                    <div className="h-full w-full rounded-[2rem] bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center text-blue-600 font-black text-4xl">
                                        {selectedVolunteer.name.charAt(0)}
                                    </div>
                                </div>
                            </div>

                            <div className="px-12 pt-24 pb-12">
                                <div className="flex items-end justify-between">
                                    <div>
                                        <h2 className="text-4xl font-black text-gray-900 tracking-tight">{selectedVolunteer.name}</h2>
                                        <p className="text-gray-400 font-bold mt-1">{selectedVolunteer.email}</p>
                                    </div>
                                    <div className="px-6 py-3 bg-green-50 text-green-600 rounded-2xl font-black text-[10px] uppercase tracking-widest border border-green-100">
                                        Level 4 Hero
                                    </div>
                                </div>

                                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <div className="p-6 rounded-3xl bg-gray-50 border border-gray-100">
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Engagements</p>
                                        <p className="text-2xl font-black text-gray-900">{selectedVolunteer.events}</p>
                                    </div>
                                    <div className="p-6 rounded-3xl bg-gray-50 border border-gray-100">
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Reliability</p>
                                        <p className="text-2xl font-black text-gray-900">{selectedVolunteer.score}%</p>
                                    </div>
                                    <div className="p-6 rounded-3xl bg-gray-50 border border-gray-100">
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Rank</p>
                                        <p className="text-2xl font-black text-gray-900">Elite</p>
                                    </div>
                                </div>

                                <div className="mt-12 space-y-4">
                                    <h4 className="text-lg font-black text-gray-900">Deployment History</h4>
                                    <div className="p-8 rounded-[2.5rem] border-2 border-dashed border-gray-100 text-center">
                                        <p className="text-gray-400 font-bold">Detailed mission ledger access scheduled for next update.</p>
                                    </div>
                                </div>

                                <div className="mt-12 flex gap-4">
                                    <button className="flex-1 py-5 bg-blue-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all">
                                        Request for Next Mission
                                    </button>
                                    <button
                                        onClick={() => setSelectedVolunteer(null)}
                                        className="px-10 py-5 border border-gray-100 text-gray-400 rounded-2xl font-black text-xs uppercase tracking-widest hover:text-gray-900 hover:bg-gray-50 transition-all"
                                    >
                                        Close
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    )
}
