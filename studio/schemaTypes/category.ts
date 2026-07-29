import {defineType, defineField} from 'sanity'

import {toSlug} from '../lib/slugify'

export const category = defineType({
  name: 'category',
  title: 'Категория',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Название',
      type: 'localeString',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug (адрес)',
      type: 'slug',
      options: {
        // Categories: slug always from the English name → clean URLs like /politics.
        source: (doc: any) => doc?.title?.en,
        slugify: (input: string) => toSlug(input),
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
  ],
  // All three languages without growing the row: the first filled one is the
  // title, the remaining ones share the subtitle line.
  preview: {
    select: {ru: 'title.ru', en: 'title.en', hy: 'title.hy'},
    prepare: ({ru, en, hy}) => {
      const filled = [ru, en, hy].filter(Boolean)
      return {
        title: filled[0] || 'Без названия',
        subtitle: filled.slice(1).join('  ·  '),
      }
    },
  },
})
