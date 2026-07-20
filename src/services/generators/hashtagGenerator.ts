import type { GeneratedItem } from '@/types/content'
import { cleanTopic, makeId } from './shared'

function slug(word: string): string {
  return word.replace(/[^a-z0-9]+/gi, '')
}

export function generateHashtags(rawInput: string): GeneratedItem[] {
  const topic = cleanTopic(rawInput)
  const words = topic.split(/\s+/).map(slug).filter(Boolean)
  const joined = slug(topic)

  const viral = ['#viral', '#fyp', '#trending', `#${joined}`, '#youtube', '#mustwatch']
  const niche = words.map((w) => `#${w}community`).concat(words.map((w) => `#${w}tips`))
  const shorts = ['#shorts', '#youtubeshorts', `#${joined}shorts`, '#short', '#reels']
  const trending = ['#2026trends', `#${joined}${new Date().getFullYear()}`, '#foryou', '#explore', '#new']

  const sets: { label: string; tags: string[] }[] = [
    { label: 'Viral', tags: viral },
    { label: 'Niche', tags: niche.length ? niche : [`#${joined}`] },
    { label: 'Shorts', tags: shorts },
    { label: 'Trending', tags: trending }
  ]

  return sets.map((s) => ({
    id: makeId(),
    toolId: 'hashtags',
    label: s.label,
    text: Array.from(new Set(s.tags)).join(' ')
  }))
}
