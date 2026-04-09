import { prisma } from '@/lib/prisma'
import { getSession } from '@/lib/session'
import { redirect } from 'next/navigation'
import { CertificatesClient } from '@/components/dashboard/certificates-client'

export default async function VolunteerCertificatesPage() {
    const session = await getSession()
    if (!session || session.role !== 'VOLUNTEER') redirect('/login')

    const user = await prisma.user.findUnique({
        where: { id: session.userId },
        include: {
            registrations: {
                where: {
                    status: 'ATTENDED'
                },
                include: {
                    drive: {
                        include: {
                            ngo: true
                        }
                    }
                },
                orderBy: {
                    createdAt: 'desc'
                }
            }
        }
    })

    if (!user) redirect('/login')

    const certificates = user.registrations
    const totalHours = certificates.reduce((acc, cert) => acc + (cert.drive.durationHours || 0), 0)
    const uniqueNGOs = new Set(certificates.map(c => c.drive.ngoId)).size

    return (
        <CertificatesClient
            certificates={certificates}
            totalHours={totalHours}
            uniqueNGOs={uniqueNGOs}
            userName={user.name}
        />
    )
}
