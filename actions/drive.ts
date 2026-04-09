'use server'

import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { getSession } from '@/lib/session'
import QRCode from 'qrcode'
import { nanoid } from 'nanoid'

/**
 * Join a drive (Hero Enlistment)
 */
export async function joinDrive(driveId: string) {
  const session = await getSession()
  if (!session) redirect('/login')

  const userId = session.userId

  try {
    // Check if already registered
    const existing = await prisma.registration.findUnique({
      where: {
        driveId_userId: {
          driveId,
          userId,
        },
      },
    })

    if (existing) {
      return { success: false, error: 'You are already enlisted for this mission.' }
    }

    // Check capacity
    const drive = await prisma.drive.findUnique({
      where: { id: driveId },
      include: {
        _count: {
          select: { registrations: true },
        },
      },
    })

    if (!drive) return { success: false, error: 'Mission not found.' }

    if (drive._count.registrations >= drive.volunteersNeeded) {
      return { success: false, error: 'Mission capacity reached. Stay tuned for future ops!' }
    }

    // Create registration
    await prisma.registration.create({
      data: {
        driveId,
        userId,
        status: 'REGISTERED',
      },
    })

    revalidatePath(`/drive/${driveId}`)
    revalidatePath('/dashboard/volunteer')
    revalidatePath('/dashboard/ngo')

    return { success: true }
  } catch (error) {
    console.error('Join Error:', error)
    return { success: false, error: 'Network failure during enlistment.' }
  }
}

/**
 * Create a new drive with QR generation
 */
export async function createDrive(formData: FormData) {
  const session = await getSession()
  if (!session || session.role !== 'NGO') redirect('/login')

  // Get NGO ID from user
  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    include: { ngoCreated: true }
  })

  if (!user?.ngoCreated) return { success: false, error: 'NGO Profile Incomplete' }

  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const location = formData.get('location') as string
  const dateStr = formData.get('eventDate') as string
  const volunteersNeeded = parseInt(formData.get('volunteersNeeded') as string)
  const durationHours = parseFloat(formData.get('durationHours') as string) || 0
  const deadline = parseInt(formData.get('cancellationDeadlineHrs') as string)

  try {
    const driveId = nanoid(10)
    // Generate a secure QR string
    const qrString = `VHUB_DRIVE_${driveId}_${nanoid(6)}`

    const drive = await prisma.drive.create({
      data: {
        id: driveId,
        ngoId: user.ngoCreated.id,
        title,
        description,
        location,
        latitude: 28.6139, // Default to Delhi if not provided
        longitude: 77.2090,
        eventDate: new Date(dateStr),
        volunteersNeeded,
        durationHours,
        cancellationDeadlineHrs: deadline,
        qrCode: qrString
      },
    })

    revalidatePath('/dashboard/ngo/events')
    revalidatePath('/')

    return { success: true, id: drive.id }
  } catch (error) {
    console.error('Create Error:', error)
    return { success: false, error: 'Failed to deploy mission.' }
  }
}

/**
 * Cancel enrollment
 */
export async function cancelRegistration(registrationId: string) {
  // Logic for cancellation with reliability penalty
  try {
    const reg = await prisma.registration.findUnique({
      where: { id: registrationId },
      include: { drive: true }
    })

    if (!reg) return { success: false }

    const hoursUntil = (new Date(reg.drive.eventDate).getTime() - Date.now()) / (1000 * 60 * 60)
    const penalty = hoursUntil < reg.drive.cancellationDeadlineHrs ? 15 : 5

    await prisma.$transaction([
      prisma.registration.update({
        where: { id: registrationId },
        data: { status: 'CANCELLED' }
      }),
      prisma.user.update({
        where: { id: reg.userId },
        data: {
          reliabilityScore: { decrement: penalty }
        }
      })
    ])

    revalidatePath('/dashboard/volunteer')
    return { success: true }
  } catch {
    return { success: false }
  }
}
