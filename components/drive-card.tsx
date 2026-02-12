import Link from 'next/link'
import { formatDateTime, getRelativeTime } from '@/lib/date'
import { formatDistance } from '@/lib/geo'
import { CheckCircle2, MapPin, Users, Calendar } from 'lucide-react'

interface DriveCardProps {
    drive: {
        id: string
        title: string
        description: string
        eventDate: Date | string
        volunteersNeeded: number
        latitude: number
        longitude: number
        ngo: {
            name: string
            verified: boolean
        }
        _count?: {
            registrations: number
        }
    }
    userLocation?: {
        latitude: number
        longitude: number
    }
    distance?: number
    showJoinButton?: boolean
}

export function DriveCard({
    drive,
    userLocation,
    distance,
    showJoinButton = true,
}: DriveCardProps) {
    const registeredCount = drive._count?.registrations || 0
    const spotsLeft = drive.volunteersNeeded - registeredCount
    const fillPercentage = (registeredCount / drive.volunteersNeeded) * 100

    return (
        <div className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-lg hover:border-blue-300">
            {/* NGO Badge */}
            <div className="mb-4 flex items-center gap-2">
                <span className="text-sm font-medium text-gray-900">{drive.ngo.name}</span>
                {drive.ngo.verified && (
                    <CheckCircle2 className="h-4 w-4 text-blue-600" />
                )}
            </div>

            {/* Title & Description */}
            <Link href={`/drive/${drive.id}`}>
                <h3 className="mb-2 text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {drive.title}
                </h3>
            </Link>
            <p className="mb-4 text-sm text-gray-600 line-clamp-2">{drive.description}</p>

            {/* Meta Information */}
            <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="h-4 w-4 text-gray-400" />
                    <span>{formatDateTime(drive.eventDate)}</span>
                    <span className="ml-auto text-xs font-medium text-blue-600">
                        {getRelativeTime(drive.eventDate)}
                    </span>
                </div>

                {distance !== undefined && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin className="h-4 w-4 text-gray-400" />
                        <span>{formatDistance(distance)} away</span>
                    </div>
                )}

                <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Users className="h-4 w-4 text-gray-400" />
                    <span>
                        {registeredCount} / {drive.volunteersNeeded} volunteers
                    </span>
                    {spotsLeft > 0 && spotsLeft <= 5 && (
                        <span className="ml-auto text-xs font-medium text-orange-600">
                            Only {spotsLeft} spots left!
                        </span>
                    )}
                </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-4">
                <div className="h-2 w-full rounded-full bg-gray-100 overflow-hidden">
                    <div
                        className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300"
                        style={{ width: `${Math.min(fillPercentage, 100)}%` }}
                    />
                </div>
            </div>

            {/* Action Button */}
            {showJoinButton && (
                <Link
                    href={`/drive/${drive.id}`}
                    className="block w-full rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2.5 text-center text-sm font-semibold text-white hover:opacity-90 transition-opacity"
                >
                    {spotsLeft > 0 ? 'View & Join' : 'View Details'}
                </Link>
            )}
        </div>
    )
}
