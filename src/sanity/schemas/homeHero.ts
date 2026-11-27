import { defineField, defineType } from 'sanity'

/* One document for the homepage hero. Create it once. */
export const homeHero = defineType({
  name: 'homeHero',
  title: 'Homepage hero',
  type: 'document',
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow (small line above the headline)', type: 'string' }),
    defineField({ name: 'headline', title: 'Headline, first part', type: 'string' }),
    defineField({ name: 'highlight', title: 'Headline, highlighted part (shown in orange)', type: 'string' }),
    defineField({ name: 'subtext', title: 'Subtext', type: 'text', rows: 3 }),
    defineField({ name: 'primaryLabel', title: 'Main button label', type: 'string' }),
    defineField({ name: 'primaryHref', title: 'Main button link', type: 'string' }),
    defineField({ name: 'secondaryLabel', title: 'Second button label', type: 'string' }),
    defineField({ name: 'secondaryHref', title: 'Second button link', type: 'string' }),
    defineField({
      name: 'image',
      title: 'Background photo',
      type: 'image',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Alt text', type: 'string' })],
    }),
    defineField({
      name: 'features',
      title: 'Feature card (four items)',
      type: 'array',
      validation: (r) => r.max(4),
      of: [
        {
          type: 'object',
          fields: [
            defineField({
              name: 'icon',
              title: 'Icon',
              type: 'string',
              options: {
                list: [
                  { title: 'Sea freight', value: 'sea' },
                  { title: 'Air freight', value: 'air' },
                  { title: 'Road freight', value: 'road' },
                  { title: 'Warehousing', value: 'warehouse' },
                ],
                layout: 'dropdown',
              },
            }),
            defineField({ name: 'title', title: 'Title', type: 'string' }),
            defineField({ name: 'subtitle', title: 'Subtitle', type: 'string' }),
          ],
          preview: { select: { title: 'title', subtitle: 'subtitle' } },
        },
      ],
    }),
  ],
  preview: { prepare: () => ({ title: 'Homepage hero' }) },
})
