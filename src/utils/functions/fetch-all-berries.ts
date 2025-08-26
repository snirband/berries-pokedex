import type { Berry, NamedAPIResource } from '../types/pokedex.type'

export async function fetchAllBerries(): Promise<Berry[]> {
  const base = 'https://pokeapi.co/api/v2/berry'
  const listRes = await fetch(base)
  if (!listRes.ok) throw new Error('Failed to fetch berries list')

  const listJson: {
    results: NamedAPIResource[]
    count: number
    next: string | null
    previous: string | null
  } = await listRes.json()
  const items = listJson.results

  while (listJson?.next) {
    const nextRes = await fetch(listJson.next)
    if (!nextRes.ok) break
    const nextJson: { results: NamedAPIResource[]; next: string | null } = await nextRes.json()
    items.push(...nextJson.results)
    listJson.next = nextJson.next
  }

  const berries: Berry[] = []
  for (const item of items) {
    const res = await fetch(item.url)
    if (!res.ok) throw new Error('Failed berry ' + item.name)
    const berry = (await res.json()) as Berry
    berries.push(berry)
  }

  berries.sort((a, b) => a.id - b.id)
  return berries
}
