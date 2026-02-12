'use client'

import { useEffect, useState } from 'react'
import { Html5QrcodeScanner } from 'html5-qrcode'
import { markAttendance } from '@/actions/attendance'
import { ShieldCheck, XCircle, Zap, Loader2, Camera } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export function QRScanner() {
    const [scanResult, setScanResult] = useState<string | null>(null)
    const [status, setStatus] = useState<'IDLE' | 'SCANNING' | 'VERIFYING' | 'SUCCESS' | 'ERROR'>('IDLE')
    const [message, setMessage] = useState('')

    useEffect(() => {
        if (status === 'SCANNING') {
            const scanner = new Html5QrcodeScanner(
                'reader',
                { fps: 10, qrbox: { width: 250, height: 250 } },
                false
            )

            scanner.render(
                async (decodedText) => {
                    scanner.clear()
                    setScanResult(decodedText)
                    handleVerify(decodedText)
                },
                (error) => {
                    // console.warn(error)
                }
            )

            return () => {
                scanner.clear().catch(err => console.error("Failed to clear scanner", err))
            }
        }
    }, [status])

    const handleVerify = async (code: string) => {
        setStatus('VERIFYING')
        const res = await markAttendance(code)

        if (res.success) {
            setStatus('SUCCESS')
            setMessage(res.message || 'Attendance verified!')
        } else {
            setStatus('ERROR')
            setMessage(res.error || 'Verification failed.')
        }
    }

    const resetScanner = () => {
        setStatus('IDLE')
        setScanResult(null)
        setMessage('')
    }

    return (
        <div className="w-full max-w-md mx-auto">
            <AnimatePresence mode="wait">
                {status === 'IDLE' && (
                    <motion.div
                        key="idle"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="glass-card p-12 rounded-[3rem] text-center border border-gray-50 flex flex-col items-center gap-8"
                    >
                        <div className="h-24 w-24 rounded-3xl bg-blue-50 flex items-center justify-center border border-blue-100 shadow-inner">
                            <Camera className="h-12 w-12 text-blue-600" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-black text-gray-900 tracking-tight">Scanner Ready</h3>
                            <p className="text-gray-500 font-bold mt-2 text-sm">Present your QR code to verify your participation and earn points.</p>
                        </div>
                        <button
                            onClick={() => setStatus('SCANNING')}
                            className="w-full py-5 bg-gray-900 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-2xl shadow-gray-200 hover:bg-black transition-all transform hover:-translate-y-1"
                        >
                            Activate Scanner
                        </button>
                    </motion.div>
                )}

                {status === 'SCANNING' && (
                    <motion.div
                        key="scanning"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="glass-card p-4 rounded-[3rem] border-4 border-white shadow-3xl bg-white overflow-hidden"
                    >
                        <div id="reader" className="rounded-[2.5rem] overflow-hidden" />
                        <div className="p-6 text-center">
                            <div className="flex items-center justify-center gap-2 text-blue-600 mb-2">
                                <Loader2 className="animate-spin h-4 w-4" />
                                <span className="text-[10px] font-black uppercase tracking-widest">Searching for QR Code...</span>
                            </div>
                            <button
                                onClick={resetScanner}
                                className="text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-red-500 transition-colors"
                            >
                                Cancel Session
                            </button>
                        </div>
                    </motion.div>
                )}

                {status === 'VERIFYING' && (
                    <motion.div
                        key="verifying"
                        className="glass-card p-12 rounded-[3rem] text-center border border-gray-50 space-y-8"
                    >
                        <div className="h-24 w-24 rounded-full border-4 border-blue-100 border-t-blue-600 animate-spin mx-auto" />
                        <h3 className="text-xl font-black text-gray-900">Validating Impact...</h3>
                        <p className="text-gray-400 font-bold text-sm">Synchronizing proof with the Secure Registry.</p>
                    </motion.div>
                )}

                {status === 'SUCCESS' && (
                    <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass-card p-12 rounded-[3rem] text-center border-4 border-green-50 bg-white"
                    >
                        <div className="h-24 w-24 rounded-[2rem] bg-green-50 flex items-center justify-center mx-auto mb-8 border border-green-100 shadow-xl shadow-green-100/50">
                            <ShieldCheck className="h-12 w-12 text-green-600" />
                        </div>
                        <h3 className="text-2xl font-black text-gray-900 tracking-tight">Mission Verified</h3>
                        <p className="text-green-600 font-black text-sm uppercase tracking-widest mt-4 flex items-center justify-center gap-2">
                            <Zap size={14} className="fill-green-600" />
                            +10 Reliability Earned
                        </p>
                        <p className="text-gray-400 font-bold text-xs mt-6 leading-relaxed">
                            {message}
                        </p>
                        <button
                            onClick={resetScanner}
                            className="mt-10 w-full py-4 bg-gray-900 text-white rounded-2xl font-black text-sm uppercase tracking-widest"
                        >
                            Done
                        </button>
                    </motion.div>
                )}

                {status === 'ERROR' && (
                    <motion.div
                        key="error"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass-card p-12 rounded-[3rem] text-center border-4 border-red-50 bg-white"
                    >
                        <div className="h-24 w-24 rounded-[2rem] bg-red-50 flex items-center justify-center mx-auto mb-8 border border-red-100 shadow-xl shadow-red-100/50">
                            <XCircle className="h-12 w-12 text-red-600" />
                        </div>
                        <h3 className="text-2xl font-black text-gray-900 tracking-tight">Security Error</h3>
                        <p className="text-gray-400 font-bold text-sm mt-4 leading-relaxed">
                            {message}
                        </p>
                        <button
                            onClick={resetScanner}
                            className="mt-10 w-full py-4 bg-red-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest"
                        >
                            Try Again
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
