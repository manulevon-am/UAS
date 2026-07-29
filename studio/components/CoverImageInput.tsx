import {type ObjectInputProps} from 'sanity'

// Sanity renders an empty image field as a thin one-line strip, which is a
// small target for something as important as the cover. There is no schema
// option for its size, and the markup carries no stable hook to style from the
// outside, so the field wraps itself in a class we own and the CSS in
// StudioLayout sizes it from there.
//
// The class is applied ONLY while the field is empty: once a cover is uploaded,
// the default preview is left exactly as Sanity draws it.
export function CoverImageInput(props: ObjectInputProps) {
  const hasImage = Boolean((props.value as {asset?: unknown} | undefined)?.asset)

  if (hasImage) {
    return props.renderDefault(props)
  }

  return <div className="uas-empty-cover">{props.renderDefault(props)}</div>
}
