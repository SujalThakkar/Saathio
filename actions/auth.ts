'use server'

import { prisma } from '@/lib/prisma'
import { hashPassword, comparePassword } from '@/lib/auth'
import { createSession, deleteSession } from '@/lib/session'
import { redirect } from 'next/navigation'
import { revalidatePath } from 'next/cache'

export async function signup(formData: FormData) {
    const name = formData.get('name') as string
    const email = formData.get('email') as string
    const password = formData.get('password') as string
    const role = formData.get('role') as string // VOLUNTEER or NGO
    const organizationName = formData.get('organizationName') as string

    try {
        const hashedPassword = await hashPassword(password)

        const user = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                role: role as any,
                ...(role === 'NGO' && {
                    ngoCreated: {
                        create: {
                            name: organizationName || name,
                            description: 'Reliable NGO partner',
                            latitude: 28.6139,
                            longitude: 77.2090,
                        },
                    },
                }),
            },
        })

        await createSession(user.id, user.role)

        return { success: true }
    } catch (error: any) {
        if (error.code === 'P2002') {
            return { success: false, error: 'Email already exists' }
        }
        console.error('Signup error:', error)
        return { success: false, error: 'Failed to create account' }
    }
}

export async function login(formData: FormData) {
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    try {
        const user = await prisma.user.findUnique({
            where: { email },
        })

        if (!user || !(await comparePassword(password, user.password))) {
            return { success: false, error: 'Invalid email or password' }
        }

        await createSession(user.id, user.role)

        return { success: true, role: user.role }
    } catch (error) {
        console.error('Login error:', error)
        return { success: false, error: 'Internal server error' }
    }
}

export async function logout() {
    await deleteSession()
    redirect('/login')
}
