// Transliterating slug generator for Armenian + Russian + Latin titles.
// Produces readable lowercase Latin slugs regardless of the source language,
// so Armenian-first or Russian-first posts still get clean URLs.

const MAP: Record<string, string> = {
  // Armenian digraphs — must be checked before single letters
  ու: 'u',
  և: 'ev',
  // Armenian letters (lowercase)
  ա: 'a', բ: 'b', գ: 'g', դ: 'd', ե: 'e', զ: 'z', է: 'e', ը: 'y', թ: 't', ժ: 'zh',
  ի: 'i', լ: 'l', խ: 'kh', ծ: 'ts', կ: 'k', հ: 'h', ձ: 'dz', ղ: 'gh', ճ: 'ch', մ: 'm',
  յ: 'y', ն: 'n', շ: 'sh', ո: 'o', չ: 'ch', պ: 'p', ջ: 'j', ռ: 'r', ս: 's', վ: 'v',
  տ: 't', ր: 'r', ց: 'ts', ւ: 'v', փ: 'p', ք: 'q', օ: 'o', ֆ: 'f',
  // Russian letters (lowercase)
  а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'e', ж: 'zh', з: 'z', и: 'i',
  й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't',
  у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch', ъ: '', ы: 'y',
  ь: '', э: 'e', ю: 'yu', я: 'ya',
}

export function toSlug(input: string): string {
  const lower = (input || '').toLowerCase()
  let out = ''
  for (let i = 0; i < lower.length; i++) {
    const pair = lower.slice(i, i + 2)
    if (MAP[pair] !== undefined) {
      out += MAP[pair]
      i++
      continue
    }
    const ch = lower[i]
    out += MAP[ch] !== undefined ? MAP[ch] : ch
  }
  return out
    .replace(/[^a-z0-9]+/g, '-') // anything non-latin/digit → dash
    .replace(/-{2,}/g, '-') // collapse repeats
    .replace(/^-+|-+$/g, '') // trim edges
    .slice(0, 96)
    .replace(/-+$/g, '') // re-trim after slice
}
