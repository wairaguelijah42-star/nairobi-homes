import { Webhook } from 'svix'
import { headers } from 'next/headers'
import { WebhookEvent } from '@clerk/nextjs/server'
import { prisma } from '@/lib/db'

export async function POST(req: Request) {
  // Get the Svix headers for verification
  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET

  if (!WEBHOOK_SECRET) {
    throw new Error('Please add CLERK_WEBHOOK_SECRET to .env.local')
  }

  // Get the headers
  const headerPayload = await headers()
  const svix_id = headerPayload.get('svix-id')
  const svix_timestamp = headerPayload.get('svix-timestamp')
  const svix_signature = headerPayload.get('svix-signature')

  // If there are no headers, error out
  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new Response('Error occured -- no svix headers', {
      status: 400,
    })
  }

  // Get the body
  const payload = await req.json()
  const body = JSON.stringify(payload)

  // Create a new Svix instance with your secret
  const wh = new Webhook(WEBHOOK_SECRET)

  let evt: WebhookEvent

  // Verify the payload with the headers
  try {
    evt = wh.verify(body, {
      'svix-id': svix_id,
      'svix-timestamp': svix_timestamp,
      'svix-signature': svix_signature,
    }) as WebhookEvent
  } catch (err) {
    console.error('Error verifying webhook:', err)
    return new Response('Error occured', {
      status: 400,
    })
  }

  // Handle the webhook
  const eventType = evt.type

  if (eventType === 'user.created') {
    const { id, email_addresses, first_name, last_name, public_metadata } = evt.data

    const email = email_addresses[0]?.email_address
    const name = `${first_name || ''} ${last_name || ''}`.trim() || email?.split('@')[0] || 'User'
    const role = (public_metadata?.role as 'tenant' | 'landlord') || 'tenant'

    try {
      // Create user in Prisma database
      await prisma.user.create({
        data: {
          id, // Clerk user ID
          email: email || '',
          name,
          role,
          password: 'clerk-authenticated', // Placeholder
        },
      })

      console.log(`✅ User synced to database: ${email}`)
    } catch (error) {
      console.error('Error syncing user to database:', error)
      // Don't fail the webhook - user is already created in Clerk
    }
  }

  if (eventType === 'user.updated') {
    const { id, email_addresses, first_name, last_name, public_metadata } = evt.data

    const email = email_addresses[0]?.email_address
    const name = `${first_name || ''} ${last_name || ''}`.trim() || email?.split('@')[0] || 'User'
    const role = (public_metadata?.role as 'tenant' | 'landlord') || 'tenant'

    try {
      // Update user in Prisma database
      await prisma.user.update({
        where: { id },
        data: {
          email: email || '',
          name,
          role,
        },
      })

      console.log(`✅ User updated in database: ${email}`)
    } catch (error) {
      console.error('Error updating user in database:', error)
    }
  }

  if (eventType === 'user.deleted') {
    const { id } = evt.data

    try {
      // Delete user from Prisma database
      await prisma.user.delete({
        where: { id: id! },
      })

      console.log(`✅ User deleted from database: ${id}`)
    } catch (error) {
      console.error('Error deleting user from database:', error)
    }
  }

  return new Response('Webhook received', { status: 200 })
}
