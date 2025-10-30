import type { CollectionConfig } from 'payload'

export const Authors: CollectionConfig = {
  slug: 'authors',
  admin: {
    useAsTitle: 'name',
  },

  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      type: 'richText',
      required: true,
    },
    {
      name: 'email',
      type: 'email',
    },
    {
      name: 'photo',
      type: 'relationship',
      relationTo: 'media',
      required: true,
    },
  ],
}
