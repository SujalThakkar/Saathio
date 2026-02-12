import { prisma } from '@/lib/prisma'
import { DashboardSidebar } from '@/components/dashboard/sidebar'
import { DashboardTopbar } from '@/components/dashboard/topbar'
import { getSession } from '@/lib/session'
import { redirect } from 'next/navigation'

export default async function VolunteerLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const session = await getSession()

    if (!session || session.role !== 'VOLUNTEER') {
        redirect('/login')
    }

    const dbUser = await prisma.user.findUnique({
        where: { id: session.userId },
        select: { name: true, email: true, reliabilityScore: true }
    })

    const user = {
        name: dbUser?.name || session.name || 'Volunteer',
        email: dbUser?.email || session.email || '',
        role: 'Volunteer',
        reliabilityScore: dbUser?.reliabilityScore || 95,
    }

    return (
        <div className="flex h-screen bg-gray-50">
            <DashboardSidebar role="VOLUNTEER" />

            <div className="flex-1 flex flex-col overflow-hidden">
                <DashboardTopbar user={user} />

                <main className="flex-1 overflow-y-auto">
                    <div className="container mx-auto px-6 py-8">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    )
}
