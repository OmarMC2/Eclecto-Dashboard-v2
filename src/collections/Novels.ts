import type { CollectionConfig } from 'payload'

export const Novels: CollectionConfig = {
  slug: 'novels',
  admin: {
    useAsTitle: 'title',
  },

  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'description',
      type: 'richText',
      required: true,
    },
    {
      name: 'PubDate',
      type: 'date',
      required: true,
    },
    {
      name: 'status',
      type: 'select',
      options: [
        {
          label: 'Borrador',
          value: 'borrador',
        },
        {
          label: 'Publicado',
          value: 'published',
        },
        {
          label: 'Pendiente',
          value: 'pendiente',
        },
        {
          label: 'En revisión',
          value: 'review',
        },
        {
          label: 'Publicándose',
          value: 'publicandose',
        },
      ],
      required: true,
    },
    {
      name: 'placeholder',
      type: 'relationship',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'tags',
      type: 'relationship',
      relationTo: 'tags',
      hasMany: true,
    },
  ],
}
