'use client'

import { useState } from 'react'
import { Check, Loader2, Award } from 'lucide-react'
import { verifyVolunteerAttendance } from '@/actions/attendance'
import { motion, AnimatePresence } from 'framer-motion'

interface VerifyButtonProps {
    registrationId: string
    initialStatus: string
}

export function VerifyButton({ registrationId, initialStatus }: VerifyButtonProps) {
    const [status, setStatus] = useState(initialStatus)
    const [loading, setLoading] = useState(false)

    const handleVerify = async () => {
        if (status === 'ATTENDED') return

        setLoading(true)
        try {
            const result = await verifyVolunteerAttendance(registrationId)
            if (result.success) {
                setStatus('ATTENDED')
            } else {
                alert(result.error)
            }
        } catch (error) {
            alert('Failed to verify impact')
        } finally {
            setLoading(false)
        }
    }

    if (status === 'ATTENDED') {
        return (
            <div className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-600 rounded-xl border border-green-100 font-black text-[9px] uppercase tracking-widest">
                <Check size={12} />
                Impact Verified
            </div>
        )
    }

    return (
        <button
            onClick={handleVerify}
            disabled={loading}
            className="group relative flex items-center gap-2 px-4 py-2 bg-gray-900 hover:bg-black text-white rounded-xl font-black text-[9px] uppercase tracking-widest transition-all shadow-lg shadow-gray-200 disabled:opacity-50 overflow-hidden"
        >
            <AnimatePresence mode="wait">
                {loading ? (
                    <motion.div
                        key="loading"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center gap-2"
                    >
                        <Loader2 className="h-3 w-3 animate-spin" />
                        Processing
                    </motion.div>
                ) : (
                    <motion.div
                        key="idle"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center gap-2"
                    >
                        <Award className="h-3 w-3 text-blue-400 group-hover:scale-110 transition-transform" />
                        Issue Certificate
                    </motion.div>
                )}
            </AnimatePresence>
        </button>
    )
}
