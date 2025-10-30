import type { CollectionConfig } from 'payload'

export const Genders: CollectionConfig = {
  slug: 'genders',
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
      name: 'slug',
      type: 'text',
    },
  ],
}
