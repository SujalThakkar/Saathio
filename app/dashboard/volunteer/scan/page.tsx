import { QRScanner } from '@/components/scanner'
import { ArrowLeft, ShieldCheck, Zap } from 'lucide-react'
import Link from 'next/link'
import { getSession } from '@/lib/session'
import { redirect } from 'next/navigation'

export default async function AttendanceScanPage() {
    const session = await getSession()
    if (!session || session.role !== 'VOLUNTEER') redirect('/login')

    return (
        <div className="max-w-2xl mx-auto py-12 px-6">
            <div className="mb-12 flex flex-col items-center text-center">
                <Link
                    href="/dashboard/volunteer/events"
                    className="mb-8 h-12 w-12 flex items-center justify-center rounded-2xl bg-white border border-gray-100 hover:border-blue-200 shadow-sm transition-all text-gray-400 hover:text-blue-600"
                >
                    <ArrowLeft size={20} />
                </Link>
                <div className="flex items-center gap-2 mb-2">
                    <ShieldCheck className="h-4 w-4 text-blue-600" />
                    <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">On-Site Verification</span>
                </div>
                <h1 className="text-4xl font-black text-gray-900 tracking-tight">Identity <span className="text-gradient">Scan</span></h1>
                <p className="text-gray-500 font-bold mt-2 max-w-sm">Scan the QR code displayed at the mission site to verify your contribution.</p>
            </div>

            <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
                <QRScanner />
            </div>

            <div className="mt-16 glass-card p-10 rounded-[3rem] border border-gray-50 text-center">
                <h4 className="text-sm font-black text-gray-900 mb-4 tracking-tight flex items-center justify-center gap-2">
                    <Zap size={16} className="text-blue-600" />
                    Protocol Instructions
                </h4>
                <ul className="text-xs font-bold text-gray-400 space-y-4 text-left max-w-xs mx-auto">
                    <li className="flex gap-4">
                        <span className="h-5 w-5 rounded-full bg-blue-50 flex-shrink-0 flex items-center justify-center text-blue-600 font-black">1</span>
                        <span>Ensure you are at the correct operational sector.</span>
                    </li>
                    <li className="flex gap-4">
                        <span className="h-5 w-5 rounded-full bg-blue-50 flex-shrink-0 flex items-center justify-center text-blue-600 font-black">2</span>
                        <span>Locate the official Saathio QR Code.</span>
                    </li>
                    <li className="flex gap-4">
                        <span className="h-5 w-5 rounded-full bg-blue-50 flex-shrink-0 flex items-center justify-center text-blue-600 font-black">3</span>
                        <span>Verification will automatically update your Trust Index.</span>
                    </li>
                </ul>
            </div>
        </div>
    )
}
