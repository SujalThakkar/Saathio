'use client'

import { useState } from 'react'
import { Award, Medal, Calendar, Clock } from 'lucide-react'
import { CertificateModal } from './certificate-modal'

interface CertificateWithDrive {
    id: string
    createdAt: Date
    drive: {
        title: string
        durationHours: number
        ngo: {
            name: string
        }
    }
}

export function CertificatesClient({
    certificates,
    totalHours,
    uniqueNGOs,
    userName
}: {
    certificates: CertificateWithDrive[],
    totalHours: number,
    uniqueNGOs: number,
    userName: string
}) {
    const [selectedCert, setSelectedCert] = useState<CertificateWithDrive | null>(null)
    const [isOverallOpen, setIsOverallOpen] = useState(false)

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
                <button
                    onClick={() => setIsOverallOpen(true)}
                    className="flex items-center gap-3 px-8 py-4 bg-gray-900 text-white rounded-2xl font-black text-sm shadow-2xl shadow-gray-200 hover:bg-black transition-all transform hover:-translate-y-1"
                >
                    <Medal size={18} className="text-yellow-400" />
                    Overall Impact Deed
                </button>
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

                                <span className="text-[8px] font-black text-blue-600 uppercase tracking-[0.3em] mb-4">Verification Certificate</span>
                                <h3 className="text-xl font-black text-gray-900 leading-tight mb-2">{cert.drive.title}</h3>
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-6">{cert.drive.ngo.name}</p>

                                <div className="w-full pt-8 border-t border-gray-50 flex flex-col gap-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                    <div className="flex items-center justify-between">
                                        <span className="flex items-center gap-1.5"><Calendar size={12} /> {new Date(cert.createdAt).toLocaleDateString()}</span>
                                        <span className="flex items-center gap-1.5"><Clock size={12} /> {cert.drive.durationHours || 0} Hrs</span>
                                    </div>
                                    <div className="flex items-center gap-3 pt-2">
                                        <button
                                            onClick={() => setSelectedCert(cert)}
                                            className="flex-1 py-4 bg-gray-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-gray-200 hover:bg-black transition-all"
                                        >
                                            View & Download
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
                        <Award size={40} />
                    </div>
                    <h2 className="text-3xl font-black text-gray-900 tracking-tight">No Accolades Yet</h2>
                    <p className="text-gray-400 font-bold mt-4 max-w-sm mx-auto">Complete your first mission and get it verified by the NGO to earn your Proof of Impact.</p>
                </div>
            )}

            {/* Impact Summary Section */}
            {certificates.length > 0 && (
                <div className="p-12 rounded-[4rem] bg-gray-900 text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12 mt-20">
                    <div className="absolute top-0 right-0 p-12 opacity-10 blur-3xl bg-blue-500 rounded-full w-96 h-96 -translate-y-1/2 translate-x-1/2" />
                    <div className="relative z-10 space-y-4">
                        <Medal className="h-12 w-12 text-yellow-500" />
                        <h2 className="text-4xl font-black tracking-tight">Impact <span className="text-blue-400">Mastery</span></h2>
                        <p className="text-gray-400 font-bold max-w-sm">Your consistent service is building a reliable foundation for our community.</p>
                    </div>
                    <div className="relative z-10 flex gap-12">
                        <div className="text-center">
                            <p className="text-4xl font-black mb-1">{totalHours}</p>
                            <p className="text-[10px] font-black uppercase tracking-widest text-blue-400">Hours Served</p>
                        </div>
                        <div className="text-center">
                            <p className="text-4xl font-black mb-1">{uniqueNGOs}</p>
                            <p className="text-[10px] font-black uppercase tracking-widest text-blue-400">NGO Partners</p>
                        </div>
                        <div className="text-center">
                            <p className="text-4xl font-black mb-1">{certificates.length}</p>
                            <p className="text-[10px] font-black uppercase tracking-widest text-blue-400">Certificates</p>
                        </div>
                    </div>
                </div>
            )}

            {/* Modals */}
            {selectedCert && (
                <CertificateModal
                    isOpen={!!selectedCert}
                    onClose={() => setSelectedCert(null)}
                    data={{
                        volunteerName: userName,
                        eventTitle: selectedCert.drive.title,
                        ngoName: selectedCert.drive.ngo.name,
                        date: new Date(selectedCert.createdAt).toLocaleDateString(),
                        hours: selectedCert.drive.durationHours || 0,
                        certificateId: selectedCert.id
                    }}
                />
            )}

            {isOverallOpen && (
                <CertificateModal
                    isOpen={isOverallOpen}
                    onClose={() => setIsOverallOpen(false)}
                    data={{
                        volunteerName: userName,
                        eventTitle: "Lifetime Community Impact",
                        ngoName: `${uniqueNGOs} NGO Partners`,
                        date: new Date().toLocaleDateString(),
                        hours: totalHours,
                        certificateId: `LIFETIME-${userName.toUpperCase().replace(' ', '-')}`
                    }}
                />
            )}
        </div>
    )
}
