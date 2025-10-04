import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'select',
      type: 'select',
      options: Array.from({ length: 10 }, (_, i) => String(i))
    },
    // This is to illustrate that the bug exists even if sufficient space is available below the select
    ...Array.from({ length: 50 }, (_, i) => ({
      name: `text${i}`,
      type: 'text',
    }))
  ],
}
