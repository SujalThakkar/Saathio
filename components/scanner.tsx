'use client'

import { useEffect, useRef, useState } from 'react'
import { Html5Qrcode } from 'html5-qrcode'
import { markAttendance } from '@/actions/attendance'
import { ShieldCheck, XCircle, Zap, Loader2, Camera, Upload, RefreshCw, Cpu } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export function QRScanner() {
    const [status, setStatus] = useState<'IDLE' | 'SCANNING' | 'VERIFYING' | 'SUCCESS' | 'ERROR'>('IDLE')
    const [message, setMessage] = useState('')
    const [isSecure, setIsSecure] = useState(true)
    const [isInitializing, setIsInitializing] = useState(false)
    const scannerRef = useRef<Html5Qrcode | null>(null)
    const fileInputRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
        setIsSecure(window.isSecureContext)
        return () => {
            if (scannerRef.current?.isScanning) {
                scannerRef.current.stop().catch(() => { })
            }
        }
    }, [])

    const startLiveScanner = async () => {
        setStatus('SCANNING')
        setIsInitializing(true)

        // Give DOM time to mount #reader
        setTimeout(async () => {
            try {
                if (scannerRef.current) {
                    try { await scannerRef.current.stop() } catch { }
                }

                const html5QrCode = new Html5Qrcode('reader')
                scannerRef.current = html5QrCode

                const config = {
                    fps: 15,
                    qrbox: { width: 250, height: 250 },
                    aspectRatio: 1.0
                }

                await html5QrCode.start(
                    { facingMode: 'environment' },
                    config,
                    async (decodedText) => {
                        if (scannerRef.current?.isScanning) {
                            await scannerRef.current.stop()
                        }
                        handleVerify(decodedText)
                    },
                    () => { }
                )
                setIsInitializing(false)
            } catch (err) {
                console.error('Scanner Start Error:', err)
                setStatus('ERROR')
                setIsInitializing(false)
                setMessage('Camera failed to start. Ensure permissions are granted.')
            }
        }, 300)
    }

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        setStatus('VERIFYING')
        setMessage('Processing impact image...')

        const html5QrCode = new Html5Qrcode('reader-hidden')
        try {
            const decodedText = await html5QrCode.scanFile(file, true)
            handleVerify(decodedText)
        } catch (err) {
            setStatus('ERROR')
            setMessage('No QR code found in photo. Please try a closer, well-lit shot.')
        } finally {
            html5QrCode.clear()
        }
    }

    const handleVerify = async (code: string) => {
        setStatus('VERIFYING')
        setMessage('Synchronizing proof with registry...')
        try {
            const res = await markAttendance(code)
            if (res.success) {
                setStatus('SUCCESS')
                setMessage(res.message || 'Attendance verified!')
            } else {
                setStatus('ERROR')
                setMessage(res.error || 'Verification failed.')
            }
        } catch (err) {
            setStatus('ERROR')
            setMessage('Network latency detected. Please try again.')
        }
    }

    const resetScanner = () => {
        if (scannerRef.current?.isScanning) {
            scannerRef.current.stop().catch(() => { })
        }
        setStatus('IDLE')
        setMessage('')
        setIsInitializing(false)
    }

    return (
        <div className="w-full max-w-md mx-auto">
            <div id="reader-hidden" className="hidden" />
            <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept="image/*" className="hidden" />

            <AnimatePresence mode="wait">
                {status === 'IDLE' && (
                    <motion.div
                        key="idle"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass-card p-12 rounded-[3rem] text-center border border-gray-50 flex flex-col items-center gap-8"
                    >
                        <div className="h-24 w-24 rounded-3xl bg-blue-50 flex items-center justify-center border border-blue-100 shadow-inner">
                            <Camera className="h-12 w-12 text-blue-600" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-black text-gray-900">Scanner Ready</h3>
                            <p className="text-gray-500 font-bold mt-2 text-sm leading-relaxed">Present your unique Mission QR to log your contribution.</p>
                        </div>

                        <div className="w-full space-y-4">
                            <button
                                onClick={startLiveScanner}
                                className="w-full py-5 bg-gray-900 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-2xl shadow-gray-200 hover:bg-black transition-all flex items-center justify-center gap-3"
                            >
                                <Zap size={18} className="text-blue-400" />
                                Live Scanner
                            </button>

                            <button
                                onClick={() => fileInputRef.current?.click()}
                                className="w-full py-5 bg-white text-gray-900 border-2 border-gray-100 rounded-2xl font-black text-sm uppercase tracking-widest hover:border-blue-200 transition-all flex items-center justify-center gap-3"
                            >
                                <Upload size={18} className="text-gray-400" />
                                Upload Photo
                            </button>

                            {!isSecure && (
                                <div className="p-4 bg-orange-50 rounded-2xl border border-orange-100 flex items-start gap-3 text-left">
                                    <ShieldCheck className="h-4 w-4 text-orange-500 flex-shrink-0 mt-0.5" />
                                    <p className="text-[10px] font-bold text-orange-800 leading-tight">
                                        Insecure Context Detected (HTTP). Camera may be restricted. Use <span className="underline">Upload Photo</span> fallback.
                                    </p>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}

                {status === 'SCANNING' && (
                    <motion.div
                        key="scanning"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="glass-card p-4 rounded-[3rem] border-4 border-white shadow-3xl bg-white overflow-hidden"
                    >
                        <div className="relative">
                            <div id="reader" className="rounded-[2.5rem] overflow-hidden min-h-[300px] bg-gray-900" />
                            {isInitializing && (
                                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-900/40 backdrop-blur-md rounded-[2.5rem] text-white">
                                    <Cpu className="h-12 w-12 animate-pulse mb-4 text-blue-400" />
                                    <span className="text-xs font-black uppercase tracking-[0.2em]">Cortex Initializing...</span>
                                </div>
                            )}
                        </div>
                        <div className="p-6 text-center">
                            <div className="flex items-center justify-center gap-2 text-blue-600 mb-2">
                                <Loader2 className="animate-spin h-4 w-4" />
                                <span className="text-[10px] font-black uppercase tracking-widest">Active Search Circuit...</span>
                            </div>
                            <button onClick={resetScanner} className="text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-red-500 transition-colors">
                                Abort Mission
                            </button>
                        </div>
                    </motion.div>
                )}

                {status === 'VERIFYING' && (
                    <motion.div
                        key="verifying"
                        className="glass-card p-12 rounded-[3rem] text-center border border-gray-50 space-y-10"
                    >
                        <div className="relative h-32 w-32 mx-auto">
                            <div className="absolute inset-0 rounded-full border-4 border-blue-50" />
                            <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-600 animate-spin" />
                            <div className="absolute inset-4 rounded-full bg-blue-50 flex items-center justify-center">
                                <ShieldCheck className="h-10 w-10 text-blue-600" />
                            </div>
                        </div>
                        <div>
                            <h3 className="text-2xl font-black text-gray-900 mb-2 tracking-tight">Authenticating Proof</h3>
                            <p className="text-gray-400 font-bold text-sm tracking-wide">{message}</p>
                        </div>
                    </motion.div>
                )}

                {status === 'SUCCESS' && (
                    <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass-card p-12 rounded-[3rem] text-center border-4 border-green-50 shadow-2xl"
                    >
                        <div className="h-24 w-24 rounded-[2rem] bg-green-50 flex items-center justify-center mx-auto mb-8 border border-green-100 shadow-inner">
                            <ShieldCheck className="h-12 w-12 text-green-600" />
                        </div>
                        <h3 className="text-2xl font-black text-gray-900">Proof Locked</h3>
                        <p className="text-green-600 font-black text-sm uppercase tracking-widest mt-4 flex items-center justify-center gap-2">
                            <Zap size={14} className="fill-green-600" />
                            +10 Reliability Earned
                        </p>
                        <p className="text-gray-400 font-bold text-xs mt-6 leading-relaxed max-w-[200px] mx-auto uppercase tracking-wider">{message}</p>
                        <button onClick={resetScanner} className="mt-12 w-full py-5 bg-gray-900 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-gray-200">
                            Complete Entry
                        </button>
                    </motion.div>
                )}

                {status === 'ERROR' && (
                    <motion.div
                        key="error"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass-card p-12 rounded-[3rem] text-center border-4 border-red-50"
                    >
                        <div className="h-24 w-24 rounded-[2rem] bg-red-50 flex items-center justify-center mx-auto mb-8 border border-red-100">
                            <XCircle className="h-12 w-12 text-red-600" />
                        </div>
                        <h3 className="text-2xl font-black text-gray-900">Fault Detected</h3>
                        <p className="text-gray-400 font-bold text-sm mt-4 leading-relaxed max-w-[240px] mx-auto">{message}</p>
                        <div className="mt-10 space-y-4">
                            <button onClick={() => fileInputRef.current?.click()} className="w-full py-4 bg-blue-50 text-blue-600 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 border border-blue-100">
                                <Upload size={14} /> Upload Fallback
                            </button>
                            <button onClick={resetScanner} className="w-full py-4 bg-red-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2">
                                <RefreshCw size={14} /> Retry Sequence
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
