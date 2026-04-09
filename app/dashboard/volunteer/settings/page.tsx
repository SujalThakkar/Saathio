import { getSession } from '@/lib/session'
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'
import { Settings, Bell, Shield, Lock, Trash2, Sparkles } from 'lucide-react'

export default async function VolunteerSettingsPage() {
    const session = await getSession()

    if (!session || session.role !== 'VOLUNTEER') {
        redirect('/login')
    }

    return (
        <div className="max-w-5xl mx-auto space-y-12 animate-in fade-in duration-700">
            <div>
                <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="h-4 w-4 text-blue-600" />
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Account Management</span>
                </div>
                <h1 className="text-4xl font-black text-gray-900 tracking-tight">System <span className="text-gradient">Settings</span></h1>
                <p className="text-gray-500 font-bold mt-1">Configure your experience and manage data security.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Notifications */}
                <section className="glass-card p-10 rounded-[3rem] border border-gray-50 space-y-8">
                    <h3 className="text-xl font-black text-gray-900 flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-blue-50 flex items-center justify-center">
                            <Bell size={20} className="text-blue-600" />
                        </div>
                        Notifications
                    </h3>
                    <div className="space-y-6">
                        {[
                            { label: 'New Drive Alerts', desc: 'Get notified when new drives match your skills.' },
                            { label: 'Impact Reports', desc: 'Monthly summary of your volunteer impact.' },
                            { label: 'Community Updates', desc: 'News and updates from the Saathio team.' }
                        ].map((item, i) => (
                            <div key={i} className="flex items-center justify-between gap-4">
                                <div>
                                    <p className="font-bold text-gray-900 text-sm">{item.label}</p>
                                    <p className="text-xs text-gray-500 font-medium">{item.desc}</p>
                                </div>
                                <div className="w-12 h-6 bg-blue-600 rounded-full relative cursor-pointer">
                                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full transition-all" />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Privacy & Security */}
                <section className="glass-card p-10 rounded-[3rem] border border-gray-50 space-y-8">
                    <h3 className="text-xl font-black text-gray-900 flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-purple-50 flex items-center justify-center">
                            <Shield size={20} className="text-purple-600" />
                        </div>
                        Security
                    </h3>
                    <div className="space-y-6">
                        <button className="w-full flex items-center justify-between p-4 rounded-2xl bg-gray-50 hover:bg-white border border-gray-100 transition-all group">
                            <div className="flex items-center gap-3">
                                <Lock size={18} className="text-gray-400 group-hover:text-purple-600" />
                                <span className="font-bold text-sm text-gray-900">Change Password</span>
                            </div>
                            <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Update</div>
                        </button>
                        <button className="w-full flex items-center justify-between p-4 rounded-2xl bg-gray-50 hover:bg-white border border-gray-100 transition-all group">
                            <div className="flex items-center gap-3">
                                <Shield size={18} className="text-gray-400 group-hover:text-purple-600" />
                                <span className="font-bold text-sm text-gray-900">Two-Factor Auth</span>
                            </div>
                            <div className="px-3 py-1 bg-gray-200 text-gray-500 text-[10px] font-black rounded-lg uppercase tracking-widest">Off</div>
                        </button>
                    </div>
                </section>

                {/* Account Actions */}
                <section className="md:col-span-2 glass-card p-10 rounded-[3rem] border border-red-50 bg-red-50/10 space-y-8">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div>
                            <h3 className="text-xl font-black text-gray-900 flex items-center gap-3">
                                <Trash2 size={24} className="text-red-600" />
                                Danger Zone
                            </h3>
                            <p className="text-gray-500 font-bold mt-2 text-sm">Once you delete your account, there is no going back. Please be certain.</p>
                        </div>
                        <button className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white rounded-2xl font-black text-sm shadow-xl shadow-red-200 transition-all transform hover:-translate-y-1">
                            Delete Account
                        </button>
                    </div>
                </section>
            </div>
        </div>
    )
}
