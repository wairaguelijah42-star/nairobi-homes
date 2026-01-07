'use server'

import { prisma } from '@/lib/db'
import { auth } from '@clerk/nextjs/server'

/**
 * Sync Clerk user to Prisma database
 * Call this from a Clerk webhook or after user signs up
 */
export async function syncClerkUser(email: string, name: string, role: 'tenant' | 'landlord', clerkId: string) {
  try {
    const existingUser = await prisma.user.findUnique({
      where: { email },
    })

    if (!existingUser) {
      await prisma.user.create({
        data: {
          id: clerkId, // Use Clerk's user ID
          email,
          name,
          role,
          password: 'clerk-authenticated', // Placeholder - not used with Clerk
        },
      })
    } else {
      // Update existing user if needed
      await prisma.user.update({
        where: { email },
        data: {
          id: clerkId,
          name,
          role,
        },
      })
    }
  } catch (error) {
    console.error('Error syncing Clerk user:', error)
    // Don't throw to client, just log
  }
}

/**
 * Get current authenticated user's ID from Clerk
 * Use this in server actions/API routes
 */
export async function getCurrentUserId() {
  const { userId } = await auth()
  return userId
}

/**
 * Check user role from database
 */
export async function checkUserRole(email: string) {
  const user = await prisma.user.findUnique({
    where: { email },
    select: { role: true }
  })
  return user?.role
}

/**
 * Get current user's role
 */
export async function getCurrentUserRole() {
  const { userId } = await auth()
  if (!userId) return null
  
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { role: true }
  })
  return user?.role
}
