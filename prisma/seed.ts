import { PrismaClient } from '@prisma/client'
import { nanoid } from 'nanoid'

const prisma = new PrismaClient()


async function main() {
  // Clear existing data
  await prisma.registration.deleteMany()
  await prisma.drive.deleteMany()
  await prisma.nGO.deleteMany()
  await prisma.user.deleteMany()

  console.log('🌱 Seeding database...')

  // Create Admin
  const admin = await prisma.user.create({
    data: {
      name: 'Admin User',
      email: 'admin@platform.com',
      password: 'admin123', // In production, hash this!
      role: 'ADMIN',
      latitude: 28.6139,
      longitude: 77.2090,
    },
  })

  // Create Volunteers
  const volunteer1 = await prisma.user.create({
    data: {
      name: 'Rahul Sharma',
      email: 'rahul@example.com',
      password: 'password123',
      role: 'VOLUNTEER',
      latitude: 28.6139,
      longitude: 77.2090,
      educationLevel: 'Bachelors',
      educationField: 'Computer Science',
      reliabilityScore: 95,
    },
  })

  const volunteer2 = await prisma.user.create({
    data: {
      name: 'Priya Patel',
      email: 'priya@example.com',
      password: 'password123',
      role: 'VOLUNTEER',
      latitude: 28.6200,
      longitude: 77.2100,
      educationLevel: 'Masters',
      educationField: 'Social Work',
      reliabilityScore: 88,
    },
  })

  const volunteer3 = await prisma.user.create({
    data: {
      name: 'Amit Kumar',
      email: 'amit@example.com',
      password: 'password123',
      role: 'VOLUNTEER',
      latitude: 28.6100,
      longitude: 77.2050,
      educationLevel: 'Bachelors',
      educationField: 'Business',
      reliabilityScore: 72,
    },
  })

  // Create NGO Users
  const ngoUser1 = await prisma.user.create({
    data: {
      name: 'Helping Hands Foundation',
      email: 'contact@helpinghands.org',
      password: 'ngo123',
      role: 'NGO',
      latitude: 28.6139,
      longitude: 77.2090,
    },
  })

  const ngoUser2 = await prisma.user.create({
    data: {
      name: 'Green Earth Initiative',
      email: 'info@greenearth.org',
      password: 'ngo123',
      role: 'NGO',
      latitude: 28.6250,
      longitude: 77.2150,
    },
  })

  // Create NGOs
  const ngo1 = await prisma.nGO.create({
    data: {
      name: 'Helping Hands Foundation',
      description: 'Dedicated to providing education and healthcare to underprivileged communities.',
      verified: true,
      latitude: 28.6139,
      longitude: 77.2090,
      createdById: ngoUser1.id,
    },
  })

  const ngo2 = await prisma.nGO.create({
    data: {
      name: 'Green Earth Initiative',
      description: 'Environmental conservation and sustainability programs across urban areas.',
      verified: true,
      latitude: 28.6250,
      longitude: 77.2150,
      createdById: ngoUser2.id,
    },
  })

  // Create Drives
  const now = new Date()
  const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000)
  const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000)
  const twoWeeks = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000)

  const drive1 = await prisma.drive.create({
    data: {
      ngoId: ngo1.id,
      title: 'Community Food Distribution Drive',
      description: 'Help us distribute food packets to 200+ families in need. We need volunteers to pack and distribute food items.',
      location: 'New Delhi Community Center',
      latitude: 28.6139,
      longitude: 77.2090,
      eventDate: tomorrow,
      volunteersNeeded: 20,
      cancellationDeadlineHrs: 12,
      qrCode: `DRIVE_${nanoid(10)}`,
    },
  })

  const drive2 = await prisma.drive.create({
    data: {
      ngoId: ngo1.id,
      title: 'Education Workshop for Children',
      description: 'Teach basic computer skills to underprivileged children. No prior teaching experience required!',
      location: 'Saraswati Vidya Niketan',
      latitude: 28.6100,
      longitude: 77.2050,
      eventDate: nextWeek,
      volunteersNeeded: 15,
      cancellationDeadlineHrs: 24,
      qrCode: `DRIVE_${nanoid(10)}`,
    },
  })

  const drive3 = await prisma.drive.create({
    data: {
      ngoId: ngo2.id,
      title: 'Park Cleanup & Tree Plantation',
      description: 'Join us for a morning of environmental action! We will clean up the local park and plant 50 trees.',
      location: 'Central Green Park, Rohini',
      latitude: 28.6250,
      longitude: 77.2150,
      eventDate: nextWeek,
      volunteersNeeded: 30,
      cancellationDeadlineHrs: 24,
      qrCode: `DRIVE_${nanoid(10)}`,
    },
  })

  const drive4 = await prisma.drive.create({
    data: {
      ngoId: ngo2.id,
      title: 'Beach Cleanup Campaign',
      description: 'Help us clean up plastic waste from the beach. Gloves and bags will be provided.',
      location: 'Yamuna River Front',
      latitude: 28.6300,
      longitude: 77.2200,
      eventDate: twoWeeks,
      volunteersNeeded: 25,
      cancellationDeadlineHrs: 48,
      qrCode: `DRIVE_${nanoid(10)}`,
    },
  })

  // Create Registrations
  await prisma.registration.create({
    data: {
      driveId: drive1.id,
      userId: volunteer1.id,
      status: 'REGISTERED',
    },
  })

  await prisma.registration.create({
    data: {
      driveId: drive1.id,
      userId: volunteer2.id,
      status: 'REGISTERED',
    },
  })

  await prisma.registration.create({
    data: {
      driveId: drive2.id,
      userId: volunteer1.id,
      status: 'REGISTERED',
    },
  })

  await prisma.registration.create({
    data: {
      driveId: drive3.id,
      userId: volunteer3.id,
      status: 'REGISTERED',
    },
  })

  console.log('✅ Database seeded successfully!')
  console.log(`
  📊 Created:
  - ${await prisma.user.count()} users
  - ${await prisma.nGO.count()} NGOs
  - ${await prisma.drive.count()} drives
  - ${await prisma.registration.count()} registrations
  
  🔑 Test Credentials:
  Admin: admin@platform.com / admin123
  Volunteer: rahul@example.com / password123
  NGO: contact@helpinghands.org / ngo123
  `)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
