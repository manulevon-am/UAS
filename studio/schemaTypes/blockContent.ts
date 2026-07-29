import {defineType, defineField} from 'sanity'

// A /shorts/ or /reel/ address is vertical by definition. Not used to pick the
// shape — the editor always does that — only to point out a likely mistake.
const looksVertical = (url?: string) => /\/(shorts|reels?)\//.test(url || '')

// Players sit in a fixed-ratio frame, so the shape has to be known before the
// page is built: a phone-shot video dropped into a 16:9 frame gets cropped top
// and bottom. Neither platform gives the ratio away for free — YouTube's oEmbed
// reports the same 200x113 for a Short as for a normal video, Facebook's omits
// the height, and the video page itself ships no dimensions. Hence two plain
// choices, with a warning when the address contradicts the one picked.
const orientationField = defineField({
  name: 'orientation',
  title: 'Ориентация видео',
  description: 'Вертикальное — это Reels, Shorts и всё, что снято с телефона стоя.',
  type: 'string',
  options: {
    list: [
      {title: 'Горизонтальное (16:9)', value: 'horizontal'},
      {title: 'Вертикальное (9:16)', value: 'vertical'},
    ],
    layout: 'radio',
  },
  // Nothing is preselected on purpose. A default would silently crop the one
  // case nothing can detect — a vertical video published under an ordinary
  // /watch/ address — so the choice is forced instead of guessed.
  validation: (rule) => [
    rule.required().error('Выберите ориентацию видео — иначе вертикальное обрежется'),
    rule
      .custom((value, context) => {
        const url = (context.parent as {url?: string} | undefined)?.url
        return value === 'horizontal' && looksVertical(url)
          ? 'Ссылка похожа на Reels / Shorts — такое видео обычно вертикальное'
          : true
      })
      .warning(),
  ],
})

const shapeSuffix = (orientation?: string) =>
  orientation === 'vertical' ? ' — вертикальное' : ''

// A YouTube embed block. Editors paste the video URL; the site extracts the id.
export const youtube = defineType({
  name: 'youtube',
  title: 'Видео YouTube',
  type: 'object',
  // A small popover anchored to the block instead of a full dialog: with one
  // field there is nothing to "confirm", and clicking away reads as done.
  options: {modal: {type: 'popover', width: 2}},
  fields: [
    defineField({
      name: 'url',
      title: 'Ссылка на YouTube',
      description: 'Вставьте ссылку и закройте окно — сохраняется само.',
      type: 'url',
      validation: (rule) =>
        rule
          .required()
          .uri({scheme: ['https']})
          .custom((value) =>
            !value || /youtube\.com|youtu\.be/.test(value)
              ? true
              : 'Ссылка должна вести на YouTube',
          ),
    }),
    orientationField,
  ],
  // Inserting the block creates it empty and the popover only edits it, so a
  // forgotten block would otherwise look like a normal one. Say it outright.
  preview: {
    select: {url: 'url', orientation: 'orientation'},
    prepare: ({url, orientation}) => ({
      title: url
        ? `YouTube${shapeSuffix(orientation)}`
        : 'YouTube — ссылка не вставлена',
      subtitle: url || 'Нажмите, чтобы вставить ссылку, или удалите блок',
    }),
  },
})

// A Facebook video embed block. Editors paste the video URL; the site renders
// it through Facebook's iframe player. Works for PUBLIC videos only.
export const facebook = defineType({
  name: 'facebook',
  title: 'Видео Facebook',
  type: 'object',
  options: {modal: {type: 'popover', width: 2}},
  fields: [
    defineField({
      name: 'url',
      title: 'Ссылка на видео Facebook',
      description:
        'Только публичное видео, адрес вида facebook.com/watch/?v=… или facebook.com/страница/videos/… Вставьте и закройте окно — сохраняется само.',
      type: 'url',
      validation: (rule) =>
        rule
          .required()
          .uri({scheme: ['https']})
          .custom((value) => {
            if (!value) return true
            if (!/facebook\.com|fb\.watch/.test(value)) {
              return 'Ссылка должна вести на Facebook'
            }
            // A /share/… address is a redirect wrapper; the Facebook player
            // refuses it and the post would ship with an empty video slot.
            if (/facebook\.com\/share\//.test(value)) {
              return 'Такая ссылка (/share/…) не проигрывается. Откройте видео на Facebook и скопируйте адрес вида facebook.com/watch/?v=… или facebook.com/страница/videos/…'
            }
            return true
          }),
    }),
    orientationField,
  ],
  preview: {
    select: {url: 'url', orientation: 'orientation'},
    prepare: ({url, orientation}) => ({
      title: url
        ? `Facebook видео${shapeSuffix(orientation)}`
        : 'Facebook — ссылка не вставлена',
      subtitle: url || 'Нажмите, чтобы вставить ссылку, или удалите блок',
    }),
  },
})

// Extra fields shared by every image (cover + inline photos): the alt text and
// a collapsed «Источник изображения» (photo credit) that mirrors the article's
// source field — hidden until needed.
export const imageFields = [
  defineField({name: 'alt', title: 'Alt (описание)', type: 'string'}),
  defineField({
    name: 'credit',
    title: 'Источник изображения',
    type: 'object',
    description: 'Указание автора/источник',
    options: {collapsible: true, collapsed: true},
    fields: [
      defineField({name: 'name', title: 'Название / автор', type: 'string'}),
      defineField({
        name: 'url',
        title: 'Ссылка на оригинал',
        type: 'string',
        description:
          'Можно вставить полную ссылку или просто адрес сайта — «https://» подставится автоматически.',
        validation: (rule) =>
          rule
            .custom((value?: string) =>
              !value || /\.[a-zа-я]{2,}/i.test(value)
                ? true
                : 'Похоже, это не ссылка',
            )
            .warning(),
      }),
    ],
    preview: {
      select: {name: 'name', url: 'url'},
      prepare: ({name, url}) => ({title: name || url || 'Источник изображения'}),
    },
  }),
]

// Rich text used inside each language body: paragraphs/headings/lists/links,
// plus inline photos and video blocks (YouTube / Facebook).
export const blockContent = defineType({
  name: 'blockContent',
  title: 'Текст',
  type: 'array',
  of: [
    {type: 'block'},
    {
      type: 'image',
      title: 'Фото',
      options: {hotspot: true},
      fields: imageFields,
      // Clean label in the insert menu and breadcrumb instead of "Untitled":
      // shows the alt text once filled, otherwise just "Фото".
      preview: {
        select: {media: 'asset', alt: 'alt'},
        prepare: ({media, alt}) => ({title: alt || 'Фото', media}),
      },
    },
    {type: 'youtube'},
    {type: 'facebook'},
  ],
})
