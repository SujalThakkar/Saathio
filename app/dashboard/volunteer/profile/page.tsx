import { getSession } from '@/lib/session'
import { prisma } from '@/lib/prisma'
import { redirect } from 'next/navigation'
import { ProfileForm } from '@/components/dashboard/profile-form'

export default async function VolunteerProfilePage() {
    const session = await getSession()

    if (!session || session.role !== 'VOLUNTEER') {
        redirect('/login')
    }

    const user = await prisma.user.findUnique({
        where: { id: session.userId },
    })

    if (!user) {
        redirect('/login')
    }

    return (
        <ProfileForm
            initialUser={{
                name: user.name,
                email: user.email,
                reliabilityScore: user.reliabilityScore || 0,
                skills: [] // Skills are not yet in schema, keeping as empty for now
            }}
        />
    )
}
