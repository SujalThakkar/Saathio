'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { getSession } from '@/lib/session'

/**
 * Mark attendance via QR Scanner (Server-side verification)
 */
export async function markAttendance(qrCode: string) {
    const session = await getSession()
    if (!session || session.role !== 'VOLUNTEER') {
        return { success: false, error: 'Authentication required' }
    }

    try {
        const trimmedCode = qrCode.trim()
        // 1. Find the drive associated with this QR code
        const drive = await prisma.drive.findUnique({
            where: { qrCode: trimmedCode },
            include: { _count: { select: { registrations: true } } }
        })

        if (!drive) {
            return { success: false, error: 'Invalid or expired QR code' }
        }

        // 2. Find the user's registration for this drive
        const registration = await prisma.registration.findUnique({
            where: {
                driveId_userId: {
                    driveId: drive.id,
                    userId: session.userId
                }
            }
        })

        if (!registration) {
            return { success: false, error: 'You are not enlisted for this mission' }
        }

        if (registration.status === 'ATTENDED') {
            return { success: true, message: 'Identity already verified' }
        }

        // 3. Update registration and reliability score
        // Transaction to ensure atomic update
        await prisma.$transaction([
            prisma.registration.update({
                where: { id: registration.id },
                data: { status: 'ATTENDED' }
            }),
            prisma.user.update({
                where: { id: session.userId },
                data: {
                    reliabilityScore: {
                        increment: 10 // Award 10 points for successful attendance
                    }
                }
            })
        ])

        revalidatePath('/dashboard/volunteer')
        revalidatePath(`/dashboard/ngo/events/${drive.id}`)

        return { success: true, message: 'Proof of Impact stored successfully. +10 Reliability earned.' }
    } catch (error) {
        console.error('Attendance Error:', error)
        return { success: false, error: 'Internal system fault during verification' }
    }
}

/**
 * Manually verify volunteer attendance (NGO side)
 */
export async function verifyVolunteerAttendance(registrationId: string) {
    const session = await getSession()
    if (!session || session.role !== 'NGO') {
        return { success: false, error: 'Authorization required' }
    }

    try {
        // 1. Find registration and verify NGO ownership
        const registration = await prisma.registration.findUnique({
            where: { id: registrationId },
            include: {
                drive: {
                    select: {
                        id: true,
                        ngo: { select: { createdById: true } }
                    }
                }
            }
        })

        if (!registration || registration.drive.ngo.createdById !== session.userId) {
            return { success: false, error: 'Unauthorized: You do not own this drive' }
        }

        if (registration.status === 'ATTENDED') {
            return { success: true, message: 'Identity already verified' }
        }

        // 2. Perform the update
        await prisma.$transaction([
            prisma.registration.update({
                where: { id: registrationId },
                data: { status: 'ATTENDED' }
            }),
            prisma.user.update({
                where: { id: registration.userId },
                data: {
                    reliabilityScore: {
                        increment: 10
                    }
                }
            })
        ])

        revalidatePath(`/dashboard/ngo/events/${registration.drive.id}`)
        revalidatePath('/dashboard/volunteer/certificates')

        return { success: true, message: 'Volunteer impact verified successfully.' }
    } catch (error) {
        console.error('Verification Error:', error)
        return { success: false, error: 'Failed to verify attendance' }
    }
}
