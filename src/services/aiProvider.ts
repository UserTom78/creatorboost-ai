import type { GeneratedItem, ToolId } from '@/types/content'
import { generateTitles } from './generators/titleGenerator'
import { generateDescriptions } from './generators/descriptionGenerator'
import { generateHashtags } from './generators/hashtagGenerator'
import { generateScripts } from './generators/scriptGenerator'

export interface AIProvider {
  name: string
  generate(toolId: ToolId, input: string): Promise<GeneratedItem[]>
}

/**
 * Local provider: deterministic, template-based generation that runs
 * entirely in the browser. No API key, no network call, no cost.
 * This is what powers the app today.
 */
class LocalTemplateProvider implements AIProvider {
  name = 'local-template'

  async generate(toolId: ToolId, input: string): Promise<GeneratedItem[]> {
    // Simulate generation latency so loading states are visible & real.
    await new Promise((r) => setTimeout(r, 550 + Math.random() * 450))

    switch (toolId) {
      case 'titles':
        return generateTitles(input)
      case 'descriptions':
        return generateDescriptions(input)
      case 'hashtags':
        return generateHashtags(input)
      case 'scripts':
        return generateScripts(input)
      default:
        throw new Error(`No local generator registered for tool "${toolId}" yet.`)
    }
  }
}

/**
 * Remote provider stub. Point VITE_AI_API_URL / VITE_AI_API_KEY at a real
 * LLM endpoint (Anthropic, OpenAI, your own backend proxy, etc.) and flip
 * `activeProvider` below to start using it. Never call a provider that
 * requires a secret key directly from client-side code in production —
 * route it through your own backend so the key isn't exposed in the bundle.
 */
class RemoteAPIProvider implements AIProvider {
  name = 'remote-api'

  async generate(toolId: ToolId, input: string): Promise<GeneratedItem[]> {
    const endpoint = import.meta.env.VITE_AI_API_URL
    if (!endpoint) {
      throw new Error('VITE_AI_API_URL is not configured. Set it in your .env file.')
    }
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ toolId, input })
    })
    if (!res.ok) throw new Error(`AI request failed: ${res.status}`)
    const data = (await res.json()) as { items: GeneratedItem[] }
    return data.items
  }
}

const providers: Record<string, AIProvider> = {
  local: new LocalTemplateProvider(),
  remote: new RemoteAPIProvider()
}

// Swap this single line to switch the whole app's generation backend.
const activeProviderKey: keyof typeof providers = 'local'

export const aiProvider: AIProvider = providers[activeProviderKey]
