import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'

import { previewSecret } from '@/sanity/env'

/*
 * Turns draft mode on or off. Open /api/draft?secret=...&slug=/path to preview,
 * or add &disable to leave preview mode.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const secret = searchParams.get('secret')

  if (!previewSecret || secret !== previewSecret) {
    return new Response('Invalid secret', { status: 401 })
  }

  const draft = await draftMode()
  if (searchParams.has('disable')) {
    draft.disable()
    redirect('/')
  }

  draft.enable()
  const slug = searchParams.get('slug') ?? '/'
  redirect(slug.startsWith('/') ? slug : `/${slug}`)
}
