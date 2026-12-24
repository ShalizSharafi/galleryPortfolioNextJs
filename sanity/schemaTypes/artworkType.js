import {defineField, defineType} from 'sanity'

export const artworkType = defineType({
  name: 'artwork',
  title: 'Artwork',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {source: 'title'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {hotspot: true},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'artists',
      title: 'Artists',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'artist'}]}],
      validation: (rule) => rule.required().min(1).unique(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      validation: (rule) => rule.required(),
    }),
    defineField({
    name: 'projects',
    title: 'Projects',
    type: 'array',
  of: [{type: 'reference', to: [{type: 'project'}]}],
  validation: (rule) => rule.unique(),
}),
defineField({
  name: 'order',
  title: 'Order',
  type: 'number',
}),
defineField({
  name: 'children',
  title: 'Pack Children',
  type: 'array',
  of: [
    {
      type: 'reference',
      to: [{type: 'artwork'}],
    },
  ],
  validation: (rule) => rule.unique(),
}),
  ],
  preview: {
    select: {title: 'title', media: 'image'},
  },
})