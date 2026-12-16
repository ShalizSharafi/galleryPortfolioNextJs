import {defineField, defineType} from 'sanity'

export const artistType = defineType({
  name: 'artist',
  title: 'Artist',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {source: 'name'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'photo',
      title: 'Photo',
      type: 'image',
      options: {hotspot: true},
    }),
    defineField({
      name: 'biography',
      title: 'Biography',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'education',
      title: 'Education',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'selectedExhibitions',
      title: 'Selected Solo Exhibitions',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'collections',
      title: 'Collections',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'press',
      title: 'Press',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'currentExhibitions',
      title: 'Current Exhibitions',
      type: 'text',
    }),
  ],
})