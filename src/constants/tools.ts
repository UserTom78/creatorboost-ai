import type { ToolDefinition } from '@/types/content'

// `available: true` tools have a working generator wired up in this MVP.
// `available: false` tools are scaffolded in the type system, nav and routes
// so a generator can be dropped into services/generators/ later without
// touching UI or routing.
export const TOOLS: ToolDefinition[] = [
  {
    id: 'titles',
    name: 'Title Generator',
    shortName: 'Titles',
    description: 'SEO, viral, clickbait, educational, gaming and tech titles.',
    category: 'core',
    icon: 'Type',
    accent: 'coral',
    available: true
  },
  {
    id: 'descriptions',
    name: 'Description Generator',
    shortName: 'Descriptions',
    description: 'Optimized descriptions with keywords, chapters and CTAs.',
    category: 'core',
    icon: 'AlignLeft',
    accent: 'violet',
    available: true
  },
  {
    id: 'hashtags',
    name: 'Hashtag Generator',
    shortName: 'Hashtags',
    description: 'Viral, niche, Shorts and trending hashtag sets.',
    category: 'core',
    icon: 'Hash',
    accent: 'coral',
    available: true
  },
  {
    id: 'scripts',
    name: 'Script Writer',
    shortName: 'Scripts',
    description: 'Shorts, long-form, tutorial and review scripts.',
    category: 'core',
    icon: 'FileText',
    accent: 'violet',
    available: true
  },
  {
    id: 'tags',
    name: 'Tag Generator',
    shortName: 'Tags',
    description: 'Long-tail, short, trending and niche video tags.',
    category: 'core',
    icon: 'Tags',
    accent: 'coral',
    available: false
  },
  {
    id: 'thumbnails',
    name: 'Thumbnail Idea Generator',
    shortName: 'Thumbnails',
    description: 'Text, color, layout, emotion and hook suggestions.',
    category: 'core',
    icon: 'Image',
    accent: 'violet',
    available: false
  },
  {
    id: 'hooks',
    name: 'Video Hook Generator',
    shortName: 'Hooks',
    description: 'First 5-second hooks that stop the scroll.',
    category: 'extra',
    icon: 'Zap',
    accent: 'coral',
    available: false
  },
  {
    id: 'ctas',
    name: 'CTA Generator',
    shortName: 'CTAs',
    description: 'Subscribe, comment and watch-next calls to action.',
    category: 'extra',
    icon: 'MousePointerClick',
    accent: 'violet',
    available: false
  },
  {
    id: 'community-posts',
    name: 'Community Post Generator',
    shortName: 'Community Posts',
    description: 'Polls, updates and engagement posts.',
    category: 'extra',
    icon: 'MessageSquare',
    accent: 'coral',
    available: false
  },
  {
    id: 'summaries',
    name: 'Video Summary Generator',
    shortName: 'Summaries',
    description: 'Short recaps of long-form video content.',
    category: 'extra',
    icon: 'ScrollText',
    accent: 'violet',
    available: false
  },
  {
    id: 'outlines',
    name: 'Video Outline Generator',
    shortName: 'Outlines',
    description: 'Structured beat sheets before you film.',
    category: 'extra',
    icon: 'ListTree',
    accent: 'coral',
    available: false
  },
  {
    id: 'playlist-names',
    name: 'Playlist Name Generator',
    shortName: 'Playlist Names',
    description: 'Memorable names for grouped video series.',
    category: 'extra',
    icon: 'ListMusic',
    accent: 'violet',
    available: false
  },
  {
    id: 'channel-descriptions',
    name: 'Channel Description Generator',
    shortName: 'Channel Bio',
    description: 'About-tab copy that converts visitors to subscribers.',
    category: 'extra',
    icon: 'UserSquare2',
    accent: 'coral',
    available: false
  },
  {
    id: 'about-pages',
    name: 'About Page Generator',
    shortName: 'About Page',
    description: 'Longer channel story and business contact copy.',
    category: 'extra',
    icon: 'Info',
    accent: 'violet',
    available: false
  },
  {
    id: 'chapters',
    name: 'Video Chapter Generator',
    shortName: 'Chapters',
    description: 'Timestamped chapter markers for the YouTube timeline.',
    category: 'extra',
    icon: 'Bookmark',
    accent: 'coral',
    available: false
  },
  {
    id: 'keywords',
    name: 'Keyword Generator',
    shortName: 'Keywords',
    description: 'Search-intent keyword clusters for SEO.',
    category: 'extra',
    icon: 'Search',
    accent: 'violet',
    available: false
  }
]

export const getTool = (id: string) => TOOLS.find((t) => t.id === id)
export const CORE_TOOLS = TOOLS.filter((t) => t.category === 'core')
export const EXTRA_TOOLS = TOOLS.filter((t) => t.category === 'extra')
export const AVAILABLE_TOOLS = TOOLS.filter((t) => t.available)
