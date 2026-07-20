import type { GeneratedItem } from '@/types/content'
import { cleanTopic, makeId, titleCase } from './shared'

function shortsScript(topic: string): string {
  return [
    `[HOOK - 0:00-0:03]`,
    `"Nobody tells you this about ${topic}."`,
    '',
    `[SETUP - 0:03-0:10]`,
    `Quick context: why ${topic} matters right now.`,
    '',
    `[PAYOFF - 0:10-0:25]`,
    `The one insight or tip about ${topic} that makes this worth watching.`,
    '',
    `[CTA - 0:25-0:30]`,
    `"Follow for more on ${topic}."`
  ].join('\n')
}

function longFormScript(topic: string): string {
  const t = titleCase(topic)
  return [
    `[INTRO]`,
    `Hey — today we're talking about ${topic}. By the end of this video you'll know exactly how to get started with ${t}, mistakes to avoid, and what actually works.`,
    '',
    `[SECTION 1 — Why ${t} matters]`,
    `Explain the problem ${topic} solves and who it's for.`,
    '',
    `[SECTION 2 — The walkthrough]`,
    `Step-by-step demonstration of ${topic} in action.`,
    '',
    `[SECTION 3 — Mistakes to avoid]`,
    `Cover 2-3 common pitfalls people hit with ${topic}.`,
    '',
    `[OUTRO]`,
    `Recap the key takeaway on ${topic}, then ask viewers to subscribe and comment their experience.`
  ].join('\n')
}

function tutorialScript(topic: string): string {
  return [
    `[INTRO]`,
    `In this tutorial, I'll show you exactly how to do ${topic}, step by step — no prior experience needed.`,
    '',
    `[STEP 1]`,
    `What you need before starting ${topic}.`,
    '',
    `[STEP 2]`,
    `The first action to take.`,
    '',
    `[STEP 3]`,
    `The core process of ${topic}, explained slowly.`,
    '',
    `[STEP 4]`,
    `How to verify it worked / troubleshoot common errors.`,
    '',
    `[OUTRO]`,
    `That's how you do ${topic}. Drop questions in the comments and I'll answer them.`
  ].join('\n')
}

function reviewScript(topic: string): string {
  const t = titleCase(topic)
  return [
    `[INTRO]`,
    `I've been using ${t} for the past few weeks, and today I'm giving you my honest, no-sponsor review.`,
    '',
    `[FIRST IMPRESSIONS]`,
    `What stood out about ${topic} right away.`,
    '',
    `[WHAT'S GOOD]`,
    `2-3 genuine strengths of ${topic}.`,
    '',
    `[WHAT'S NOT]`,
    `1-2 honest drawbacks — don't skip this, it builds trust.`,
    '',
    `[VERDICT]`,
    `Who should (and shouldn't) get ${t}, and final rating.`
  ].join('\n')
}

export function generateScripts(rawInput: string): GeneratedItem[] {
  const topic = cleanTopic(rawInput)

  return [
    { label: 'Shorts', text: shortsScript(topic) },
    { label: 'Long-form', text: longFormScript(topic) },
    { label: 'Tutorial', text: tutorialScript(topic) },
    { label: 'Product Review', text: reviewScript(topic) }
  ].map((v) => ({
    id: makeId(),
    toolId: 'scripts',
    label: v.label,
    text: v.text
  }))
}
