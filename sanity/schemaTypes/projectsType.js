import {defineField, defineType} from 'sanity'

export const projectsType = defineType({
  name: 'project',
  title: 'Projects',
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
  name: 'description',
  title: 'Description',
  type: 'text',
  rows: 4,
}), 
defineField({
  name: 'date',
  title: 'Date',
  type: 'string',
}),

defineField({
  name: 'place',
  title: 'Place',
  type: 'string',
}),

  ],
  preview: {
    select: {title: 'title'},
  },
})