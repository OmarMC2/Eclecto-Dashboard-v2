import type { CollectionConfig } from 'payload'

export const Texts: CollectionConfig = {
  slug: 'texts',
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
      name: 'metatitle',
      type: 'text',
      required: true,
    },
    {
      name: 'extract',
      type: 'text',
      required: true,
    },
    {
      name: 'metadescription',
      type: 'text',
      required: true,
    },
    {
      name: 'author',
      type: 'relationship',
      relationTo: 'authors',
    },
    {
      name: 'content',
      type: 'richText',
    },
    {
      name: 'slug',
      type: 'text',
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
    {
      name: 'gender',
      type: 'relationship',
      relationTo: 'genders',
      required: true,
    },
    {
      name: 'Novel',
      type: 'relationship',
      relationTo: 'novels',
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
      ],
      required: true,
    },
  ],
}
