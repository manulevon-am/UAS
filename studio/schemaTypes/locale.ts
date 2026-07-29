import {defineType, defineField} from 'sanity'

// Field-level i18n: each translatable field holds ru / en / hy sub-fields.
// A post is shown on the site in a language only if that language is filled —
// so leaving en/hy empty is expected. Mirrors LocalizedText in data/news.ts.
const languages = [
  {id: 'ru', title: 'Русский'},
  {id: 'en', title: 'English'},
  {id: 'hy', title: 'Հայերեն'},
]

// Which of ru/en/hy are filled, e.g. "RU HY" — used as a preview subtitle.
const filledLangs = (v: {ru?: unknown; en?: unknown; hy?: unknown}) =>
  [v.ru && 'RU', v.en && 'EN', v.hy && 'HY'].filter(Boolean).join(' ')

export const localeString = defineType({
  name: 'localeString',
  title: 'Строка (3 языка)',
  type: 'object',
  options: {columns: 1},
  fields: languages.map((lang) =>
    defineField({name: lang.id, title: lang.title, type: 'string'}),
  ),
  // Without a preview, Sanity dumps the raw value as a label (e.g. in the
  // rich-text breadcrumb). Show the actual text instead.
  preview: {
    select: {ru: 'ru', en: 'en', hy: 'hy'},
    prepare: ({ru, en, hy}) => ({title: ru || en || hy || 'Пусто'}),
  },
})

export const localeText = defineType({
  name: 'localeText',
  title: 'Текст (3 языка)',
  type: 'object',
  options: {columns: 1},
  fields: languages.map((lang) =>
    defineField({name: lang.id, title: lang.title, type: 'text', rows: 3}),
  ),
  preview: {
    select: {ru: 'ru', en: 'en', hy: 'hy'},
    prepare: ({ru, en, hy}) => ({title: ru || en || hy || 'Пусто'}),
  },
})

export const localeBlockContent = defineType({
  name: 'localeBlockContent',
  title: 'Текст статьи (3 языка)',
  type: 'object',
  options: {columns: 1},
  fields: languages.map((lang) =>
    defineField({name: lang.id, title: lang.title, type: 'blockContent'}),
  ),
  // A clean label for the breadcrumb inside the rich-text editor instead of a
  // raw dump of the block array.
  preview: {
    select: {ru: 'ru', en: 'en', hy: 'hy'},
    prepare: (value) => ({
      title: 'Текст статьи',
      subtitle: filledLangs(value) || 'пусто',
    }),
  },
})
