export type ToolId =
  | 'titles'
  | 'descriptions'
  | 'tags'
  | 'hashtags'
  | 'thumbnails'
  | 'scripts'
  | 'hooks'
  | 'ctas'
  | 'community-posts'
  | 'summaries'
  | 'outlines'
  | 'playlist-names'
  | 'channel-descriptions'
  | 'about-pages'
  | 'chapters'
  | 'keywords'

export interface ToolDefinition {
  id: ToolId
  name: string
  shortName: string
  description: string
  category: 'core' | 'extra'
  icon: string
  accent: 'coral' | 'violet'
  available: boolean
}

export interface GeneratedItem {
  id: string
  toolId: ToolId
  label: string
  text: string
}

export interface GenerationRecord {
  id: string
  toolId: ToolId
  input: string
  createdAt: string
  items: GeneratedItem[]
  favorite: boolean
}

export interface UsageStats {
  totalGenerations: number
  favoriteCount: number
  lastToolUsed: ToolId | null
  creditsUsed: number
  creditsLimit: number
}

export interface ExportedData {
  version: 1
  exportedAt: string
  history: GenerationRecord[]
}
