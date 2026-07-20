import type { GeneratedItem } from '@/types/content'
import { cleanTopic, makeId, titleCase } from './shared'

export function generateTitles(rawInput: string): GeneratedItem[] {
  const topic = cleanTopic(rawInput)
  const t = titleCase(topic)
  const year = new Date().getFullYear()

  const variants: { label: string; text: string }[] = [
    { label: 'SEO', text: `${t}: The Complete Guide (${year})` },
    { label: 'SEO', text: `How to ${t} — Step by Step Tutorial` },
    { label: 'Viral', text: `I Tried ${t} for 30 Days... Here's What Happened` },
    { label: 'Viral', text: `The ${t} Trick Nobody Talks About` },
    { label: 'Clickbait', text: `You Won't Believe What Happened When I Tried ${t}` },
    { label: 'Clickbait', text: `${t} Went HORRIBLY Wrong (Not Clickbait)` },
    { label: 'Educational', text: `${t} Explained in 10 Minutes` },
    { label: 'Educational', text: `Everything Beginners Get Wrong About ${t}` },
    { label: 'Gaming', text: `${t} Speedrun Went Perfectly Until THIS Happened` },
    { label: 'Gaming', text: `Ranking Every ${t} Strategy From Worst to Best` },
    { label: 'Tech', text: `${t}: Is It Actually Worth It in ${year}?` },
    { label: 'Tech', text: `${t} vs The Competition — Honest Comparison` }
  ]

  return variants.map((v) => ({
    id: makeId(),
    toolId: 'titles',
    label: v.label,
    text: v.text
  }))
}
