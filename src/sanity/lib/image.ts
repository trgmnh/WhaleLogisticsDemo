import createImageUrlBuilder, { type SanityImageSource } from '@sanity/image-url'

import { dataset, projectId } from '@/sanity/env'

const builder = createImageUrlBuilder({ projectId, dataset })

/** Build a CDN URL from a Sanity image, e.g. urlFor(image).width(1200).url() */
export const urlFor = (source: SanityImageSource) => builder.image(source)
