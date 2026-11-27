import { defineField, defineType } from 'sanity'

export const homeTechnology = defineType({
  name: 'homeTechnology',
  title: 'Homepage technology',
  type: 'document',
  fields: [
    defineField({ name: 'label', title: 'Section label', type: 'string' }),
    defineField({ name: 'highlight', title: 'Highlighted heading', type: 'string' }),
    defineField({ name: 'heading', title: 'Remaining heading', type: 'string' }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 4 }),
    defineField({ name: 'ctaLabel', title: 'Technology link label', type: 'string' }),
    defineField({ name: 'trackingLabel', title: 'Tracking capability label', type: 'string' }),
    defineField({ name: 'automationLabel', title: 'Automation capability label', type: 'string' }),
    defineField({
      name: 'integrationLabel',
      title: 'Integration capability label',
      type: 'string',
    }),
  ],
  preview: { prepare: () => ({ title: 'Homepage technology' }) },
})
