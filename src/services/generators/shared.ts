export function makeId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`
}

export function titleCase(input: string): string {
  return input
    .trim()
    .split(/\s+/)
    .map((w) => (w.length > 3 ? w[0].toUpperCase() + w.slice(1) : w))
    .join(' ')
}

export function cleanTopic(input: string): string {
  const trimmed = input.trim()
  return trimmed.length ? trimmed : 'your video'
}

export function pick<T>(arr: T[], seed: number): T {
  return arr[Math.abs(seed) % arr.length] as T
}
