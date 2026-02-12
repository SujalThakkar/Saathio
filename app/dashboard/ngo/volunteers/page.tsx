import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/session'
import { redirect } from 'next/navigation'
import { VolunteerList } from '@/components/dashboard/volunteer-list'
import { Sparkles } from 'lucide-react'

export default async function NGOVolunteersPage() {
    const session = await getSession()
    if (!session || session.role !== 'NGO') redirect('/login')

    const user = await prisma.user.findUnique({
        where: { id: session.userId },
        include: { ngoCreated: true }
    })

    if (!user || !user.ngoCreated) redirect('/login')

    const ngoId = user.ngoCreated.id

    // Fetch volunteers who have registered for any of this NGO's drives
    const registrations = await prisma.registration.findMany({
        where: {
            drive: {
                ngoId: ngoId
            }
        },
        include: {
            user: {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    reliabilityScore: true,
                    _count: {
                        select: {
                            registrations: {
                                where: {
                                    status: 'ATTENDED'
                                }
                            }
                        }
                    }
                }
            }
        }
    })

    // Deduplicate and format volunteers
    const volunteerMap = new Map()
    registrations.forEach(reg => {
        if (!volunteerMap.has(reg.user.id)) {
            volunteerMap.set(reg.user.id, {
                id: reg.user.id,
                name: reg.user.name,
                email: reg.user.email,
                score: reg.user.reliabilityScore,
                events: reg.user._count.registrations,
                status: 'Verified'
            })
        }
    })

    const volunteers = Array.from(volunteerMap.values())

    return (
        <div className="space-y-12 animate-in fade-in duration-700">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="h-4 w-4 text-blue-600" />
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Personnel Intelligence</span>
                    </div>
                    <h1 className="text-4xl font-black text-gray-900 tracking-tight">Talent <span className="text-gradient">Pool</span></h1>
                    <p className="text-gray-500 font-bold mt-1">Found {volunteers.length} verified community heroes in your network.</p>
                </div>
            </div>

            <VolunteerList initialVolunteers={volunteers} />
        </div>
    )
}
