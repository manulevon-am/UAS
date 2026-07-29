import {defineType, defineField} from 'sanity'

import {CoverImageInput} from '../components/CoverImageInput'
import {SlugAutoInput} from '../components/SlugAutoInput'
import {imageFields} from './blockContent'
import {toSlug} from '../lib/slugify'

const LANGS = [
  {id: 'ru', label: 'Русский'},
  {id: 'en', label: 'English'},
  {id: 'hy', label: 'Հայերեն'},
] as const

// Clicking into the text field leaves an empty paragraph behind, so "the array
// is not empty" does not mean the language is written. Mirrors hasContent() in
// the site's data/news.ts — the two must agree or the Studio would approve
// something the site then hides.
const hasText = (blocks: unknown): boolean =>
  Array.isArray(blocks) &&
  blocks.some((block: any) =>
    block?._type !== 'block'
      ? true
      : (block?.children || []).some((child: any) =>
          (child?.text || '').trim(),
        ),
  )

export const post = defineType({
  name: 'post',
  title: 'Новость',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Заголовок',
      type: 'localeString',
      description: 'Заполните хотя бы один язык. Пост появится на языке только там, где он заполнен.',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug (адрес)',
      type: 'slug',
      description:
        'Создаётся автоматически из заголовка; можно поправить вручную. После публикации не меняется.',
      options: {
        source: (doc: any) => doc?.title?.en || doc?.title?.ru || doc?.title?.hy,
        slugify: (input: string) => toSlug(input),
        maxLength: 96,
      },
      components: {input: SlugAutoInput},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Дата публикации',
      type: 'datetime',
      description: 'Будущая дата = отложенная публикация (появится на сайте после этой даты).',
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Категория',
      type: 'reference',
      to: [{type: 'category'}],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'cover',
      title: 'Обложка',
      type: 'image',
      options: {hotspot: true},
      fields: imageFields,
      components: {input: CoverImageInput},
      validation: (rule) =>
        rule
          .custom(async (value: any, context) => {
            const ref = value?.asset?._ref
            if (!ref) return true
            const client = context.getClient({apiVersion: '2024-01-01'})
            const asset = await client.fetch(
              `*[_id == $id][0]{size, metadata{dimensions{width}}}`,
              {id: ref},
            )
            const width = asset?.metadata?.dimensions?.width ?? 0
            const size = asset?.size ?? 0
            if (width > 4000 || size > 8 * 1024 * 1024) {
              const mb = (size / (1024 * 1024)).toFixed(1)
              return `Обложка большая (${width}px, ${mb} МБ). Лучше уменьшить до ~2400px и до 8 МБ — так страница грузится быстрее.`
            }
            return true
          })
          .warning(),
    }),
    defineField({
      name: 'author',
      title: 'Автор (необязательно)',
      type: 'string',
      description: 'Пусто = от лица Сената.',
    }),
    defineField({
      name: 'summary',
      title: 'Саммари (необязательно)',
      type: 'localeText',
      description: 'Короткое описание для карточки. Пусто = возьмётся начало текста.',
    }),
    defineField({
      name: 'body',
      title: 'Текст статьи',
      type: 'localeBlockContent',
    }),
    defineField({
      name: 'source',
      title: 'Источник',
      type: 'object',
      description:
        'Если материал взят из другого издания — укажите источник. Показывается внизу статьи ссылкой.',
      options: {collapsible: true, collapsed: true},
      fields: [
        defineField({name: 'name', title: 'Название', type: 'string'}),
        defineField({
          name: 'url',
          title: 'Ссылка на оригинал',
          type: 'string',
          description:
            'Можно вставить полную ссылку или просто адрес сайта — «https://» подставится автоматически. Лучше ссылаться на конкретную статью.',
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
        prepare: ({name, url}) => ({title: name || url || 'Источник'}),
      },
    }),
  ],
  // A language reaches the site only with BOTH a headline and real text. Blocking
  // error when that is true for no language at all (the post would be invisible
  // everywhere); a warning per half-filled language, so finishing a translation
  // later never blocks republishing the languages that are already done.
  validation: (rule) => [
    rule.custom((doc: any) =>
      LANGS.some((lang) => doc?.title?.[lang.id] && hasText(doc?.body?.[lang.id]))
        ? true
        : 'Пост не появится на сайте: нужны и заголовок, и текст хотя бы на одном языке.',
    ),
    rule
      .custom((doc: any) => {
        const halfFilled = LANGS.filter((lang) => {
          const title = Boolean(doc?.title?.[lang.id])
          return title !== hasText(doc?.body?.[lang.id])
        })
        if (halfFilled.length === 0) {
          return true
        }
        const details = halfFilled
          .map(
            (lang) =>
              `${lang.label} — ${doc?.title?.[lang.id] ? 'нет текста' : 'нет заголовка'}`,
          )
          .join('; ')
        return `Эти языки не появятся на сайте: ${details}. Нужны и заголовок, и текст.`
      })
      .warning(),
  ],
  orderings: [
    {
      title: 'Дата — новые сверху',
      name: 'publishedAtDesc',
      by: [{field: 'publishedAt', direction: 'desc'}],
    },
  ],
  preview: {
    select: {
      titleRu: 'title.ru',
      titleEn: 'title.en',
      titleHy: 'title.hy',
      publishedAt: 'publishedAt',
      media: 'cover',
    },
    prepare: ({titleRu, titleEn, titleHy, publishedAt, media}) => {
      const langs = [titleRu && 'RU', titleEn && 'EN', titleHy && 'HY']
        .filter(Boolean)
        .join(' ')
      const date = publishedAt
        ? new Date(publishedAt).toLocaleDateString('ru-RU')
        : ''
      return {
        title: titleRu || titleEn || titleHy || 'Без заголовка',
        subtitle: [date, langs].filter(Boolean).join('  ·  '),
        media,
      }
    },
  },
})
