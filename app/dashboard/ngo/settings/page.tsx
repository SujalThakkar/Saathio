import { getSession } from '@/lib/session'
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'
import { Settings, Shield, Lock, Trash2, Sparkles, Building2, MapPin, Globe } from 'lucide-react'

export default async function NGOSettingsPage() {
    const session = await getSession()

    if (!session || session.role !== 'NGO') {
        redirect('/login')
    }

    const ngo = await prisma.nGO.findUnique({
        where: { createdById: session.userId }
    })

    return (
        <div className="max-w-5xl mx-auto space-y-12 animate-in fade-in duration-700">
            <div>
                <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="h-4 w-4 text-purple-600" />
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Organization Hub</span>
                </div>
                <h1 className="text-4xl font-black text-gray-900 tracking-tight">NGO <span className="text-gradient">Registry</span></h1>
                <p className="text-gray-500 font-bold mt-1">Manage organization details and administrative preferences.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* NGO Profile Section */}
                <section className="lg:col-span-2 glass-card p-10 rounded-[3rem] border border-gray-50 space-y-8">
                    <h3 className="text-xl font-black text-gray-900 flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-purple-50 flex items-center justify-center">
                            <Building2 size={20} className="text-purple-600" />
                        </div>
                        Organization Profile
                    </h3>
                    <div className="grid grid-cols-1 gap-8">
                        <div>
                            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">NGO Legal Name</label>
                            <input
                                type="text"
                                defaultValue={ngo?.name}
                                className="w-full px-6 py-4 rounded-2xl bg-gray-50/50 border border-gray-100 focus:bg-white focus:ring-4 focus:ring-purple-500/10 focus:border-purple-600 outline-none transition-all font-bold text-gray-900"
                            />
                        </div>
                        <div>
                            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">Mission Statement</label>
                            <textarea
                                defaultValue={ngo?.description}
                                rows={4}
                                className="w-full px-6 py-4 rounded-2xl bg-gray-50/50 border border-gray-100 focus:bg-white focus:ring-4 focus:ring-purple-500/10 focus:border-purple-600 outline-none transition-all font-bold text-gray-900 resize-none"
                            />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">Official Website</label>
                                <div className="relative">
                                    <Globe className="absolute left-6 top-5 h-5 w-5 text-gray-300" />
                                    <input
                                        type="url"
                                        placeholder="https://organization.org"
                                        className="w-full pl-16 pr-6 py-4 rounded-2xl border border-gray-100 bg-gray-50/50 font-bold outline-none focus:ring-4 focus:ring-purple-500/10 focus:border-purple-600"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 ml-1">Headquarters</label>
                                <div className="relative">
                                    <MapPin className="absolute left-6 top-5 h-5 w-5 text-gray-300" />
                                    <input
                                        type="text"
                                        placeholder="City, Country"
                                        className="w-full pl-16 pr-6 py-4 rounded-2xl border border-gray-100 bg-gray-50/50 font-bold outline-none focus:ring-4 focus:ring-purple-500/10 focus:border-purple-600"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Status & Actions */}
                <div className="space-y-10">
                    <section className="glass-card p-10 rounded-[3rem] border border-gray-50 space-y-8">
                        <h3 className="text-xl font-black text-gray-900 flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-green-50 flex items-center justify-center">
                                <Shield size={20} className="text-green-600" />
                            </div>
                            Verification
                        </h3>
                        <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
                            <div className="flex items-center gap-3 mb-2">
                                <div className={`h-2 w-2 rounded-full ${ngo?.verified ? 'bg-green-500' : 'bg-yellow-500'}`} />
                                <span className="font-black text-xs uppercase tracking-widest text-gray-600">
                                    {ngo?.verified ? 'Fully Verified' : 'Vetting in Progress'}
                                </span>
                            </div>
                            <p className="text-xs text-gray-500 font-bold leading-relaxed">
                                {ngo?.verified
                                    ? 'Your NGO is officially verified. You can issue digital certificates and boost drive visibility.'
                                    : 'Our team is currently reviewing your documentation. This usually takes 2-3 business days.'}
                            </p>
                        </div>
                    </section>

                    <section className="glass-card p-10 rounded-[3rem] border border-gray-50 space-y-8">
                        <h3 className="text-xl font-black text-gray-900 flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-red-50 flex items-center justify-center">
                                <Lock size={20} className="text-red-600" />
                            </div>
                            Administrative
                        </h3>
                        <div className="space-y-4">
                            <button className="w-full px-6 py-4 rounded-2xl bg-gray-900 hover:bg-black text-white font-black text-sm transition-all shadow-xl shadow-gray-200">
                                Save Profile
                            </button>
                            <button className="w-full px-6 py-4 rounded-2xl border-2 border-red-50 text-red-600 font-black text-sm hover:bg-red-50 transition-all">
                                Deactivate NGO
                            </button>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    )
}
