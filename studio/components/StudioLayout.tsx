import {type LayoutProps} from 'sanity'

// Global cosmetic tweak for the whole Studio: make field labels bigger and give
// them a colour, so the form is easier to scan and you don't confuse a label
// with the value below it.
//
// Sanity renders two kinds of titles differently, so we target both:
//  1. Group titles («Заголовок», «Саммари», «Текст статьи» — the multilingual
//     fields that hold ru/en/hy) are drawn inside <legend>. These are the most
//     important, so they get the biggest size.
//  2. Single-field labels («Slug (адрес)», «Дата публикации», «Категория» …) and
//     the per-language sub-labels («Русский», «English», «Հայերեն») are drawn as
//     <label data-ui="Text">. These get the regular size.
//
// To adjust the look, change just these values:
const GROUP_FONT_SIZE = '17px' // multilingual group titles (biggest)
const FIELD_FONT_SIZE = '15px' // single fields + language sub-labels
const LABEL_COLOR_LIGHT = '#2a5bd7' // colour on the default (light) theme
const LABEL_COLOR_DARK = '#7ea6ff' // colour when the Studio is in dark mode
const EMPTY_COVER_HEIGHT = '70px' // height of the empty «Обложка» drop area

const FIELD_LABEL_CSS = `
  /* single-field labels + per-language sub-labels */
  label[data-ui="Text"] {
    font-size: ${FIELD_FONT_SIZE} !important;
    font-weight: 600 !important;
    color: ${LABEL_COLOR_LIGHT} !important;
    letter-spacing: 0.005em;
  }
  /* group titles (multilingual fields) — larger, so the parent never looks
     smaller than its own language sub-labels */
  legend [data-ui="Text"] {
    font-size: ${GROUP_FONT_SIZE} !important;
    font-weight: 700 !important;
    color: ${LABEL_COLOR_LIGHT} !important;
    letter-spacing: 0.005em;
  }
  @media (prefers-color-scheme: dark) {
    label[data-ui="Text"],
    legend [data-ui="Text"] {
      color: ${LABEL_COLOR_DARK} !important;
    }
  }

  /* Empty cover drop area — a taller, easier target than Sanity's one-line
     strip. Scoped by CoverImageInput, which adds this class only while no
     image is set, so an uploaded cover keeps its normal preview. */
  .uas-empty-cover [data-ui="Card"] {
    min-height: ${EMPTY_COVER_HEIGHT};
  }
  .uas-empty-cover [data-ui="Card"] [data-ui="Flex"] {
    min-height: ${EMPTY_COVER_HEIGHT};
  }
`

export function StudioLayout(props: LayoutProps) {
  return (
    <>
      <style>{FIELD_LABEL_CSS}</style>
      {props.renderDefault(props)}
    </>
  )
}
