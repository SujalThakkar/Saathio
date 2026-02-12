import { nanoid } from 'nanoid'
import QRCode from 'qrcode'

/**
 * Generate a unique QR code identifier for a drive
 * @returns Unique QR code string
 */
export function generateUniqueQRCode(): string {
    return `DRIVE_${nanoid(10)}`
}

/**
 * Generate QR code data URL from text
 * @param text Text to encode in QR code
 * @returns Data URL of QR code image
 */
export async function generateQRCodeDataURL(text: string): Promise<string> {
    try {
        return await QRCode.toDataURL(text, {
            width: 300,
            margin: 2,
            color: {
                dark: '#000000',
                light: '#FFFFFF',
            },
        })
    } catch (error) {
        console.error('Error generating QR code:', error)
        throw error
    }
}
