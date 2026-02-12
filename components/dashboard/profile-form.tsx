'use client'

import { useState } from 'react'
import { User, Mail, Book, Award, Save, Plus, X, Sparkles, Zap, ShieldCheck } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface ProfileFormProps {
    initialUser: {
        name: string
        email: string
        reliabilityScore: number
        skills: string[]
    }
}

export function ProfileForm({ initialUser }: ProfileFormProps) {
    const [loading, setLoading] = useState(false)
    const [skills, setSkills] = useState(initialUser.skills.length > 0 ? initialUser.skills : ['Event Management', 'First Aid', 'Teaching'])
    const [newSkill, setNewSkill] = useState('')

    const addSkill = () => {
        if (newSkill && !skills.includes(newSkill)) {
            setSkills([...skills, newSkill])
            setNewSkill('')
        }
    }

    const removeSkill = (skill: string) => {
        setSkills(skills.filter(s => s !== skill))
    }

    return (
        <div className="max-w-5xl mx-auto space-y-12 animate-in fade-in duration-700">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="h-4 w-4 text-blue-600" />
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Profile Configuration</span>
                    </div>
                    <h1 className="text-4xl font-black text-gray-900 tracking-tight">Your <span className="text-gradient">Identity</span></h1>
                    <p className="text-gray-500 font-bold mt-1">Manage your professional volunteer presence and trust record.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Left Column - Forms */}
                <div className="lg:col-span-2 space-y-10">
                    <section className="glass-card p-10 rounded-[3rem] border border-gray-50 space-y-8">
                        <h3 className="text-xl font-black text-gray-900 flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-blue-50 flex items-center justify-center">
                                <User size={20} className="text-blue-600" />
                            </div>
                            Core Credentials
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">Full Name</label>
                                <input
                                    type="text"
                                    defaultValue={initialUser.name}
                                    className="w-full px-6 py-4 rounded-2xl bg-gray-50/50 border border-gray-100 focus:bg-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 outline-none transition-all font-bold text-gray-900"
                                />
                            </div>
                            <div>
                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">Secure Email</label>
                                <div className="relative">
                                    <Mail className="absolute left-6 top-5 h-5 w-5 text-gray-300" />
                                    <input
                                        type="email"
                                        defaultValue={initialUser.email}
                                        disabled
                                        className="w-full pl-16 pr-6 py-4 rounded-2xl border border-gray-100 bg-gray-50 text-gray-400 cursor-not-allowed font-bold"
                                    />
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="glass-card p-10 rounded-[3rem] border border-gray-50 space-y-8">
                        <h3 className="text-xl font-black text-gray-900 flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-purple-50 flex items-center justify-center">
                                <Book size={20} className="text-purple-600" />
                            </div>
                            Intellectual Background
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">Education Level</label>
                                <select className="w-full px-6 py-4 rounded-2xl border border-gray-100 bg-gray-50/50 hover:bg-white focus:bg-white focus:ring-4 focus:ring-purple-500/10 focus:border-purple-600 outline-none transition-all font-bold text-gray-900 appearance-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCAyNCAyNCIgc3Ryb2tlPSIjOTQ5OUI3IiBzdHJva2Utd2lkdGg9IjIiPjxwYXRoIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgZD0iTTcgMTBsNSA1IDUtNSIvPjwvc3ZnPg==')] bg-[length:20px] bg-[right_1.5rem_center] bg-no-repeat">
                                    <option>Bachelors</option>
                                    <option>Masters</option>
                                    <option>High School</option>
                                    <option>PhD</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">Specialization</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Environmental Science"
                                    className="w-full px-6 py-4 rounded-2xl border border-gray-100 bg-gray-50/50 hover:bg-white focus:bg-white focus:ring-4 focus:ring-purple-500/10 focus:border-purple-600 outline-none transition-all font-bold text-gray-900"
                                />
                            </div>
                        </div>
                    </section>
                </div>

                {/* Right Column - Status */}
                <div className="space-y-10">
                    <section className="glass-card p-10 rounded-[3rem] border border-gray-50 space-y-8">
                        <h3 className="text-xl font-black text-gray-900 flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-pink-50 flex items-center justify-center">
                                <Zap size={20} className="text-pink-600" />
                            </div>
                            Skill Matrix
                        </h3>
                        <div className="space-y-6">
                            <div className="flex flex-wrap gap-3">
                                <AnimatePresence>
                                    {skills.map(skill => (
                                        <motion.span
                                            key={skill}
                                            initial={{ scale: 0.8, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            exit={{ scale: 0.8, opacity: 0 }}
                                            className="inline-flex items-center gap-2 px-4 py-2 bg-gray-50 border border-gray-100 text-gray-700 text-xs font-black uppercase tracking-widest rounded-xl hover:bg-white hover:border-blue-100 hover:text-blue-600 transition-all cursor-default"
                                        >
                                            {skill}
                                            <button onClick={() => removeSkill(skill)} className="hover:text-red-500">
                                                <X size={12} />
                                            </button>
                                        </motion.span>
                                    ))}
                                </AnimatePresence>
                            </div>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={newSkill}
                                    onChange={(e) => setNewSkill(e.target.value)}
                                    placeholder="Add capability..."
                                    className="flex-1 px-4 py-3 text-sm rounded-xl border border-gray-200 outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-600 font-bold"
                                />
                                <button
                                    onClick={addSkill}
                                    className="p-3 bg-gray-900 text-white rounded-xl hover:bg-black transition-all shadow-xl shadow-gray-200"
                                >
                                    <Plus size={20} />
                                </button>
                            </div>
                        </div>
                    </section>

                    <section className="bg-gradient-to-br from-blue-600 to-purple-700 rounded-[3rem] shadow-3xl shadow-blue-200 p-10 text-white relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:scale-110 transition-transform">
                            <ShieldCheck size={120} />
                        </div>
                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="font-black text-xl uppercase tracking-widest">Trust Index</h3>
                                <Award className="h-8 w-8 text-blue-300" />
                            </div>
                            <div className="text-6xl font-black mb-4 tracking-tighter">{initialUser.reliabilityScore}<span className="text-2xl text-blue-200 tracking-normal ml-1">%</span></div>
                            <p className="text-blue-100 font-bold text-sm leading-relaxed max-w-[200px]">
                                Your reputation is among the top 1% of community heroes.
                            </p>
                            <div className="mt-10 h-2 bg-white/20 rounded-full overflow-hidden border border-white/10">
                                <motion.div
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${initialUser.reliabilityScore}%` }}
                                    transition={{ duration: 1.5, ease: "easeOut" }}
                                    className="h-full bg-white shadow-[0_0_15px_white]"
                                />
                            </div>
                        </div>
                    </section>
                </div>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-center gap-6 pt-12">
                <button className="text-xs font-black text-gray-400 uppercase tracking-widest hover:text-gray-900 transition-colors">
                    Reset parameters
                </button>
                <button
                    onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 1000) }}
                    className="px-12 py-5 bg-gray-900 hover:bg-black text-white rounded-[2.5rem] font-black text-lg shadow-3xl shadow-gray-200 transition-all transform hover:-translate-y-1 flex items-center gap-4 disabled:opacity-50"
                    disabled={loading}
                >
                    {loading ? 'Encrypting...' : (
                        <>
                            <Save className="h-6 w-6 text-blue-400" />
                            Commit Changes
                        </>
                    )}
                </button>
            </div>
        </div>
    )
}
