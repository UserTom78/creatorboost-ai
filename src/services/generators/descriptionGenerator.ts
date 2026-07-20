import type { GeneratedItem } from '@/types/content'
import { cleanTopic, makeId, titleCase } from './shared'

function buildDescription(topic: string, tone: 'concise' | 'detailed' | 'storytelling'): string {
  const t = titleCase(topic)

  const openers: Record<typeof tone, string> = {
    concise: `A fast, no-fluff walkthrough of ${topic}.`,
    detailed: `In this video, we break down ${topic} from start to finish — what it is, why it matters, and exactly how to do it yourself.`,
    storytelling: `I didn't expect ${topic} to change the way I work, but here we are. This is the full story.`
  }

  return [
    openers[tone],
    '',
    `📌 What you'll learn about ${topic}:`,
    `- The fundamentals, explained simply`,
    `- Common mistakes to avoid`,
    `- A repeatable process you can use today`,
    '',
    `⏱️ Chapters:`,
    `00:00 Intro`,
    `01:15 What is ${t}?`,
    `04:30 Step-by-step walkthrough`,
    `09:00 Common mistakes`,
    `12:20 Final thoughts`,
    '',
    `🔗 Links & socials: [add your links here]`,
    '',
    `👍 If this helped, subscribe for more videos on ${topic} and hit the bell so you don't miss the next one.`,
    '',
    `Keywords: ${topic}, ${t} tutorial, ${t} guide, how to ${topic}, ${t} tips`,
    '',
    `Disclaimer: Some links above may be affiliate links. [Edit or remove as needed]`
  ].join('\n')
}

export function generateDescriptions(rawInput: string): GeneratedItem[] {
  const topic = cleanTopic(rawInput)

  return [
    { label: 'Concise', text: buildDescription(topic, 'concise') },
    { label: 'Detailed', text: buildDescription(topic, 'detailed') },
    { label: 'Storytelling', text: buildDescription(topic, 'storytelling') }
  ].map((v) => ({
    id: makeId(),
    toolId: 'descriptions',
    label: v.label,
    text: v.text
  }))
}
