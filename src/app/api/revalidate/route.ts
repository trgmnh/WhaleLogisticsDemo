import { revalidatePath } from 'next/cache'
import type { NextRequest } from 'next/server'
import { parseBody } from 'next-sanity/webhook'

import { revalidateSecret } from '@/sanity/env'

type WebhookBody = { _type?: string }

/*
 * Sanity webhook target. When content is published, Sanity posts here with a
 * signed body, and the site rebuilds its cached pages.
 */
export async function POST(request: NextRequest) {
  if (!revalidateSecret) {
    return new Response('SANITY_REVALIDATE_SECRET is not set', { status: 500 })
  }

  const { isValidSignature, body } = await parseBody<WebhookBody>(request, revalidateSecret)
  if (!isValidSignature) {
    return new Response('Invalid signature', { status: 401 })
  }

  revalidatePath('/', 'layout')
  return Response.json({ revalidated: true, type: body?._type ?? null })
}
