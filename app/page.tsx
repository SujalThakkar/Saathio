import { prisma } from '@/lib/prisma'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { DriveCard } from '@/components/drive-card'
import { HomeHero } from '@/components/home-hero'
import { FeatureGrid } from '@/components/feature-grid'
import { CTASection } from '@/components/cta-section'

import { getSession } from '@/lib/session'

export default async function Home() {
  const session = await getSession()
  const drives = await prisma.drive.findMany({
    where: {
      eventDate: {
        gte: new Date()
      }
    },
    include: {
      ngo: true,
      _count: {
        select: { registrations: true }
      }
    },
    orderBy: {
      eventDate: 'asc'
    },
    take: 6
  })

  return (
    <div className="min-h-screen flex flex-col selection:bg-blue-100">
      <Header session={session} />

      <main className="flex-1">
        <HomeHero session={session} />
        <FeatureGrid />

        {/* Nearby Missions Section */}
        <section id="discover" className="py-24 relative overflow-hidden">
          <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <h2 className="text-4xl md:text-6xl font-black tracking-tight text-gray-900 leading-none">
                  Nearby <span className="text-gradient">Missions</span>
                </h2>
                <p className="mt-4 text-xl font-medium text-gray-500">
                  Discover hyperlocal opportunities to make an impact today.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {drives.length > 0 ? (
                drives.map((drive) => (
                  <DriveCard key={drive.id} drive={drive as any} />
                ))
              ) : (
                <div className="col-span-full py-20 text-center glass-card rounded-[2rem]">
                  <p className="text-xl font-bold text-gray-400">No active missions found in your sector. Stay alert!</p>
                </div>
              )}
            </div>
          </div>
        </section>

        <CTASection />
      </main>

      <Footer />
    </div>
  )
}
