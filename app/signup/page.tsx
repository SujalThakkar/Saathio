'use client'

import { useState } from 'react'
import { signup } from '@/actions/auth'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { User, Building2, ArrowRight } from 'lucide-react'

export default function SignupPage() {
    const router = useRouter()
    const [role, setRole] = useState<'VOLUNTEER' | 'NGO' | null>(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setLoading(true)
        setError(null)

        const formData = new FormData(e.currentTarget)
        formData.append('role', role!)

        const res = await signup(formData)

        if (res.success) {
            router.push(role === 'VOLUNTEER' ? '/dashboard/volunteer' : '/dashboard/ngo')
        } else {
            setError(res.error || 'Something went wrong')
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            <main className="flex-1 flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-12 px-4 text-gray-900">
                <div className="max-w-4xl w-full text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl mb-4">
                        Join the Reliability Network
                    </h1>
                    <p className="text-xl text-gray-600">
                        Select how you would like to participate in our hyperlocal community
                    </p>
                </div>

                {!role ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full">
                        <button
                            onClick={() => setRole('VOLUNTEER')}
                            className="group bg-white p-8 rounded-2xl shadow-xl border-2 border-transparent hover:border-blue-500 transition-all text-left"
                        >
                            <div className="h-16 w-16 rounded-xl bg-blue-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <User className="h-8 w-8 text-blue-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">I am a Volunteer</h2>
                            <p className="text-gray-600 mb-6 font-medium">
                                Find hyperlocal drives, build your reliability score, and earn certificates for your contribution.
                            </p>
                            <div className="flex items-center text-blue-600 font-bold">
                                Start as Volunteer <ArrowRight className="ml-2 h-5 w-5" />
                            </div>
                        </button>

                        <button
                            onClick={() => setRole('NGO')}
                            className="group bg-white p-8 rounded-2xl shadow-xl border-2 border-transparent hover:border-purple-500 transition-all text-left"
                        >
                            <div className="h-16 w-16 rounded-xl bg-purple-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                <Building2 className="h-8 w-8 text-purple-600" />
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">I am an Organization</h2>
                            <p className="text-gray-600 mb-6 font-medium">
                                Post drives, manage volunteers, track attendance via QR, and issue certificates to committed people.
                            </p>
                            <div className="flex items-center text-purple-600 font-bold">
                                Join as NGO <ArrowRight className="ml-2 h-5 w-5" />
                            </div>
                        </button>
                    </div>
                ) : (
                    <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 border border-gray-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <button
                            onClick={() => setRole(null)}
                            className="text-sm font-semibold text-gray-400 hover:text-gray-600 mb-6 flex items-center gap-1 transition-colors"
                        >
                            ← Back to selection
                        </button>

                        <div className="text-center mb-8">
                            <h2 className="text-3xl font-bold text-gray-900">
                                {role === 'VOLUNTEER' ? 'Volunteer Sign Up' : 'Organization Setup'}
                            </h2>
                            <p className="mt-2 text-gray-500 font-medium">
                                {role === 'VOLUNTEER'
                                    ? 'Join the community and start helping.'
                                    : 'Register your NGO to start hosting drives.'}
                            </p>
                        </div>

                        {error && (
                            <div className="mb-6 p-4 rounded-xl bg-red-50 text-red-700 text-sm border border-red-100 font-medium">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-5">
                            {role === 'NGO' && (
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">
                                        Organization Name
                                    </label>
                                    <input
                                        name="organizationName"
                                        type="text"
                                        required
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                                        placeholder="e.g. Helping Hands Foundation"
                                    />
                                </div>
                            )}

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">
                                    {role === 'VOLUNTEER' ? 'Full Name' : 'Representative Name'}
                                </label>
                                <input
                                    name="name"
                                    type="text"
                                    required
                                    className={`w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:border-transparent outline-none transition-all placeholder:text-gray-400 ${role === 'VOLUNTEER' ? 'focus:ring-blue-500' : 'focus:ring-purple-500'
                                        }`}
                                    placeholder={role === 'VOLUNTEER' ? 'Rahul Sharma' : 'Contact Person'}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">
                                    Email Address
                                </label>
                                <input
                                    name="email"
                                    type="email"
                                    required
                                    className={`w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:border-transparent outline-none transition-all placeholder:text-gray-400 ${role === 'VOLUNTEER' ? 'focus:ring-blue-500' : 'focus:ring-purple-500'
                                        }`}
                                    placeholder="name@example.com"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">
                                    Password
                                </label>
                                <input
                                    name="password"
                                    type="password"
                                    required
                                    className={`w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:border-transparent outline-none transition-all placeholder:text-gray-400 ${role === 'VOLUNTEER' ? 'focus:ring-blue-500' : 'focus:ring-purple-500'
                                        }`}
                                    placeholder="••••••••"
                                />
                            </div>

                            <div className="flex items-start">
                                <input
                                    type="checkbox"
                                    required
                                    className="h-4 w-4 mt-1 rounded border-gray-300 text-blue-600 cursor-pointer"
                                />
                                <label className="ml-2 block text-sm text-gray-600 font-medium">
                                    I agree to the Terms and Privacy Policy
                                </label>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className={`w-full py-4 rounded-xl text-white font-black shadow-xl transition-all hover:opacity-95 transform active:scale-[0.98] disabled:opacity-50 ${role === 'VOLUNTEER'
                                        ? 'bg-gradient-to-r from-blue-600 to-blue-700 shadow-blue-100'
                                        : 'bg-gradient-to-r from-purple-600 to-purple-700 shadow-purple-100'
                                    }`}
                            >
                                {loading ? 'Creating Account...' : 'Create Account'}
                            </button>
                        </form>

                        <p className="mt-8 text-center text-sm text-gray-500 font-medium">
                            Already have an account?{' '}
                            <Link href="/login" className="font-bold text-blue-600 hover:text-blue-700">
                                Sign in
                            </Link>
                        </p>
                    </div>
                )}
            </main>

            <Footer />
        </div>
    )
}
