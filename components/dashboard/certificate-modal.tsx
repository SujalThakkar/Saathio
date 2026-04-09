'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Download, Award, ShieldCheck, Zap, Heart, Calendar, Clock } from 'lucide-react'
import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'

interface CertificateModalProps {
    isOpen: boolean
    onClose: () => void
    data: {
        volunteerName: string
        eventTitle: string
        ngoName: string
        date: string
        hours: number
        certificateId: string
    }
}

export function CertificateModal({ isOpen, onClose, data }: CertificateModalProps) {
    const certificateRef = useRef<HTMLDivElement>(null)
    const [downloading, setDownloading] = useState(false)

    const downloadPDF = async () => {
        if (!certificateRef.current) return
        setDownloading(true)

        try {
            const canvas = await html2canvas(certificateRef.current, {
                scale: 3,
                useCORS: true,
                backgroundColor: '#ffffff'
            })

            const imgData = canvas.toDataURL('image/png')
            const pdf = new jsPDF({
                orientation: 'landscape',
                unit: 'px',
                format: [canvas.width, canvas.height]
            })

            pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height)
            pdf.save(`Saathio-Certificate-${data.certificateId}.pdf`)
        } catch (error) {
            console.error('PDF Generation Error:', error)
        } finally {
            setDownloading(false)
        }
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-gray-900/80 backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="relative w-full max-w-5xl bg-white rounded-[3rem] overflow-hidden shadow-4xl flex flex-col md:flex-row"
                    >
                        {/* Preview Area */}
                        <div className="flex-1 p-8 md:p-12 bg-gray-50 flex items-center justify-center overflow-auto max-h-[70vh] md:max-h-none">
                            <div
                                ref={certificateRef}
                                className="relative w-[800px] h-[560px] bg-white shadow-2xl p-16 flex flex-col items-center text-center border-[16px] border-double border-gray-100 overflow-hidden"
                            >
                                {/* Decorative elements */}
                                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                                <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-50 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

                                <div className="relative z-10 flex flex-col items-center w-full h-full border-4 border-gray-50 p-12">
                                    <div className="flex items-center gap-3 mb-12">
                                        <Zap className="h-8 w-8 text-blue-600 fill-blue-600" />
                                        <span className="text-2xl font-black text-gray-900 tracking-tighter uppercase">Saathio</span>
                                    </div>

                                    <h1 className="text-5xl font-black text-gray-900 tracking-tight mb-4">Certificate of <span className="text-blue-600">Impact</span></h1>
                                    <p className="text-gray-400 font-bold uppercase tracking-[0.3em] text-xs mb-12">This is to officially recognize</p>

                                    <h2 className="text-4xl font-black text-gray-900 mb-2 border-b-4 border-gray-900 pb-2 px-8 min-w-[300px]">{data.volunteerName}</h2>
                                    <p className="text-gray-500 font-bold mt-6 text-lg max-w-lg">
                                        for their exceptional contribution to <span className="text-gray-900">{data.eventTitle}</span>
                                    </p>

                                    <div className="mt-12 flex items-center gap-12">
                                        <div className="text-center">
                                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Impact Hours</p>
                                            <p className="text-xl font-black text-blue-600">{data.hours} hrs</p>
                                        </div>
                                        <div className="h-12 w-px bg-gray-100" />
                                        <div className="text-center">
                                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Issue Date</p>
                                            <p className="text-xl font-black text-gray-900">{data.date}</p>
                                        </div>
                                    </div>

                                    <div className="mt-auto w-full flex justify-between items-end">
                                        <div className="text-left">
                                            <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-2">Partner Organization</p>
                                            <p className="text-sm font-black text-gray-900 uppercase">{data.ngoName}</p>
                                        </div>
                                        <div className="flex flex-col items-center gap-2">
                                            <div className="h-16 w-16 rounded-full border-4 border-blue-50 flex items-center justify-center text-blue-600">
                                                <ShieldCheck size={32} />
                                            </div>
                                            <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest">Verified Deed</p>
                                        </div>
                                    </div>

                                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
                                        <p className="text-[8px] font-black text-gray-300 uppercase tracking-widest">Certificate ID: {data.certificateId}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Controls Sidebar */}
                        <div className="w-full md:w-80 p-10 bg-white flex flex-col justify-between">
                            <div className="space-y-8">
                                <div className="flex items-center justify-between">
                                    <div className="h-10 w-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                                        <Award size={24} />
                                    </div>
                                    <button
                                        onClick={onClose}
                                        className="h-10 w-10 rounded-xl hover:bg-gray-50 flex items-center justify-center text-gray-400 hover:text-gray-900 transition-all"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>

                                <div>
                                    <h3 className="text-2xl font-black text-gray-900 leading-tight">Your Digital Accolade</h3>
                                    <p className="text-gray-500 font-bold mt-2 text-sm">Download your verified proof of impact to share with the world.</p>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-center gap-3 p-4 rounded-2xl bg-gray-50 border border-gray-100">
                                        <Calendar className="h-4 w-4 text-gray-400" />
                                        <div>
                                            <p className="text-[8px] font-black text-gray-400 uppercase">Operation Date</p>
                                            <p className="text-xs font-black text-gray-900">{data.date}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 p-4 rounded-2xl bg-gray-50 border border-gray-100">
                                        <Clock className="h-4 w-4 text-gray-400" />
                                        <div>
                                            <p className="text-[8px] font-black text-gray-400 uppercase">Commitment</p>
                                            <p className="text-xs font-black text-gray-900">{data.hours} Hours</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 p-4 rounded-2xl bg-gray-50 border border-gray-100">
                                        <Heart className="h-4 w-4 text-gray-400" />
                                        <div>
                                            <p className="text-[8px] font-black text-gray-400 uppercase">Verified NGO</p>
                                            <p className="text-xs font-black text-gray-900">{data.ngoName}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={downloadPDF}
                                disabled={downloading}
                                className="w-full mt-10 py-5 bg-gray-900 hover:bg-black disabled:opacity-50 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-2xl shadow-gray-200 transition-all flex items-center justify-center gap-3"
                            >
                                {downloading ? (
                                    <>
                                        <div className="h-4 w-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                                        Generating...
                                    </>
                                ) : (
                                    <>
                                        <Download size={18} />
                                        Download PDF
                                    </>
                                )}
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    )
}
