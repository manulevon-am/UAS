import {useEffect, useRef} from 'react'
import {set, useEditState, useFormValue, type ObjectInputProps} from 'sanity'

import {toSlug} from '../lib/slugify'

type SlugValue = {_type: 'slug'; current?: string}

// Custom slug input for posts:
// - auto-fills the slug from the title (en → ru → hy) as the editor types,
// - stays fully editable (the default Generate button + text field remain),
// - stops auto-updating once the editor types a custom slug,
// - FREEZES after the first publish so a live URL never changes.
export function SlugAutoInput(props: ObjectInputProps) {
  const {onChange, renderDefault} = props
  const value = props.value as SlugValue | undefined

  const title = useFormValue(['title']) as
    | {en?: string; ru?: string; hy?: string}
    | undefined
  const docId = (useFormValue(['_id']) as string | undefined) ?? ''
  const docType = (useFormValue(['_type']) as string | undefined) ?? 'post'
  const publishedId = docId.replace(/^drafts\./, '')
  const {published} = useEditState(publishedId, docType)

  const source = title?.en || title?.ru || title?.hy || ''
  const desired = toSlug(source)
  const current = value?.current ?? ''
  const lastAuto = useRef<string>('')

  useEffect(() => {
    if (published) return // freeze once the post has been published
    if (!desired) return // nothing to generate from yet
    // Only auto-fill while the slug is empty or still equals our last auto value
    // (i.e. the editor has not typed a custom slug of their own).
    if (current === '' || current === lastAuto.current) {
      if (current !== desired) {
        onChange(set({_type: 'slug', current: desired}))
      }
      lastAuto.current = desired
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [desired, current, published])

  return renderDefault(props)
}
